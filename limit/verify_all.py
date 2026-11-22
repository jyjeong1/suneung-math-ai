#!/usr/bin/env python3
"""극한과 연속 289문항 독립 정밀검증 스크립트
- SymPy로 극한식 자동 계산
- 객관식 선지 중복/복수정답 검사
- 문제 텍스트 중복 검출
- 해설 내 수식 손상 검사
- HTML 보고서 생성
"""
import json, re, os, sys, html as htmlmod
from collections import Counter, defaultdict
from difflib import SequenceMatcher

# SymPy
try:
    import sympy as sp
    from sympy import (Symbol, symbols, oo, limit, sqrt, cbrt, Rational,
                       sin, cos, tan, log, exp, pi, E, Abs, Piecewise,
                       simplify, S, zoo, nan as sp_nan)
    from sympy.parsing.sympy_parser import (parse_expr, standard_transformations,
                                             implicit_multiplication_application,
                                             convert_xor)
    HAS_SYMPY = True
except ImportError:
    HAS_SYMPY = False

x = Symbol('x')

BASE_DIR = os.path.dirname(__file__)
QJS = os.path.join(BASE_DIR, "questions.js")
OUT = os.path.join(BASE_DIR, "verify_289.html")

def load_qs():
    with open(QJS, encoding="utf-8") as f:
        raw = f.read()
    m = re.search(r'const QUESTION_BANK\s*=\s*(\[[\s\S]+?\]);', raw)
    return json.loads(m.group(1))

# ---------- SymPy 극한 자동 풀이 ----------

def try_parse_limit(prob_text):
    """문제 텍스트에서 lim 식을 추출하고 SymPy로 계산 시도"""
    if not HAS_SYMPY:
        return None, None, None

    # 패턴: lim_{x \to VALUE} EXPR
    # LaTeX 패턴 추출
    patterns = [
        r'\\lim_\{x\s*\\to\s*([^}]+)\}\s*(.+?)(?:\$|의\s*값)',
        r'\\lim_\{x\s*\\to\s*([^}]+)\}\s*\\dfrac\{([^}]+)\}\{([^}]+)\}',
        r'\\lim_\{x\s*\\to\s*([^}]+)\}\s*\\frac\{([^}]+)\}\{([^}]+)\}',
        r'\\lim_\{x\s*\\to\s*([^}]+)\}(.+?)(?:\$|의)',
    ]

    for pat in patterns:
        m = re.search(pat, prob_text)
        if m:
            groups = m.groups()
            try:
                return _compute_limit(groups, prob_text)
            except:
                continue
    return None, None, None

def _latex_to_sympy(s):
    """간단한 LaTeX → SymPy 변환"""
    s = s.strip()
    # 기본 치환
    s = s.replace('\\infty', 'oo')
    s = s.replace('\\pi', 'pi')
    s = s.replace('^', '**')
    s = re.sub(r'\\sqrt\{([^}]+)\}', r'sqrt(\1)', s)
    s = re.sub(r'\\sqrt\s*(\w)', r'sqrt(\1)', s)
    s = re.sub(r'\\dfrac\{([^}]+)\}\{([^}]+)\}', r'((\1)/(\2))', s)
    s = re.sub(r'\\frac\{([^}]+)\}\{([^}]+)\}', r'((\1)/(\2))', s)
    s = s.replace('\\sin', 'sin')
    s = s.replace('\\cos', 'cos')
    s = s.replace('\\tan', 'tan')
    s = s.replace('\\ln', 'log')
    s = s.replace('\\log', 'log')
    s = s.replace('\\left', '')
    s = s.replace('\\right', '')
    s = s.replace('\\cdot', '*')
    s = s.replace('\\times', '*')
    s = s.replace('{', '(')
    s = s.replace('}', ')')
    s = re.sub(r'(\d)([a-zA-Z])', r'\1*\2', s)  # 2x → 2*x
    s = re.sub(r'([a-zA-Z])(\d)', r'\1*\2', s)   # x2 → x*2 (careful)
    s = re.sub(r'\)(\w)', r')*\1', s)  # )x → )*x
    s = re.sub(r'(\w)\(', r'\1*(', s)  # x( → x*(
    return s

def _compute_limit(groups, prob_text):
    """SymPy limit 계산 시도"""
    point_str = groups[0].strip()

    # 접근 방향 판별
    direction = '+-'
    if '^+' in point_str or '^ +' in point_str:
        direction = '+'
        point_str = point_str.replace('^+', '').replace('^ +', '').strip()
    elif '^-' in point_str or '^ -' in point_str:
        direction = '-'
        point_str = point_str.replace('^-', '').replace('^ -', '').strip()

    point_str = point_str.replace('\\infty', 'oo').replace('-oo', '-oo').strip()

    try:
        if point_str == 'oo' or point_str == '+oo':
            point = oo
        elif point_str == '-oo':
            point = -oo
        else:
            point = sp.sympify(point_str)
    except:
        return None, None, None

    # 식 추출 (dfrac 패턴)
    if len(groups) == 3:
        num_str = _latex_to_sympy(groups[1])
        den_str = _latex_to_sympy(groups[2])
        expr_str = f"({num_str})/({den_str})"
    else:
        expr_str = _latex_to_sympy(groups[-1])

    try:
        transformations = standard_transformations + (implicit_multiplication_application,)
        expr = parse_expr(expr_str, local_dict={'x': x, 'e': E, 'pi': pi,
                                                 'sin': sin, 'cos': cos, 'tan': tan,
                                                 'log': log, 'sqrt': sqrt, 'oo': oo,
                                                 'E': E},
                          transformations=transformations)
    except:
        try:
            expr = sp.sympify(expr_str)
        except:
            return None, None, None

    try:
        if direction == '+-':
            result = limit(expr, x, point)
        elif direction == '+':
            result = limit(expr, x, point, '+')
        else:
            result = limit(expr, x, point, '-')

        if result == oo or result == -oo or result == zoo:
            return str(result), expr_str, str(point)

        try:
            result_float = float(result)
            return result, expr_str, str(point)
        except:
            return result, expr_str, str(point)
    except:
        return None, None, None


# ---------- 검증 로직 ----------

def check_choices_issues(q):
    """객관식 선지 검사: 중복, 형식 등"""
    issues = []
    choices = q.get('choices', [])
    if not choices:
        return issues

    # 선지 개수
    if len(choices) != 5:
        issues.append(f"선지 {len(choices)}개 (5개 아님)")

    # 선지 중복 — LaTeX $...$ 내부 수식 기준 비교
    cleaned = []
    for c in choices:
        s = str(c).strip()
        s = re.sub(r'^\$\s*', '', s)
        s = re.sub(r'\s*\$$', '', s)
        s = re.sub(r'^[①②③④⑤]\s*', '', s)
        s = s.strip()
        cleaned.append(s)
    seen = {}
    for i, c in enumerate(cleaned):
        if c and c in seen:
            issues.append(f"선지 {i+1}번과 {seen[c]+1}번 중복: '{c}'")
        if c:
            seen[c] = i

    return issues

def check_explanation_issues(q):
    """해설 검사: 수식 손상, 길이 등"""
    issues = []
    expl = q.get('explanation', '')

    if not expl:
        issues.append("해설 없음")
        return issues

    # \neq → <br/>eq 등 손상
    if '<br/>' in expl or '<br>' in expl:
        issues.append("해설 내 HTML 태그 혼입 의심")

    # 짧은 해설
    if len(expl) < 50:
        issues.append(f"해설 너무 짧음 ({len(expl)}자)")

    # LaTeX 불균형
    dollar_count = expl.count('$')
    if dollar_count % 2 != 0:
        issues.append(f"$ 기호 홀수({dollar_count}개) — LaTeX 불균형")

    return issues

def check_curriculum(q):
    """교육과정 범위 검사"""
    issues = []
    prob = q.get('problem', '').lower()
    expl = q.get('explanation', '').lower()
    combined = prob + ' ' + expl

    # 미적분 선택 범위 (수학II 공통에서 벗어남)
    if any(kw in combined for kw in ['로피탈', "l'hôpital", "l'hopital", 'taylor', '테일러']):
        issues.append("로피탈/테일러 — 교육과정 범위 초과 가능")

    if 'e^' in prob and ('매클로린' in combined or 'maclaurin' in combined):
        issues.append("매클로린 전개 — 범위 초과 가능")

    return issues

def find_duplicates(questions):
    """문제 텍스트 유사도로 중복 검출"""
    dupes = []
    probs = [(q.get('_qid',''), q.get('problem','')) for q in questions]

    for i in range(len(probs)):
        for j in range(i+1, len(probs)):
            ratio = SequenceMatcher(None, probs[i][1], probs[j][1]).ratio()
            if ratio > 0.93:
                dupes.append((probs[i][0], probs[j][0], round(ratio*100)))

    return dupes

def verify_answer_sympy(q):
    """SymPy로 독립 계산하여 정답 대조"""
    prob = q.get('problem', '')
    choices = q.get('choices', [])
    answer = q.get('answer', 0)  # 0-indexed
    answer_type = q.get('answerType', 'choice' if choices else 'short')

    result, expr_used, point_used = try_parse_limit(prob)

    if result is None:
        return {'status': 'skip', 'reason': '수식 파싱 실패', 'sympy_val': None}

    try:
        sympy_val = float(result)
    except (TypeError, ValueError):
        return {'status': 'skip', 'reason': f'비수치 결과: {result}', 'sympy_val': str(result)}

    # 정답과 비교
    if choices:
        # 객관식: 선지에서 수치 추출하여 비교
        stated_idx = answer  # 0-indexed
        # 각 선지에서 수치 추출
        for i, c in enumerate(choices):
            c_clean = re.sub(r'[①②③④⑤]', '', str(c)).strip()
            try:
                c_val = float(sp.sympify(c_clean.replace('$', '').replace('\\', '')))
                if abs(c_val - sympy_val) < 1e-6 and i != stated_idx:
                    pass  # 다른 선지도 같은 값이면 나중에 체크
            except:
                pass

        # 표시 정답의 선지 값
        try:
            ans_choice = choices[stated_idx]
            ans_clean = re.sub(r'[①②③④⑤]', '', str(ans_choice)).strip()
            ans_val = float(sp.sympify(ans_clean.replace('$', '').replace('\\', '')))
            if abs(ans_val - sympy_val) < 1e-6:
                return {'status': 'match', 'sympy_val': sympy_val, 'expr': expr_used}
            else:
                return {'status': 'mismatch', 'sympy_val': sympy_val,
                        'stated_val': ans_val, 'expr': expr_used,
                        'reason': f'SymPy={sympy_val}, 표시정답={ans_val}'}
        except:
            return {'status': 'skip', 'reason': '선지 수치 파싱 실패', 'sympy_val': sympy_val}
    else:
        # 주관식: answer 값과 직접 비교
        try:
            stated_val = float(answer)
            if abs(stated_val - sympy_val) < 1e-6:
                return {'status': 'match', 'sympy_val': sympy_val, 'expr': expr_used}
            else:
                return {'status': 'mismatch', 'sympy_val': sympy_val,
                        'stated_val': stated_val, 'expr': expr_used,
                        'reason': f'SymPy={sympy_val}, 표시정답={stated_val}'}
        except:
            return {'status': 'skip', 'reason': '정답 수치 비교 실패', 'sympy_val': sympy_val}


# ---------- HTML 보고서 ----------

def esc(s):
    return htmlmod.escape(str(s))

def generate_report(questions, results, dupes):
    total = len(questions)
    match_cnt = sum(1 for r in results if r['sympy']['status'] == 'match')
    mismatch_cnt = sum(1 for r in results if r['sympy']['status'] == 'mismatch')
    skip_cnt = sum(1 for r in results if r['sympy']['status'] == 'skip')

    critical = [r for r in results if r['severity'] == '심각']
    warn = [r for r in results if r['severity'] == '주의']
    ok_cnt = sum(1 for r in results if r['severity'] == '정상')

    rows = ""
    for i, r in enumerate(results):
        q = r['q']
        qid = q.get('_qid', '')
        prob_short = esc(q.get('problem', '')[:120])
        lv = q.get('difficulty', '?')
        qtype = q.get('type', '?')

        sev_class = ''
        if r['severity'] == '심각':
            sev_class = 'critical'
        elif r['severity'] == '주의':
            sev_class = 'warn'

        sympy_str = str(r['sympy'].get('sympy_val', '-'))
        sympy_status = r['sympy']['status']

        issues_html = ''
        for iss in r['issues']:
            iss_cls = 'critical' if '오류' in iss or '복수' in iss or '불일치' in iss else 'warn' if '주의' in iss or '모호' in iss else ''
            issues_html += f'<span class="tag {iss_cls}">{esc(iss)}</span> '

        answer_display = ''
        if q.get('choices'):
            ans_idx = q.get('answer', 0)
            if 0 <= ans_idx < len(q['choices']):
                answer_display = esc(q['choices'][ans_idx])
        else:
            answer_display = str(q.get('answer', '?'))

        rows += f'''<tr class="{sev_class}">
<td>{i+1}</td>
<td><b>{qid}</b></td>
<td>{esc(qtype)}</td>
<td>{lv}</td>
<td style="max-width:400px">{prob_short}</td>
<td>{answer_display}</td>
<td>{sympy_str}</td>
<td>{sympy_status}</td>
<td>{issues_html if issues_html else '<span class="tag ok">정상</span>'}</td>
<td>{esc(r["severity"])}</td>
</tr>'''

    # 수정 필수 문항 요약
    critical_summary = ""
    for r in critical + warn:
        q = r['q']
        qid = q.get('_qid', '')
        severity = r['severity']
        issues_text = ' / '.join(r['issues'])
        critical_summary += f'''<div class="q {sev_class}" data-severity="{severity}">
<div class="qtop"><span class="qid">{qid}</span> <span class="tag {"critical" if severity=="심각" else "warn"}">{severity}</span></div>
<div class="qt">{esc(q.get("problem","")[:200])}</div>
<div class="issue {"critical" if severity=="심각" else ""}">{esc(issues_text)}</div>
</div>'''

    # 중복 요약
    dupe_rows = ""
    for d in dupes:
        dupe_rows += f'<tr><td>{d[0]} / {d[1]}</td><td>{d[2]}% 유사</td></tr>'

    report_html = f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>극한과 연속 {total}문항 정밀검증 보고서</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"
  onload="renderMathInElement(document.body,{{delimiters:[{{left:'$$',right:'$$',display:true}},{{left:'$',right:'$',display:false}}],throwOnError:false}});"></script>
<style>
:root{{--bg:#f7f9fc;--paper:#fff;--ink:#102033;--muted:#667990;--navy:#1c355a;--line:#e0e6ed;--green:#16845b;--orange:#cc7024;--red:#b83746}}
*{{box-sizing:border-box}}body{{background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;line-height:1.6;margin:0}}
main{{max-width:1400px;margin:0 auto;padding:30px 20px}}
h1{{font-size:28px;color:var(--navy);margin-bottom:8px}}
h2{{font-size:20px;margin:28px 0 12px;color:var(--navy)}}
.stats{{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin:20px 0}}
.stat{{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px}}
.stat b{{display:block;font-size:26px;font-weight:800;color:var(--navy)}}
.stat span{{font-size:11px;color:var(--muted)}}
table{{border-collapse:collapse;width:100%;font-size:12px;background:white}}
th,td{{padding:7px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}}
th{{background:#f1f5f9;color:#435870;position:sticky;top:0;z-index:1}}
.tag{{font-size:10px;padding:2px 6px;border-radius:6px;background:#e9eff5;color:#46617b;display:inline-block;margin:1px}}
.tag.critical{{background:#fff0f0;color:#ad2030}}
.tag.warn{{background:#fff3e3;color:#9c5c12}}
.tag.ok{{background:#e8f6ef;color:#176f4a}}
tr.critical{{background:#fff8f8}}
tr.warn{{background:#fffbf3}}
.q{{background:#fff;border:1px solid var(--line);border-left:4px solid #d5dde7;border-radius:10px;padding:12px;margin:8px 0}}
.q[data-severity='심각']{{border-left-color:var(--red)}}
.q[data-severity='주의']{{border-left-color:var(--orange)}}
.qtop{{display:flex;align-items:center;gap:8px}}
.qid{{font-weight:800;font-size:14px}}
.qt{{margin:8px 0;font-size:13px;overflow-wrap:anywhere}}
.issue{{background:#fff6f0;border-radius:7px;padding:8px;font-size:12px;margin:6px 0}}
.issue.critical{{background:#fff1f1}}
.scroll{{overflow:auto;max-height:70vh;border:1px solid var(--line);border-radius:9px}}
.footer{{color:var(--muted);margin-top:30px;font-size:11px}}
</style>
</head><body><main>
<div style="color:#42648a;font-size:11px;font-weight:700;letter-spacing:.12em">PROF.AI / QUESTION BANK QUALITY REVIEW · 2026.11.22</div>
<h1>극한과 연속 {total}문항 정밀검증 보고서</h1>
<p style="color:var(--muted)">SymPy 독립 계산 + 선지 대조 + 해설 검사 + 중복 검출 | 자동 생성</p>

<div class="stats">
<div class="stat"><b>{total}</b><span>전체 문항</span></div>
<div class="stat"><b>{match_cnt}</b><span>SymPy 일치</span></div>
<div class="stat"><b>{mismatch_cnt}</b><span>⚠ 불일치</span></div>
<div class="stat"><b>{skip_cnt}</b><span>자동검증 불가</span></div>
<div class="stat"><b>{len(critical)}</b><span>🔴 심각</span></div>
<div class="stat"><b>{len(warn)}</b><span>🟡 주의</span></div>
</div>

<h2>🔴 수정 필수 / 🟡 수정 권고 ({len(critical)+len(warn)}문항)</h2>
{critical_summary if critical_summary else '<p style="color:var(--green)">수정 필수 문항 없음</p>'}

<h2>🔁 중복 의심 ({len(dupes)}쌍)</h2>
{"<table><tr><th>문항 쌍</th><th>유사도</th></tr>" + dupe_rows + "</table>" if dupe_rows else "<p>중복 없음</p>"}

<h2>📋 전수 점검표</h2>
<div class="scroll">
<table>
<tr><th>#</th><th>QID</th><th>유형</th><th>난이도</th><th>문제</th><th>표시정답</th><th>SymPy</th><th>검증</th><th>이슈</th><th>판정</th></tr>
{rows}
</table>
</div>

<div class="footer">
Prof.AI 극한과 연속 정밀검증 · {total}문항 · SymPy {sp.__version__ if HAS_SYMPY else "N/A"} · 2026.11.22<br>
이 보고서는 자동 생성되었으며, 수학적 계산의 최종 판단은 별도 교차검산이 필요합니다.
</div>
</main></body></html>'''

    return report_html


# ---------- 메인 ----------

def main():
    print("📂 문제 로드 중...")
    questions = load_qs()
    print(f"   {len(questions)}문항 로드 완료")

    print("🔍 중복 검출 중...")
    dupes = find_duplicates(questions)
    print(f"   중복 의심: {len(dupes)}쌍")

    print("🧮 정밀검증 시작...")
    results = []

    for i, q in enumerate(questions):
        qid = q.get('_qid', '')
        issues = []
        severity = '정상'

        # 1) SymPy 검증
        sympy_result = verify_answer_sympy(q)

        if sympy_result['status'] == 'mismatch':
            issues.append(f"정답 불일치: {sympy_result.get('reason','')}")
            severity = '심각'

        # 2) 선지 검사
        choice_issues = check_choices_issues(q)
        issues.extend(choice_issues)
        if any('중복' in ci for ci in choice_issues):
            severity = '심각' if severity != '심각' else severity

        # 3) 해설 검사
        expl_issues = check_explanation_issues(q)
        issues.extend(expl_issues)
        if any('없음' in ei for ei in expl_issues):
            if severity == '정상':
                severity = '주의'

        # 4) 교육과정 범위
        curr_issues = check_curriculum(q)
        issues.extend(curr_issues)
        if curr_issues and severity == '정상':
            severity = '주의'

        # 5) 복수정답 가능성 (연속 관련 문제)
        prob = q.get('problem', '')
        choices = q.get('choices', [])
        if choices:
            choices_text = ' '.join(str(c) for c in choices)
            # 연속+좌연속+우연속 패턴
            if ('연속' in prob or '연속' in choices_text):
                has_continuous = any('연속이' in str(c) and '좌' not in str(c) and '우' not in str(c) and '불' not in str(c) for c in choices)
                has_left = any('좌연속' in str(c) or '좌극한' in str(c) for c in choices)
                has_right = any('우연속' in str(c) or '우극한' in str(c) for c in choices)
                has_diff = any('미분' in str(c) for c in choices)

                if has_continuous and (has_left or has_right):
                    answer_idx = q.get('answer', 0)
                    if 0 <= answer_idx < len(choices):
                        ans_text = str(choices[answer_idx])
                        if '연속이' in ans_text and '좌' not in ans_text and '우' not in ans_text:
                            issues.append("복수정답 위험: 연속이면 좌·우연속도 성립")
                            if severity == '정상':
                                severity = '주의'

        # 6) 중복 체크
        for d in dupes:
            if qid == d[0] or qid == d[1]:
                issues.append(f"중복 의심: {d[0]}/{d[1]} ({d[2]}%)")
                if severity == '정상':
                    severity = '주의'

        results.append({
            'q': q,
            'sympy': sympy_result,
            'issues': issues,
            'severity': severity,
        })

        if (i+1) % 50 == 0:
            print(f"   {i+1}/{len(questions)} 완료...")

    print(f"\n✅ 검증 완료!")
    print(f"   정상: {sum(1 for r in results if r['severity']=='정상')}")
    print(f"   주의: {sum(1 for r in results if r['severity']=='주의')}")
    print(f"   심각: {sum(1 for r in results if r['severity']=='심각')}")

    print("\n📝 보고서 생성 중...")
    html = generate_report(questions, results, dupes)
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(html)
    print(f"✅ 보고서 저장: {OUT} ({len(html)//1024}KB)")

    # 심각/주의 문항 요약 출력
    for r in results:
        if r['severity'] != '정상':
            qid = r['q'].get('_qid', '')
            print(f"  [{r['severity']}] {qid}: {', '.join(r['issues'])}")

if __name__ == "__main__":
    main()

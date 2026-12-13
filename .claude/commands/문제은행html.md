# 수학 문제은행 HTML 생성

특정 앱(또는 전체)의 question_bank.html을 생성합니다.

## 사용법

```
/문제은행html          → 앱 이름 묻고 생성
/문제은행html 전체     → 8개 앱 모두 생성
/문제은행html 확률과통계
```

## 앱별 실행 명령

```bash
BASE=/Users/prof.juyoungjeong/Downloads/suneung-math-ai

# 확률과 통계 (루트)
cd $BASE && python3 make_question_bank.py

# 극한과 연속
cd $BASE/limit && python3 make_question_bank.py

# 수열
cd $BASE/sequence && python3 make_question_bank.py

# 삼각함수
cd $BASE/triangle && python3 make_question_bank.py

# 지수와 로그
cd $BASE/jisu-log && python3 make_question_bank.py
```

## make_question_bank.py 없는 앱

- `수능_미분법/` — 없음 (필요 시 생성)
- `integral/` — 없음 (필요 시 생성)
- `suneung-math-past/` — 없음 (필요 시 생성)

## iCloud 경로

각 앱의 make_question_bank.py 마지막에 iCloud 복사 블록 확인:
```
~/Library/Mobile Documents/com~apple~CloudDocs/ProfAI/확률과통계
~/Library/Mobile Documents/com~apple~CloudDocs/ProfAI/미분법
```

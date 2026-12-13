#!/bin/bash
# Prof.AI 전체 배포 스크립트
# 사용법: bash deploy_all.sh

set -e
BASE="/Users/prof.juyoungjeong/Downloads"
API_KEY=$(cat ~/.render-api-key)

echo "═══════════════════════════════════════"
echo "  Prof.AI 전체 배포"
echo "═══════════════════════════════════════"

# 1. 삼각함수 → suneung-math-trig
echo ""
echo "▶ [1/6] 삼각함수 (suneung-math-trig)"
cp "$BASE/suneung-math-ai/triangle/index.html" "$BASE/suneung-math-trig/index.html"
cp "$BASE/suneung-math-ai/triangle/questions.js" "$BASE/suneung-math-trig/questions.js"
cp "$BASE/suneung-math-ai/triangle/server.py" "$BASE/suneung-math-trig/server.py"
cd "$BASE/suneung-math-trig"
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -m "동기화: triangle → suneung-math-trig" && git push origin main
  echo "  ✅ push 완료"
else
  echo "  ⏭️ 변경 없음"
fi

# 2. 적분법 → suneung-math-integ
echo ""
echo "▶ [2/6] 적분법 (suneung-math-integ)"
cp "$BASE/suneung-math-ai/integral/index.html" "$BASE/suneung-math-integ/index.html"
cp "$BASE/suneung-math-ai/integral/questions.js" "$BASE/suneung-math-integ/questions.js"
cp "$BASE/suneung-math-ai/integral/server.py" "$BASE/suneung-math-integ/server.py"
cd "$BASE/suneung-math-integ"
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -m "동기화: integral → suneung-math-integ" && git push origin main
  echo "  ✅ push 완료"
else
  echo "  ⏭️ 변경 없음"
fi

# 3. 미분법 (서브모듈)
echo ""
echo "▶ [3/6] 미분법 (suneung-math-diff)"
cd "$BASE/suneung-math-ai/수능_미분법"
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -m "동기화: 수능_미분법" && git push origin main
  echo "  ✅ push 완료"
else
  echo "  ⏭️ 변경 없음"
fi

# 4. 수능기출
echo ""
echo "▶ [4/6] 수능기출 (suneung-math-past)"
cd "$BASE/suneung-math-ai/suneung-math-past"
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -m "동기화: suneung-math-past" && git push origin main
  echo "  ✅ push 완료"
else
  echo "  ⏭️ 변경 없음"
fi

# 5. 메인 리포 (지수로그, 극한, 수열, 확률통계)
echo ""
echo "▶ [5/6] 메인 리포 (suneung-math-ai)"
cd "$BASE/suneung-math-ai"
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -m "전체 동기화" && git push origin main
  echo "  ✅ push 완료"
else
  echo "  ⏭️ 변경 없음"
fi

# 6. 영어+허브
echo ""
echo "▶ [6/6] 영어+허브 (suneung-english-ai)"
cd "$BASE/suneung-english-ai"
if [ -n "$(git status --porcelain)" ]; then
  git add -A && git commit -m "전체 동기화" && git push origin main
  echo "  ✅ push 완료"
else
  echo "  ⏭️ 변경 없음"
fi

# 7. Render 9개 서비스 배포
echo ""
echo "▶ [7/7] Render 9개 서비스 배포"
for svc_id in srv-dbjhnt8473hc739skgkg srv-dbjhlr8u01pc73fgetm0 srv-dbjhkgk9v7es73a4l44g srv-dbjhfj3bc2fs73cr3400 srv-dbjhec3bc2fs73cqvj7g srv-dbgapj8473hc73av7tc0 srv-dbg9u5nb9u1s73cmkvo0 srv-dbeo1rrncjis73es9970 srv-daqqebk9v7es73fo27q0; do
  curl -s -X POST "https://api.render.com/v1/services/$svc_id/deploys" -H "Authorization: Bearer $API_KEY" > /dev/null
done
echo "  ✅ 9개 서비스 배포 트리거 완료"

echo ""
echo "═══════════════════════════════════════"
echo "  전체 배포 완료!"
echo "═══════════════════════════════════════"

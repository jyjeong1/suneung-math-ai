const QUESTION_BANK = [
  {
    "_type": "exp_basic",
    "type": "기본 지수 계산",
    "problem": "$2^{2}\\cdot 2^{3}=2^k$일 때 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$2$",
      "$11$",
      "$5$",
      "$7$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 2²에는 2가 두 개, 2³에는 세 개 곱해져 있습니다.\n**Step 2.** 두 곱을 이어 쓰면 (2×2)×(2×2×2)이므로 인수 2가 다섯 개입니다.\n**Step 3.** 따라서 왼쪽은 2⁵입니다. 오른쪽 2ᵏ와 비교하면 k=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0001",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "기본 지수 계산",
    "problem": "$3^{3}\\cdot 3^{4}=3^k$일 때 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$13$",
      "$1$",
      "$7$",
      "$17$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 3³과 3⁴의 밑은 모두 3입니다. 앞의 곱에는 3이 세 개, 뒤의 곱에는 네 개 있습니다.\n**Step 2.** 두 곱을 이으면 인수의 개수는 3+4=7입니다.\n**Step 3.** 따라서 3³×3⁴=3⁷이므로 k=7입니다.",
    "difficulty": "lv1",
    "_qid": "R-0002",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=2^x$, $g(x)=\\log_{2}x$일 때 $f(g(8))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$4$",
      "③$8$",
      "④$16$",
      "⑤$32$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** f의 입력이 g(8)이므로 괄호 안부터 계산합니다.\n**Step 2.** g(8)은 2를 몇 제곱해야 8이 되는지 묻습니다. 2³=8이므로 g(8)=3입니다.\n**Step 3.** 이 3을 f의 지수 자리에 넣으면 f(3)=2³=8입니다.",
    "difficulty": "lv1",
    "_qid": "R-0003",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=3^x$, $g(x)=x+2$일 때 $f(g(1))$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 27,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 먼저 g에 1을 넣습니다. 입력에 2를 더하므로 g(1)=1+2=3입니다.\n**Step 2.** f(g(1))은 이제 f(3)입니다. f에서 입력은 3의 지수 자리에 들어갑니다.\n**Step 3.** 따라서 f(3)=3³=3×3×3=27입니다.",
    "difficulty": "lv1",
    "_qid": "R-0004",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=\\log_{2}x$, $g(x)=4x$일 때 $f(g(2))+f(g(1))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$4$",
      "③$5$",
      "④$6$",
      "⑤$7$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 항의 입력이 다릅니다. 먼저 g(2)=4×2=8, g(1)=4×1=4입니다.\n**Step 2.** 2³=8이므로 첫째 항 f(8)은 3이고, 2²=4이므로 둘째 항 f(4)는 2입니다.\n**Step 3.** 두 함수값을 더하면 3+2=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0005",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "지수 분수식",
    "problem": "$\\dfrac{2^{7}}{2^{3}}=2^k$일 때 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$8$",
      "$4$",
      "$9$",
      "$7$",
      "$11$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 분자의 일곱 인수 2 중 세 개를 묶으면 2⁷=2³×2⁴입니다.\n**Step 2.** 분자와 분모의 2³을 약분하면 2⁴만 남습니다.\n**Step 3.** 지수 7−3=4는 약분 뒤 남은 인수의 개수이므로 k=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0006",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "지수 분수식",
    "problem": "$\\dfrac{3^{8}}{3^{5}}=3^k$일 때 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$8$",
      "$10$",
      "$6$",
      "$9$",
      "$3$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 분자의 여덟 인수 3 중 다섯 개를 묶으면 3⁸=3⁵×3³입니다.\n**Step 2.** 분모 3⁵로 나누면 공통인수가 약분되어 3³이 남습니다.\n**Step 3.** 몫은 27이지만 문제에서 묻는 것은 3ᵏ의 지수이므로 k=3입니다.",
    "difficulty": "lv1",
    "_qid": "R-0007",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=2^{x+1}$, $g(x)=\\log_{2}x-1$일 때 $f(g(4))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$4$",
      "③$8$",
      "④$16$",
      "⑤$32$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 안쪽에서 2²=4이므로 log₂4=2입니다. 여기에 −1까지 반영하면 g(4)=1입니다.\n**Step 2.** 바깥 함수의 지수는 x+1 전체입니다. x에 1을 넣으면 지수는 2입니다.\n**Step 3.** 따라서 f(g(4))=f(1)=2²=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0008",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=\\log_{4}x$, $g(x)=2^x$일 때 $f(g(6))$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 안쪽 함수값 g(6)=2⁶=64를 구하면 남은 계산은 f(64)입니다.\n**Step 2.** 로그의 밑이 4이므로 64를 4의 거듭제곱으로 씁니다. 2⁶=(2²)³=4³입니다.\n**Step 3.** 따라서 4를 세 번 곱해야 64가 되므로 log₄64=3입니다.",
    "difficulty": "lv1",
    "_qid": "R-0009",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=5^x$, $g(x)=\\log_{5}x$일 때 $g(f(3))$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(f(3))에서는 f가 안쪽이므로 먼저 f(3)=5³=125를 구합니다.\n**Step 2.** 이 결과가 g의 입력이 되어 g(125)=log₅125입니다.\n**Step 3.** 125를 만들 때 쓴 5의 지수가 3이므로 답은 3입니다.",
    "difficulty": "lv1",
    "_qid": "R-0010",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 정의",
    "problem": "$\\log_{2}(2^{5})+\\log_{3}(3^2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$10$",
      "$7$",
      "$17$",
      "$3$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫째 로그는 2를 몇 제곱해야 2⁵가 되는지 묻습니다. 따라서 값이 5입니다.\n**Step 2.** 둘째 로그도 밑과 거듭제곱의 밑이 3으로 같아 값이 2입니다.\n**Step 3.** 두 값을 더하면 5+2=7입니다.",
    "difficulty": "lv1",
    "_qid": "R-0011",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 정의",
    "problem": "$\\log_{3}(3^{4})+\\log_{2}(2^2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$0$",
      "$8$",
      "$9$",
      "$6$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫째 항에서는 3⁴를 만드는 3의 지수가 4입니다.\n**Step 2.** 둘째 항에서는 2²를 만드는 2의 지수가 2입니다.\n**Step 3.** 각 로그를 계산한 뒤 더하면 4+2=6입니다.",
    "difficulty": "lv1",
    "_qid": "R-0012",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=\\log_{3}(x+6)$, $g(x)=3^x-6$일 때 $f(g(2))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$1$",
      "②$2$",
      "③$3$",
      "④$4$",
      "⑤$5$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 괄호 안에서 g(2)=3²−6=3입니다.\n**Step 2.** f의 입력을 3으로 바꾸면 진수가 3+6=9가 됩니다.\n**Step 3.** 3²=9이므로 f(3)=log₃9=2입니다.",
    "difficulty": "lv1",
    "_qid": "R-0013",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=2^x$, $g(x)=x^2$일 때 $f(g(2))-f(g(1))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$6$",
      "③$12$",
      "④$14$",
      "⑤$16$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 안쪽 값은 g(2)=2²=4, g(1)=1²=1입니다.\n**Step 2.** 각각을 f의 지수에 넣으면 f(4)=16, f(1)=2입니다.\n**Step 3.** 문제의 순서대로 빼면 16−2=14입니다.",
    "difficulty": "lv1",
    "_qid": "R-0014",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수함수 y절편",
    "problem": "함수 $y=2^{x-1}$의 그래프가 $y$축과 만나는 점의 $y$좌표는?",
    "answerType": "choice",
    "choices": [
      "①$\\dfrac{1}{4}$",
      "②$\\dfrac{1}{2}$",
      "③$1$",
      "④$2$",
      "⑤$4$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y축 위의 모든 점은 x좌표가 0입니다.\n**Step 2.** 지수 x−1에 0을 대입하면 −1입니다.\n**Step 3.** 음의 지수는 역수를 뜻하므로 y=2⁻¹=1/2입니다.",
    "difficulty": "lv1",
    "_qid": "R-0015",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 계산",
    "problem": "$\\log_{2}(2^{6})-\\log_{2}(2^2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$4$",
      "$10$",
      "$1$",
      "$9$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑이 2인 로그는 진수를 2의 거듭제곱으로 썼을 때의 지수입니다.\n**Step 2.** 따라서 두 로그의 값은 차례로 6과 2입니다.\n**Step 3.** 주어진 연산은 뺄셈이므로 6−2=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0016",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 계산",
    "problem": "$\\log_{3}(3^{6})-\\log_{3}(3^2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$4$",
      "$8$",
      "$2$",
      "$10$",
      "$3$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 3⁶을 만드는 3의 지수는 6이므로 첫째 항은 6입니다.\n**Step 2.** 같은 이유로 3²를 진수로 한 둘째 항은 2입니다.\n**Step 3.** 따라서 차는 6−2=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0017",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "로그함수 점근선",
    "problem": "함수 $y=\\log_{3}(x-1)$의 그래프의 점근선의 방정식은?",
    "answerType": "choice",
    "choices": [
      "①$x=-1$",
      "②$x=0$",
      "③$x=1$",
      "④$x=3$",
      "⑤$y=0$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그 그래프의 위치를 판단하려면 먼저 진수가 양수인 범위를 찾습니다.\n**Step 2.** 로그의 진수 x−1이 양수여야 하므로 그래프는 x>1에만 있습니다.\n**Step 3.** x가 오른쪽에서 1로 가까워지면 진수는 양수인 채 0에 가까워지고, 로그값은 한없이 작아집니다.\n**Step 4.** 그래프가 다가가는 수직선, 즉 점근선은 x=1입니다.",
    "difficulty": "lv1",
    "_qid": "R-0018",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수함수 성질 판별",
    "problem": "함수 $y=\\left(\\dfrac{1}{2}\\right)^x$에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "①$x$가 증가하면 $y$도 증가한다",
      "②그래프는 원점을 지난다",
      "③$x=0$일 때 $y=1$이다",
      "④점근선은 $y=1$이다",
      "⑤$x<0$이면 $y<0$이다"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 지수함수에서 x=0을 대입하면 밑이 양수일 때 그 값은 항상 1입니다.\n**Step 2.** 여기서도 (1/2)⁰=1이므로 그래프는 (0,1)을 지납니다.\n**Step 3.** 따라서 조건을 정확히 말한 선지는 ③입니다. 밑이 1보다 작아 x가 커질수록 높이는 줄어듭니다.",
    "difficulty": "lv1",
    "_qid": "R-0019",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "로그함수 좌표 역산",
    "problem": "함수 $y=\\log_{2}x$의 그래프 위의 점 중 $y=3$일 때 $x$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 8,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 곡선 위이고 y=3이므로 log₂x=3입니다.\n**Step 2.** 로그의 정의에 따라 x는 2를 세 번 곱한 수입니다.\n**Step 3.** 따라서 x=2³=8입니다.",
    "difficulty": "lv1",
    "_qid": "R-0020",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "로그함수 좌표",
    "problem": "$y=\\log_{2}(x-1)+3$의 그래프에서 점근선 $x=c$, 점 $( 3,\\ d)$가 위에 있을 때 $c+d$의 값은?",
    "answerType": "choice",
    "choices": [
      "$15$",
      "$3$",
      "$9$",
      "$5$",
      "$1$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 x−1>0이므로 정의역은 x>1입니다. x가 오른쪽에서 1에 다가갈수록 로그값이 한없이 작아집니다.\n**Step 2.** 진수 x−1이 0이 되는 경계가 수직점근선입니다. 위로 3만큼 옮겨도 이 경계는 그대로여서 c=1입니다.\n**Step 3.** 점의 x좌표 3을 대입하면 d=log₂(3−1)+3=1+3=4입니다.\n**Step 4.** 따라서 c+d=1+4=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0021",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "로그함수 좌표",
    "problem": "$y=\\log_{3}(x-2)+4$의 그래프에서 점근선 $x=c$, 점 $( 5,\\ d)$가 위에 있을 때 $c+d$의 값은?",
    "answerType": "choice",
    "choices": [
      "$7$",
      "$2$",
      "$4$",
      "$1$",
      "$14$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 정의역은 x−2>0, 즉 x>2입니다. x가 오른쪽에서 2에 다가갈 때 로그값은 한없이 작아집니다.\n**Step 2.** 진수 x−2가 양수인 구간은 x>2입니다. x가 오른쪽에서 2에 다가갈 때 수직점근선이 생기므로 c=2입니다.\n**Step 3.** x=5에서는 진수가 3이어서 d=log₃3+4=5입니다.\n**Step 4.** 따라서 c+d=2+5=7입니다.",
    "difficulty": "lv1",
    "_qid": "R-0022",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수함수 점근선과 y절편",
    "problem": "함수 $y=3^x+1$의 그래프의 점근선이 $y=a$이고 $y$절편이 $b$일 때 $a+b$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** x가 한없이 작아지면 3ˣ는 0에 가까워집니다. 여기에 1을 더한 그래프는 y=1에 가까워져 a=1입니다.\n**Step 2.** y절편은 x=0일 때의 값이므로 b=3⁰+1=2입니다.\n**Step 3.** 두 수의 합은 1+2=3입니다.",
    "difficulty": "lv1",
    "_qid": "R-0023",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수함수 평행이동",
    "problem": "함수 $y=2^x$의 그래프를 $x$축 방향으로 $2$만큼 평행이동한 그래프의 식은 $y=2^{x-a}$이다. $a$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 오른쪽으로 2만큼 옮기면 원래 x=0이던 점이 새 그래프의 x=2에 놓입니다.\n**Step 2.** 새 위치 x에서의 높이를 구하려면 원래 위치 x−2를 지수에 넣어야 합니다.\n**Step 3.** 따라서 새 식은 y=2^{x−2}이고 a=2입니다.",
    "difficulty": "lv1",
    "_qid": "R-0024",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "로그함수 x절편",
    "problem": "함수 $y=\\log_{2}(x+4)$의 그래프가 $x$축과 만나는 점의 $x$좌표는?",
    "answerType": "choice",
    "choices": [
      "①$-4$",
      "②$-3$",
      "③$-2$",
      "④$0$",
      "⑤$4$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 조건은 x+4>0, 즉 x>−4입니다. 이 범위에서 높이가 0인 점을 찾습니다.\n**Step 2.** x축 위에서는 높이 y가 0이므로 log₂(x+4)=0입니다.\n**Step 3.** 2⁰=1이므로 진수 x+4가 1이어야 합니다.\n**Step 4.** 따라서 x=−3이며 이때 진수는 1로 양수입니다.",
    "difficulty": "lv1",
    "_qid": "R-0025",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "지수방정식 해",
    "problem": "방정식 $2^{x-3}+1=5$의 해 $x$는?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$7$",
      "$8$",
      "$5$",
      "$4$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 양변에서 1을 빼면 2^{x−3}=4입니다.\n**Step 2.** 4=2²이고 밑 2의 지수함수는 같은 값을 한 번만 가지므로 x−3=2입니다.\n**Step 3.** 양변에 3을 더해 x=5를 얻습니다.",
    "difficulty": "lv2",
    "_qid": "R-0026",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "지수방정식 해",
    "problem": "방정식 $3^{x-2}+2=11$의 해 $x$는?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$9$",
      "$4$",
      "$10$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 양변에서 2를 빼면 3^{x−2}=9입니다.\n**Step 2.** 9=3²이므로 같은 밑의 지수를 비교해 x−2=2를 얻습니다.\n**Step 3.** 따라서 x=4입니다.",
    "difficulty": "lv2",
    "_qid": "R-0027",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=2^x$, $g(x)=\\log_2 x$일 때, $f(g(8))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$4$",
      "③$6$",
      "④$8$",
      "⑤$16$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 안쪽 g(8)은 8을 2의 거듭제곱으로 썼을 때의 지수입니다.\n**Step 2.** 2³=8이므로 g(8)=3입니다.\n**Step 3.** 그 결과를 바깥 함수에 넣으면 f(3)=2³=8입니다.",
    "difficulty": "lv2",
    "_qid": "R-0028",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=3^x$, $g(x)=x^2-1$일 때, $f(g(2))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$9$",
      "③$27$",
      "④$81$",
      "⑤$243$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 먼저 g(2)=2²−1=3입니다.\n**Step 2.** 바깥 f는 입력을 3의 지수로 사용합니다.\n**Step 3.** 따라서 f(g(2))=3³=27입니다.",
    "difficulty": "lv2",
    "_qid": "R-0029",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=\\log_3(x+2)$, $g(x)=3^x-2$일 때, $(f\\circ g)(2)$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "2",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 합성기호 (f∘g)(2)는 g에 2를 먼저 넣으라는 뜻입니다. g(2)=3²−2=7입니다.\n**Step 2.** f(7)에서 로그의 진수는 7+2=9입니다.\n**Step 3.** 3²=9이므로 f(7)=2입니다.",
    "difficulty": "lv2",
    "_qid": "R-0030",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 진수 조건",
    "problem": "$\\log_{2}(x-1)=4$를 만족하는 실수 $x$는?",
    "answerType": "choice",
    "choices": [
      "$19$",
      "$22$",
      "$17$",
      "$20$",
      "$21$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그가 정의되려면 x>1이어야 합니다.\n**Step 2.** log₂(x−1)=4는 x−1=2⁴=16과 같은 뜻입니다.\n**Step 3.** 따라서 x=17이며 정의역에 속합니다.",
    "difficulty": "lv2",
    "_qid": "R-0031",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 진수 조건",
    "problem": "$\\log_{3}(x-2)=3$를 만족하는 실수 $x$는?",
    "answerType": "choice",
    "choices": [
      "$34$",
      "$27$",
      "$30$",
      "$36$",
      "$29$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수가 양수여야 하므로 x>2입니다.\n**Step 2.** 밑 3의 로그값이 3이므로 진수 x−2는 3³=27입니다.\n**Step 3.** 양변에 2를 더하면 x=29이고 정의역도 만족합니다.",
    "difficulty": "lv2",
    "_qid": "R-0032",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=2^{x+1}$, $g(x)=\\log_2 x-1$일 때, $(f\\circ g)(4)+(g\\circ f)(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$4$",
      "③$5$",
      "④$6$",
      "⑤$7$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫째 항에서는 g(4)=log₂4−1=1이므로 f(g(4))=2^{1+1}=4입니다.\n**Step 2.** 둘째 항에서는 순서가 바뀝니다. f(1)=4를 먼저 구한 뒤 g(4)=1을 구합니다.\n**Step 3.** 따라서 두 항의 합은 4+1=5입니다.",
    "difficulty": "lv2",
    "_qid": "R-0033",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=\\log_2(2x)$, $g(x)=4^x$일 때, $(f\\circ g)(1)$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "3",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 먼저 g(1)=4¹=4입니다.\n**Step 2.** f에 넣을 때 진수는 입력의 두 배이므로 2×4=8입니다.\n**Step 3.** 따라서 f(g(1))=log₂8=3입니다.",
    "difficulty": "lv2",
    "_qid": "R-0034",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=3^{2x}$, $g(x)=\\log_9 x$일 때, $f(g(81))$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$9$",
      "③$27$",
      "④$81$",
      "⑤$729$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 9²=81이므로 g(81)=2입니다.\n**Step 2.** f의 지수는 입력의 두 배이므로 2를 넣으면 지수는 4입니다.\n**Step 3.** 따라서 f(2)=3⁴=81입니다.",
    "difficulty": "lv2",
    "_qid": "R-0035",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그함수 단조성과 정수해",
    "problem": "부등식 $0<\\log_{2}(x-2)<3$를 만족하는 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "$11$",
      "$7$",
      "$6$",
      "$13$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 로그값의 순서와 진수의 순서가 같습니다.\n**Step 2.** 양 끝을 2의 지수로 바꾸면 1<x−2<8, 즉 3<x<10입니다. 이 구간에서 진수는 양수입니다.\n**Step 3.** 양 끝을 제외한 정수는 4부터 9까지이므로 9−4+1=6개입니다.",
    "difficulty": "lv2",
    "_qid": "R-0036",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그함수 단조성과 정수해",
    "problem": "부등식 $0<\\log_{3}(x-1)<2$를 만족하는 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "$7$",
      "$13$",
      "$11$",
      "$1$",
      "$9$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3이 1보다 크므로 양 끝을 3의 거듭제곱으로 바꾸어도 부등호 방향이 같습니다.\n**Step 2.** 3⁰<x−1<3²에서 1<x−1<9, 즉 2<x<10입니다.\n**Step 3.** 정수는 3부터 9까지여서 9−3+1=7개입니다.",
    "difficulty": "lv2",
    "_qid": "R-0037",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=2^x+1$이고 $(f\\circ f)(k)=33$일 때, 양수 $k$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "2",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 안쪽 함수값을 t라 놓으면 f(t)=33, 즉 2ᵗ+1=33입니다.\n**Step 2.** 2ᵗ=32=2⁵이므로 t=5입니다. 이제 안쪽에서 f(k)=5였음을 이용합니다.\n**Step 3.** 2ᵏ+1=5에서 2ᵏ=4이므로 양수 k=2입니다.",
    "difficulty": "lv2",
    "_qid": "R-0038",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "합성함수",
    "problem": "$f(x)=\\log_3 x$, $g(x)=3^{x+1}$일 때, $(g\\circ f)(27)-(f\\circ g)(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$79$",
      "②$80$",
      "③$81$",
      "④$78$",
      "⑤$77$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫째 항은 f(27)=3을 g에 넣은 값으로 g(3)=3⁴=81입니다.\n**Step 2.** 둘째 항은 g(1)=3²=9를 f에 넣은 값으로 f(9)=2입니다.\n**Step 3.** 따라서 차는 81−2=79입니다.",
    "difficulty": "lv2",
    "_qid": "R-0039",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=2^x$의 그래프를 $x$축 방향으로 $3$만큼, $y$축 방향으로 $-1$만큼 평행이동한 그래프가 점 $(5, k)$를 지날 때, $k$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "3",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 오른쪽으로 3 옮기므로 지수의 x를 x−3으로 바꿉니다.\n**Step 2.** 아래로 1 옮기므로 전체 높이에서 1을 빼면 y=2^{x−3}−1입니다.\n**Step 3.** x=5에서 k=2²−1=3입니다.",
    "difficulty": "lv2",
    "_qid": "R-0040",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "밑변환과 합성",
    "problem": "$\\log_{2}(2^{4})+\\log_{4}(4^{3})$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$5$",
      "$12$",
      "$17$",
      "$7$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫째 로그는 2⁴에서 밑 2의 지수를 읽으므로 4입니다.\n**Step 2.** 둘째 로그의 밑은 4이므로 4³에서 지수 3을 읽습니다.\n**Step 3.** 따라서 합은 4+3=7입니다.",
    "difficulty": "lv2",
    "_qid": "R-0041",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "밑변환과 합성",
    "problem": "$\\log_{3}(3^{2})+\\log_{9}(9^{4})$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$0$",
      "$7$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫째 로그에서 진수는 밑 3의 제곱이므로 값은 2입니다.\n**Step 2.** 둘째 로그에서는 진수가 밑 9의 네제곱이므로 값은 4입니다.\n**Step 3.** 따라서 합은 2+4=6입니다.",
    "difficulty": "lv2",
    "_qid": "R-0042",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=\\log_2 x$의 그래프와 함수 $y=\\log_2(x-3)+1$의 그래프가 만나는 점의 $x$좌표를 구하시오.",
    "answerType": "short",
    "choices": [],
    "answer": "6",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 로그가 모두 정의되려면 x>3입니다. 교점에서는 두 높이가 같아 log₂x=log₂(x−3)+1입니다.\n**Step 2.** 1=log₂2이므로 오른쪽은 log₂[2(x−3)]입니다. 밑이 같은 로그값이 같아 진수도 같습니다.\n**Step 3.** 로그의 밑 2는 1보다 커서 서로 다른 양수에는 서로 다른 로그값이 대응합니다. 따라서 두 로그값이 같으면 진수가 같습니다.\n**Step 4.** x=2(x−3)을 풀면 x=6이고, 6>3이므로 실제 교점의 x좌표입니다.",
    "difficulty": "lv2",
    "_qid": "R-0043",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=3^x$의 그래프의 점근선과 함수 $y=3^{x-1}+2$의 그래프의 점근선 사이의 거리는?",
    "answerType": "choice",
    "choices": [
      "①$1$",
      "②$2$",
      "③$3$",
      "④$4$",
      "⑤$5$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 3ˣ가 0에 다가가므로 첫 그래프의 수평점근선은 y=0입니다.\n**Step 2.** 두 번째 그래프에서 지수의 x−1은 좌우 이동이고, 바깥의 +2가 점근선을 y=2로 올립니다.\n**Step 3.** 두 수평선 사이의 수직거리는 2−0=2입니다.",
    "difficulty": "lv2",
    "_qid": "R-0044",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=2^{|x|}$의 그래프 위의 점 중 $y$좌표가 $4$인 점의 개수는?",
    "answerType": "choice",
    "choices": [
      "①$0$",
      "②$1$",
      "③$2$",
      "④$3$",
      "⑤$4$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 높이가 4이므로 2의 지수인 |x|가 2여야 합니다. 2²=4이기 때문입니다.\n**Step 2.** 절댓값이 2인 수는 원점에서 거리가 2인 수라서 −2와 2입니다.\n**Step 3.** 서로 다른 점 (−2,4), (2,4)가 생기므로 2개입니다.",
    "difficulty": "lv2",
    "_qid": "R-0045",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수함수의 역함수",
    "problem": "$f(x)=2^{x-3}+4$의 역함수를 $g$라 할 때 $g(8)+4$의 값은?",
    "answerType": "choice",
    "choices": [
      "$8$",
      "$7$",
      "$9$",
      "$10$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 역함수값 g(8)은 f에 넣어서 8이 나오는 입력입니다.\n**Step 2.** 2^{x−3}+4=8에서 2^{x−3}=4=2²이므로 x=5입니다.\n**Step 3.** 따라서 g(8)+4=5+4=9입니다.",
    "difficulty": "lv2",
    "_qid": "R-0046",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수함수의 역함수",
    "problem": "$f(x)=3^{x-2}+5$의 역함수를 $g$라 할 때 $g(14)+5$의 값은?",
    "answerType": "choice",
    "choices": [
      "$19$",
      "$9$",
      "$8$",
      "$4$",
      "$11$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(14)를 구하려면 f(x)=14가 되는 입력을 찾습니다.\n**Step 2.** 3^{x−2}+5=14에서 3^{x−2}=9=3²이므로 x=4입니다.\n**Step 3.** 따라서 g(14)+5=4+5=9입니다.",
    "difficulty": "lv2",
    "_qid": "R-0047",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=\\log_3(x-1)+2$의 그래프가 $x$축과 만나는 점의 좌표를 $(a, 0)$이라 할 때, $9a$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$9$",
      "②$10$",
      "③$11$",
      "④$12$",
      "⑤$13$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 a−1이 양수여야 하므로 a>1인 범위에서 x절편을 찾습니다.\n**Step 2.** x절편에서 높이는 0이므로 log₃(a−1)+2=0입니다.\n**Step 3.** 로그값이 −2이면 진수 a−1=3⁻²=1/9입니다. 따라서 a=10/9입니다.\n**Step 4.** 구하는 값은 9a이므로 9×(10/9)=10입니다.",
    "difficulty": "lv2",
    "_qid": "R-0048",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=\\left(\\frac{1}{2}\\right)^x$의 그래프를 $y$축에 대하여 대칭이동한 그래프의 함수식이 $y=a^x$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$\\frac{1}{4}$",
      "②$\\frac{1}{2}$",
      "③$1$",
      "④$2$",
      "⑤$4$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y축 대칭에서 높이는 같고 x좌표의 부호가 바뀝니다.\n**Step 2.** 따라서 새 함수는 원래 식에 −x를 넣은 y=(1/2)^{−x}입니다.\n**Step 3.** 음의 지수는 밑을 역수로 바꾸므로 y=2ˣ, 즉 a=2입니다.",
    "difficulty": "lv2",
    "_qid": "R-0049",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=\\log_2(x+a)+b$의 그래프가 점 $(3, 1)$과 점 $(7, 2)$를 지날 때, $a+b$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$-3$",
      "②$-2$",
      "③$-1$",
      "④$0$",
      "⑤$1$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점에서 로그가 모두 정의되려면 3+a>0과 7+a>0이어야 합니다. 따라서 a>−3이고 두 진수의 비를 취할 수 있습니다.\n**Step 2.** 두 점을 대입하면 log₂(3+a)+b=1, log₂(7+a)+b=2입니다. 두 진수가 모두 양수여야 합니다.\n**Step 3.** 둘째 식에서 첫째 식을 빼면 b가 사라집니다. 로그의 차는 진수의 비의 로그이므로 (7+a)/(3+a)=2입니다.\n**Step 4.** 7+a=6+2a에서 a=1입니다. 첫 식에서 log₂4+b=1이므로 b=−1이고 a+b=0입니다.",
    "difficulty": "lv2",
    "_qid": "R-0050",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대칭·좌표·직사각형",
    "problem": "$f(x)=2^x$, $g(x)=\\log_{2}x$이다. $f$ 위의 점 $P(2,4)$를 $y=x$에 대칭시켜 $Q$를 얻는다. 점 $Q$와 원점 $O$를 대각선 양 끝점으로 하는 좌표축에 평행한 직사각형의 넓이은?",
    "answerType": "choice",
    "choices": [
      "$8$",
      "$7$",
      "$20$",
      "$4$",
      "$10$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 직선 y=x에 대칭시키면 가로와 세로 좌표가 서로 바뀝니다. 따라서 P(2,4)의 대칭점은 Q(4,2)입니다.\n**Step 2.** O와 Q가 대각선의 양 끝이고 변이 축과 평행하므로 가로는 4, 세로는 2입니다.\n**Step 3.** 직사각형 넓이는 4×2=8입니다.",
    "difficulty": "lv3",
    "_qid": "R-0051",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "두 지수함수 교점·삼각형 넓이",
    "problem": "두 곡선 $y=2^x$, $y=2^{4-x}$의 교점을 $P$라 한다. $P$에서 $x$축과 $y$축에 내린 수선의 발을 각각 $H,K$라 할 때, 점 $P$의 $y$좌표는? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$4$",
      "$6$",
      "$5$",
      "$16$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 두 곡선의 y값이 같으므로 2ˣ=2^{4−x}입니다.\n**Step 2.** 같은 밑의 지수를 비교하면 x=4−x, 즉 x=2입니다.\n**Step 3.** 구하는 좌표는 높이이므로 y=2²=4입니다.",
    "difficulty": "lv3",
    "_qid": "R-0052",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 대칭축·교점·좌표조건",
    "problem": "두 곡선 $y=\\log_{2}(x-1)$, $y=\\log_{2}(9-x)$의 교점을 $P(u,v)$라 한다. $u+v$의 값은?",
    "answerType": "choice",
    "choices": [
      "$8$",
      "$19$",
      "$4$",
      "$7$",
      "$15$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수가 모두 양수여야 하므로 1<u<9입니다. 교점에서는 같은 밑의 두 로그값이 같습니다.\n**Step 2.** 진수를 같게 놓으면 u−1=9−u이므로 u=5입니다. 이 값은 정의역에 속합니다.\n**Step 3.** v=log₂(5−1)=2이므로 u+v=5+2=7입니다.",
    "difficulty": "lv3",
    "_qid": "R-0053",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "수평선과 지수그래프·넓이",
    "problem": "수평선 $y=8$이 두 곡선 $y=2^x$, $y=2^{x-1}$와 만나는 점을 각각 $A,B$라 한다. 두 점 $A,B$의 $x$좌표의 합은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$6$",
      "$1$",
      "$10$",
      "$7$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점 모두 높이가 8=2³입니다.\n**Step 2.** 첫 곡선에서는 x=3이고, 둘째 곡선에서는 x−1=3이므로 x=4입니다.\n**Step 3.** 두 x좌표의 합은 3+4=7입니다.",
    "difficulty": "lv3",
    "_qid": "R-0054",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "두 지수함수 점의 할선 기울기",
    "problem": "곡선 $y=2^x$ 위의 두 점 $A(0,1)$, $B(2,4)$를 지나는 직선의 기울기를 $m$이라 한다. $2m$의 값은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$7$",
      "$2$",
      "$6$",
      "$3$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 기울기는 가로로 한 단위 움직일 때 세로로 얼마나 변하는지 나타냅니다.\n**Step 2.** A에서 B로 가면 가로 변화는 2−0=2, 세로 변화는 4−1=3이므로 m=3/2입니다.\n**Step 3.** 따라서 2m=3입니다.",
    "difficulty": "lv3",
    "_qid": "R-0055",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 그래프·거리 조건",
    "problem": "점 $P$는 곡선 $y=\\log_{2}(x-1)$ 위의 제1사분면 점이다. $P$에서 $x$축까지의 거리가 $3$이고, $P$의 $x$좌표가 $u$일 때 $u$의 값은?",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$9$",
      "$7$",
      "$3$",
      "$5$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 u−1이 양수여야 하므로 u>1입니다. 여기에 제1사분면 조건 y>0을 함께 사용합니다.\n**Step 2.** x축까지의 거리는 y좌표의 절댓값입니다. 제1사분면이므로 y가 양수여서 y=3입니다.\n**Step 3.** 곡선식에 넣으면 log₂(u−1)=3, 즉 u−1=2³=8입니다.\n**Step 4.** 따라서 u=9입니다. 진수가 8로 양수이고 점 (9,3)은 제1사분면에 있습니다.",
    "difficulty": "lv3",
    "_qid": "R-0056",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그합·이차부등식·정수해",
    "problem": "정수 $x$가 $\\log_{2}(x-1)+\\log_{2}(9-x)\\ge \\log_{2}12$를 만족한다. 가능한 정수 $x$의 개수은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$13$",
      "$9$",
      "$10$",
      "$15$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수가 모두 양수여야 하므로 1<x<9입니다. 이 구간에서 왼쪽을 곱의 로그로 합칩니다.\n**Step 2.** 밑 2가 1보다 커서 (x−1)(9−x)≥12입니다. 정리하면 (x−3)(x−7)≤0입니다.\n**Step 3.** 곱을 전개하면 −x²+10x−9≥12입니다. 모든 항을 오른쪽으로 옮기면 x²−10x+21≤0이고, 21=3×7, 10=3+7을 이용해 인수분해합니다.\n**Step 4.** 두 인수의 부호가 반대이거나 0인 구간은 3≤x≤7입니다. 모두 정의역 안이므로 정수는 5개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0057",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 평행이동·점 간 거리합",
    "problem": "자연수 $j=1,2,\\ldots,3$에 대하여 $x=2^j$인 직선이 $y=\\log_{2}x$, $y=\\log_{2}x+2$와 만나는 점을 각각 $P_j,Q_j$라 한다. $\\sum_{j=1}^{3} P_jQ_j$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$16$",
      "$10$",
      "$6$",
      "$4$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 같은 j에 대응하는 두 점은 x좌표가 같으므로 길이는 두 높이의 차입니다.\n**Step 2.** x=2ʲ에서 첫 높이는 j, 둘째 높이는 j+2입니다. 따라서 매번 길이가 2입니다.\n**Step 3.** j가 1부터 3까지이므로 합은 2+2+2=6입니다.",
    "difficulty": "lv3",
    "_qid": "R-0058",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수함수 평행이동·직선 절편",
    "problem": "곡선 $y=2^x-1$ 위의 점 $A(0,0)$, $B(1,1)$를 잇는 직선의 $x$절편을 $t$라 한다. $t$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$2$",
      "$0$",
      "$8$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점을 잇는 직선은 A(0,0)을 지나므로 이미 원점에서 x축과 만납니다.\n**Step 2.** B(1,1)은 x축 위에 없으므로 이 직선은 x축과 일치하지 않습니다. 교점은 원점 하나입니다.\n**Step 3.** 그 점의 x좌표가 절편이므로 t=0입니다.",
    "difficulty": "lv3",
    "_qid": "R-0059",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "합성함수·역함수·정의역",
    "problem": "$f(x)=\\log_{2}(x-1)$, $g(x)=2^x+1$이다. $f(g(2))$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$5$",
      "$1$",
      "$2$",
      "$6$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 바깥 함수 f의 입력은 1보다 커야 합니다. g(2)=5이므로 f에 넣을 수 있습니다.\n**Step 2.** 안쪽에서 g(2)=2²+1=5입니다.\n**Step 3.** 이 값을 f에 넣으면 진수는 5−1=4입니다.\n**Step 4.** 2²=4이므로 f(g(2))=log₂4=2입니다.",
    "difficulty": "lv3",
    "_qid": "R-0060",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수치환·두 근·좌표거리",
    "problem": "방정식 $2^{2x}-10\\cdot 2^x+16=0$의 서로 다른 두 실근을 $\\alpha<\\beta$라 한다. $x$축 위의 점 $A(\\alpha,0)$, $B(\\beta,0)$에 대하여 $AB$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$6$",
      "$10$",
      "$7$",
      "$2$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=2ˣ로 놓으면 2^{2x}=t²이므로 t²−10t+16=(t−2)(t−8)=0입니다.\n**Step 2.** 합이 10이고 곱이 16인 두 수가 2와 8이라서 (t−2)(t−8)로 묶입니다. 이 두 숫자는 아직 x가 아니라 2ˣ의 값입니다.\n**Step 3.** t=2 또는 8은 모두 양수입니다. 2ˣ=2와 2ˣ=8의 해는 각각 x=1, 3입니다.\n**Step 4.** A와 B는 x축 위에 있으므로 AB는 두 근의 차 3−1=2입니다.",
    "difficulty": "lv3",
    "_qid": "R-0061",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수그래프 두 점·기하평균",
    "problem": "$y=2^x$의 그래프 위의 점 $A(1,2)$, $B(3,8)$에 대하여 두 점의 $y$좌표의 기하평균을 $M$이라 한다. $\\log_{2} M$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$7$",
      "$4$",
      "$0$",
      "$1$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 y좌표는 2와 8입니다. 양수 두 개의 기하평균은 곱의 양의 제곱근입니다.\n**Step 2.** 따라서 M=√(2×8)=4입니다.\n**Step 3.** 2²=4이므로 log₂M=2입니다.",
    "difficulty": "lv3",
    "_qid": "R-0062",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그그래프 두 점·중점 좌표",
    "problem": "$y=\\log_{2}x$ 위의 두 점 $P(2,1)$, $Q(8,3)$의 중점을 $M(u,v)$라 한다. $v$의 값은?",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$2$",
      "$7$",
      "$1$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 중점은 양 끝점에서 세로로도 정확히 중간에 있습니다.\n**Step 2.** 두 y좌표가 1과 3이므로 중점의 y좌표는 (1+3)/2입니다.\n**Step 3.** 따라서 v=2입니다.",
    "difficulty": "lv3",
    "_qid": "R-0063",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수·로그 역함수·좌표 차",
    "problem": "$f(x)=2^x$와 그 역함수 $g$에 대하여 $P(3,8)$는 $f$ 위의 점이고 $Q$는 $P$를 직선 $y=x$에 대칭시킨 점이다. $P,Q$의 가로 거리는?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$3$",
      "$6$",
      "$1$",
      "$0$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y=x 대칭은 좌표를 맞바꾸므로 P(3,8)에 대응하는 점은 Q(8,3)입니다.\n**Step 2.** 가로 거리는 두 x좌표의 차의 절댓값입니다.\n**Step 3.** 따라서 가로 거리는 |8−3|=5입니다.",
    "difficulty": "lv3",
    "_qid": "R-0064",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "구간별 지수·로그 합성함수",
    "problem": "$f(x)=\\begin{cases}2^x &(x\\le 3)\\\\ \\log_{2}x &(x>3)\\end{cases}$이다. $f(f(1))$의 값은?",
    "answerType": "choice",
    "choices": [
      "$4$",
      "$16$",
      "$14$",
      "$7$",
      "$6$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 합성에서는 안쪽의 f(1)을 먼저 계산합니다. 1≤3이므로 첫 식을 써서 f(1)=2입니다.\n**Step 2.** 다음 입력은 2입니다. 2도 3 이하이므로 다시 첫 식을 사용합니다.\n**Step 3.** 따라서 f(f(1))=f(2)=2²=4입니다.",
    "difficulty": "lv3",
    "_qid": "R-0065",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 방정식·두 해·비에타",
    "problem": "방정식 $\\log_{2}(x-1)+\\log_{2}(9-x)=\\log_{2}12$의 두 실근을 $\\alpha<\\beta$라 한다. $\\alpha+\\beta$의 값은?",
    "answerType": "choice",
    "choices": [
      "$16$",
      "$15$",
      "$11$",
      "$9$",
      "$10$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 정의역은 1<x<9입니다. 이 안에서 로그를 합치면 (x−1)(9−x)=12입니다.\n**Step 2.** 곱을 전개하면 −x²+10x−9=12입니다. 양변의 항을 한쪽으로 모으면 x²−10x+21=0입니다.\n**Step 3.** 전개해 정리하면 x²−10x+21=(x−3)(x−7)=0입니다.\n**Step 4.** 두 근 3, 7은 모두 정의역 안에 있으므로 합은 10입니다.",
    "difficulty": "lv3",
    "_qid": "R-0066",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "지수 평행이동·삼각형 넓이",
    "problem": "$y=2^{x-1}$ 위의 점 $A$의 $x$좌표가 $4$이다. $A$에서 두 좌표축에 내린 수선의 발을 $H,K$라 할 때 점 $A$의 두 좌표의 합는? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$24$",
      "$10$",
      "$18$",
      "$17$",
      "$12$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** A의 x좌표가 4이므로 지수 x−1은 3입니다.\n**Step 2.** 따라서 높이는 2³=8이고 A의 좌표는 (4,8)입니다.\n**Step 3.** 문제에서 요구한 두 좌표의 합은 4+8=12입니다.",
    "difficulty": "lv3",
    "_qid": "R-0067",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 진수 동치·교점의 기하",
    "problem": "두 곡선 $y=\\log_{2}(x-1)$, $y=\\log_{2}(7-x)$의 교점 $P$에서 $x$축에 내린 수선의 발을 $H$라 한다. $OH$는? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$9$",
      "$14$",
      "$1$",
      "$4$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수가 모두 양수인 공통 범위는 1<x<7입니다.\n**Step 2.** 교점에서 같은 밑의 진수를 같게 놓으면 x−1=7−x, 즉 x=4입니다.\n**Step 3.** x축으로 수직으로 내려도 x좌표는 4이므로 H=(4,0), OH=4입니다.",
    "difficulty": "lv3",
    "_qid": "R-0068",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 그래프·넓이 역추적",
    "problem": "$y=\\log_{2}x$의 그래프 위의 점 $P(u,v)$에서 $u=2^v$, $v$는 양의 정수이다. $O$와 $P$를 대각선으로 하는 직사각형 넓이가 $24$이고 $v\\le 5$일 때 $v$는?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$3$",
      "$8$",
      "$9$",
      "$15$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** v가 양의 정수이고 u=2ᵛ>0이므로 P는 제1사분면에 있습니다. 따라서 두 좌표를 그대로 변의 길이로 쓸 수 있습니다.\n**Step 2.** 제1사분면에서 직사각형의 가로는 u=2ᵛ, 세로는 v입니다. 넓이 조건은 v×2ᵛ=24입니다.\n**Step 3.** v=1, 2, 3일 때 왼쪽은 각각 2, 8, 24입니다.\n**Step 4.** 양의 정수 v가 커지면 두 인수가 모두 커지므로 이후 다시 24가 될 수 없습니다. 따라서 v=3입니다.",
    "difficulty": "lv3",
    "_qid": "R-0069",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "밑변환·서로 다른 로그그래프 거리",
    "problem": "직선 $x=16$가 두 곡선 $y=\\log_{2}x$, $y=\\log_{4}x$와 만나는 점을 $A,B$라 한다. $AB$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$2$",
      "$8$",
      "$7$",
      "$10$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점의 x좌표가 16으로 같아 선분은 수직입니다.\n**Step 2.** 16=2⁴=4²이므로 두 높이는 각각 4와 2입니다.\n**Step 3.** 따라서 AB=4−2=2입니다.",
    "difficulty": "lv3",
    "_qid": "R-0070",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 그래프·절편·삼각형 넓이",
    "problem": "곡선 $y=\\log_{2}(x-1)$의 $x$절편을 $A$라 하고, 곡선 위의 점 $B$의 $x$좌표가 $9$라 한다. $B$에서 $x$축에 내린 수선의 발을 $H$라 할 때 선분 $AH$의 길이는?",
    "answerType": "choice",
    "choices": [
      "$8$",
      "$19$",
      "$7$",
      "$10$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 x−1이 양수인 x>1에서 절편을 구합니다.\n**Step 2.** A에서 y=0이므로 x−1=2⁰=1입니다. 따라서 A=(2,0)입니다.\n**Step 3.** B를 x축에 수직으로 내리면 가로 위치가 그대로라서 H=(9,0)입니다.\n**Step 4.** 두 점은 x축 위에 있으므로 AH=9−2=7입니다.",
    "difficulty": "lv3",
    "_qid": "R-0071",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식·정수 격자·양끝값",
    "problem": "정수 $x$가 $0\\le \\log_{2}(x-1)\\le 4$를 만족한다. 가능한 $x$의 개수은?",
    "answerType": "choice",
    "choices": [
      "$16$",
      "$28$",
      "$15$",
      "$19$",
      "$18$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 로그값 0 이상 4 이하는 진수 2⁰ 이상 2⁴ 이하와 같습니다.\n**Step 2.** 1≤x−1≤16이므로 양변에 1을 더하면 2≤x≤17입니다.\n**Step 3.** 양 끝을 모두 포함하므로 정수는 17−2+1=16개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0072",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수·로그 역함수·합성 관계",
    "problem": "$f(x)=2^{x-1}+3$, $g(x)=\\log_{2}(x-3)+1$이다. $g(f(3))$의 값은?",
    "answerType": "choice",
    "choices": [
      "$11$",
      "$7$",
      "$13$",
      "$8$",
      "$3$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 바깥 함수 g는 입력이 3보다 클 때 정의됩니다. f의 출력은 양수인 지수항에 3을 더한 값이므로 이 조건을 만족합니다.\n**Step 2.** 안쪽에서 f(3)=2^{3−1}+3=7입니다.\n**Step 3.** g(7)의 진수는 7−3=4이고 log₂4=2입니다.\n**Step 4.** 바깥의 1까지 더하면 g(f(3))=2+1=3입니다.",
    "difficulty": "lv3",
    "_qid": "R-0073",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대칭·행렬식·삼각형 넓이",
    "problem": "$y=2^x$의 점 $P(2,4)$와 역함수 $y=\\log_{2}x$의 점 $Q(4,2)$ 및 원점 $O$로 만든 삼각형의 넓이는?",
    "answerType": "choice",
    "choices": [
      "$10$",
      "$8$",
      "$4$",
      "$2$",
      "$6$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** P(2,4)와 Q(4,2)는 y=x에 대칭입니다. 대각선 y=x와 선분 PQ가 만나는 중점은 M(3,3)이고, OPQ에서 OM은 밑변 PQ에 수직인 높이입니다.\n**Step 2.** 피타고라스 정리로 PQ=√(2²+2²)=2√2이고 OM=√(3²+3²)=3√2입니다.\n**Step 3.** 따라서 삼각형의 넓이는 PQ×OM/2=(2√2×3√2)/2=6입니다.",
    "difficulty": "lv3",
    "_qid": "R-0074",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "평행이동 역함수·좌표거리",
    "problem": "$f(x)=2^{x-1}$의 역함수를 $g$라 한다. $f$ 위의 점 $P(3,4)$를 $y=x$에 대칭한 점 $Q$에 대하여 두 점 사이의 가로 거리는?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$11$",
      "$9$",
      "$7$",
      "$2$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y=x 대칭에서는 x좌표와 y좌표가 바뀌므로 Q=(4,3)입니다.\n**Step 2.** 가로 거리에는 P와 Q의 x좌표인 3과 4를 사용합니다.\n**Step 3.** 따라서 가로 거리는 |4−3|=1입니다.",
    "difficulty": "lv3",
    "_qid": "R-0075",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "매개변수 결정·역함수 합성",
    "problem": "$f(x)=2^{x-a}+b$에 대하여 $f(1)=5$, $f(3)=8$이고 $g$는 $f$의 역함수이다. $a+b+g(12)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$17$",
      "$5$",
      "$12$",
      "$9$",
      "$3$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=2^{1−a}라 두면 x가 1에서 3으로 늘 때 지수항은 4배가 됩니다. 따라서 t+b=5, 4t+b=8입니다.\n**Step 2.** 두 번째 지수항과 첫 지수항의 비는 2의 (3−1)제곱, 즉 4입니다. 같은 b를 더하므로 두 식을 빼면 b만 소거됩니다.\n**Step 3.** 두 식의 차에서 3t=3이므로 t=1, b=4입니다. 2^{1−a}=1에서 a=1입니다.\n**Step 4.** g(12)는 2^{x−1}+4=12의 해입니다. 2^{x−1}=8에서 x=4이므로 합은 1+4+4=9입니다.",
    "difficulty": "lv4",
    "_qid": "R-0076",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "두 지수함수 교점·삼각형 넓이",
    "problem": "두 곡선 $y=3^x$, $y=3^{4-x}$의 교점을 $P$라 한다. $P$에서 $x$축과 $y$축에 내린 수선의 발을 각각 $H,K$라 할 때, 삼각형 $OPH$의 넓이의 2배는? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$17$",
      "$30$",
      "$12$",
      "$10$",
      "$18$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서 3ˣ=3^{4−x}이므로 지수가 같아 x=2입니다. 따라서 P=(2,9)입니다.\n**Step 2.** H는 P에서 x축에 내린 발이므로 H=(2,0)입니다. OH=2와 PH=9는 수직입니다.\n**Step 3.** 직각삼각형 넓이의 두 배는 밑변×높이이므로 2×9=18입니다.",
    "difficulty": "lv4",
    "_qid": "R-0077",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "서로 다른 로그곡선·수평선·삼각형",
    "problem": "두 곡선 $y=\\log_2(x-1)$과 $y=\\log_2(9-x)$의 교점을 $P$라 한다. 직선 $y=1$과 두 곡선이 만나는 점을 각각 $A,B$라 하자. 삼각형 $PAB$의 넓이의 2배와 $P$의 $x$좌표의 합은?",
    "answerType": "choice",
    "choices": [
      "$7$",
      "$10$",
      "$5$",
      "$9$",
      "$13$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 공통 정의역 1<x<9에서 교점의 진수는 같아 x−1=9−x입니다. 따라서 P=(5,2)입니다.\n**Step 2.** 높이 1에 대응하는 진수는 2입니다. x−1=2와 9−x=2에서 A=(3,1), B=(7,1)입니다.\n**Step 3.** 밑변 AB=4이고 P에서 y=1까지 높이는 1입니다. 넓이의 두 배는 4×1=4이므로 여기에 P의 x좌표를 더하면 9입니다.",
    "difficulty": "lv4",
    "_qid": "R-0078",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "수평선과 지수그래프·넓이",
    "problem": "수평선 $y=27$가 두 곡선 $y=3^x$, $y=3^{x-2}$와 만나는 점을 각각 $A,B$라 한다. 삼각형 $OAB$의 넓이의 2배는? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$46$",
      "$48$",
      "$56$",
      "$50$",
      "$54$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 높이 27은 3³이므로 첫 교점의 x좌표는 3입니다. 둘째 교점은 x−2=3에서 x=5입니다.\n**Step 2.** AB는 수평이고 길이는 5−3=2입니다. 원점에서 밑변이 놓인 y=27까지의 거리는 27입니다.\n**Step 3.** 삼각형 넓이의 두 배는 2×27=54입니다.",
    "difficulty": "lv4",
    "_qid": "R-0079",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수그래프 할선·로그함수 교차",
    "problem": "$y=3^x$ 위의 두 점 $A(0,1)$, $B(2,9)$을 지나는 직선의 기울기를 $m$이라 한다. $g(x)=\\log_3x$일 때 $m+g(9)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$9$",
      "$14$",
      "$16$",
      "$5$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** A에서 B까지 세로 변화는 9−1=8, 가로 변화는 2−0=2입니다.\n**Step 2.** 기울기는 세로 변화를 가로 변화로 나눈 값이므로 m=4입니다.\n**Step 3.** 3²=9이므로 g(9)=2입니다. 합은 4+2=6입니다.",
    "difficulty": "lv4",
    "_qid": "R-0080",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 그래프·거리 조건",
    "problem": "점 $P$는 곡선 $y=\\log_{3}(x-2)$ 위의 제1사분면 점이다. $P$에서 $x$축까지의 거리가 $3$이고, $P$의 $x$좌표가 $u$일 때 $u+3$의 값은?",
    "answerType": "choice",
    "choices": [
      "$28$",
      "$29$",
      "$32$",
      "$40$",
      "$27$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 조건에서 u>2이고 제1사분면 조건에서 y>0입니다. 두 조건을 함께 만족하는 점을 찾습니다.\n**Step 2.** 제1사분면에서는 y>0이므로 x축까지 거리 3은 y=3을 뜻합니다.\n**Step 3.** log₃(u−2)=3에서 u−2=27이므로 u=29입니다.\n**Step 4.** 문제는 u+3을 묻고 있으므로 29+3=32입니다.",
    "difficulty": "lv4",
    "_qid": "R-0081",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식·근 범위·짝수 조건",
    "problem": "정수 $x$가 $\\log_2(x-1)+\\log_2(9-x)\\ge\\log_2 12$를 만족한다. 가능한 짝수 $x$의 합은?",
    "answerType": "choice",
    "choices": [
      "$14$",
      "$9$",
      "$12$",
      "$10$",
      "$16$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수가 모두 양수인 범위는 1<x<9입니다. 로그의 합을 곱의 로그로 바꾸고 밑 2의 증가성을 쓰면 (x−1)(9−x)≥12입니다.\n**Step 2.** 곱을 전개하면 −x²+10x−9≥12입니다. 모든 항을 오른쪽으로 옮겨 0≥x²−10x+21을 얻습니다.\n**Step 3.** 정리하면 (x−3)(x−7)≤0이므로 3≤x≤7입니다.\n**Step 4.** 이 구간의 짝수는 4와 6뿐이므로 합은 10입니다.",
    "difficulty": "lv4",
    "_qid": "R-0082",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 평행이동·점 간 거리합",
    "problem": "자연수 $j=1,2,\\ldots,3$에 대하여 $x=3^j$인 직선이 $y=\\log_{3}x$, $y=\\log_{3}x+3$와 만나는 점을 각각 $P_j,Q_j$라 한다. $\\sum_{j=1}^{3} P_jQ_j+3$의 값은?",
    "answerType": "choice",
    "choices": [
      "$12$",
      "$4$",
      "$14$",
      "$16$",
      "$9$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** x=3ʲ에서는 log₃x=j이므로 두 점의 높이는 j와 j+3입니다.\n**Step 2.** 두 점은 같은 수직선 위에 있어 길이는 매번 3입니다. 세 선분의 길이 합은 9입니다.\n**Step 3.** 발문에서 이 합에 3을 더하므로 답은 12입니다.",
    "difficulty": "lv4",
    "_qid": "R-0083",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "지수·로그그래프·공통 수평선·삼각형",
    "problem": "두 곡선 $y=2^{x-1}+2$, $y=\\log_2(x-2)+4$가 직선 $y=6$과 만나는 점을 각각 $A,B$라 한다. 원점 $O$에 대하여 삼각형 $OAB$의 넓이와 $AB$의 길이의 합은?",
    "answerType": "choice",
    "choices": [
      "$13$",
      "$12$",
      "$20$",
      "$16$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 둘째 곡선은 x−2>0인 곳에서 정의됩니다. 이 조건은 둘째 곡선 위의 점 B에 적용합니다.\n**Step 2.** 높이를 6으로 놓습니다. 첫 곡선은 2^{x−1}=4에서 x=3이고, 둘째는 log₂(x−2)=2에서 x=6입니다.\n**Step 3.** 따라서 AB는 y=6 위의 수평선분이고 길이는 6−3=3입니다.\n**Step 4.** 원점에서 밑변까지 높이가 6이므로 넓이는 3×6/2=9입니다. 길이까지 더하면 9+3=12입니다.",
    "difficulty": "lv4",
    "_qid": "R-0084",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "합성함수·역함수·정의역",
    "problem": "$f(x)=\\log_{3}(x-2)$, $g(x)=3^x+2$이다. $g(f(29))$의 값은?",
    "answerType": "choice",
    "choices": [
      "$29$",
      "$41$",
      "$24$",
      "$28$",
      "$30$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 안쪽 함수의 입력 29는 정의역 x>2에 속하므로 먼저 로그값을 구할 수 있습니다.\n**Step 2.** 안쪽의 진수는 29−2=27입니다.\n**Step 3.** 3³=27이므로 f(29)=3입니다.\n**Step 4.** 이 값을 지수에 넣으면 g(3)=3³+2=29입니다.",
    "difficulty": "lv4",
    "_qid": "R-0085",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수방정식 두 근·지수그래프·삼각형",
    "problem": "방정식 $2^{2x}-20\\cdot2^x+64=0$의 두 근을 $\\alpha<\\beta$라 한다. $P=(\\alpha,2^\\alpha)$, $Q=(\\beta,2^\\beta)$와 원점 $O$로 만든 삼각형의 넓이는?",
    "answerType": "choice",
    "choices": [
      "$12$",
      "$6$",
      "$14$",
      "$9$",
      "$8$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=2ˣ로 놓으면 (t−4)(t−16)=0입니다. 두 값이 양수이므로 x는 각각 2와 4입니다.\n**Step 2.** 20=4+16이고 64=4×16이어서 t²−20t+64를 (t−4)(t−16)으로 묶습니다. 근의 순서는 2ˣ가 증가하므로 그대로 유지됩니다.\n**Step 3.** 작은 근부터 좌표를 쓰면 P=(2,4), Q=(4,16)입니다.\n**Step 4.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 5.** 원점이 한 꼭짓점이므로 넓이는 교차곱 차의 절댓값의 절반, 즉 |2×16−4×4|/2=8입니다.",
    "difficulty": "lv4",
    "_qid": "R-0086",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수그래프 두 점·기하평균",
    "problem": "$y=3^x$의 그래프 위의 점 $A(2,9)$, $B(4,81)$에 대하여 두 점의 $y$좌표의 기하평균을 $M$이라 한다. $M$의 값은?",
    "answerType": "choice",
    "choices": [
      "$27$",
      "$32$",
      "$23$",
      "$19$",
      "$26$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 y좌표는 9와 81입니다. 기하평균은 두 수의 곱의 양의 제곱근입니다.\n**Step 2.** 9=3², 81=3⁴이므로 곱은 3⁶입니다.\n**Step 3.** 따라서 M=√(3⁶)=3³=27입니다.",
    "difficulty": "lv4",
    "_qid": "R-0087",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그그래프 두 점·좌표기하",
    "problem": "$y=\\log_2x$ 위의 두 점 $P(2,1)$, $Q(8,3)$을 잇는 선분이 있다. 삼각형 $OPQ$의 넓이와 $P,Q$의 $x$좌표 차의 합은? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$8$",
      "$15$",
      "$13$",
      "$7$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 원점과 P(2,1), Q(8,3)가 만드는 삼각형의 넓이는 좌표의 교차곱 차를 이용해 구합니다.\n**Step 2.** 넓이는 |2×3−8×1|/2=1입니다. 두 점의 x좌표 차는 8−2=6입니다.\n**Step 3.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 4.** 구하는 합은 1+6=7입니다.",
    "difficulty": "lv4",
    "_qid": "R-0088",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수·로그 역함수·좌표 차",
    "problem": "$f(x)=3^x$와 그 역함수 $g$에 대하여 $P(2,9)$는 $f$ 위의 점이고 $Q$는 $P$를 직선 $y=x$에 대칭시킨 점이다. $P,Q$의 가로 거리와 세로 거리의 합는?",
    "answerType": "choice",
    "choices": [
      "$14$",
      "$19$",
      "$6$",
      "$22$",
      "$20$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y=x 대칭으로 P(2,9)의 두 좌표를 바꾸면 Q=(9,2)입니다.\n**Step 2.** 가로로는 |9−2|=7, 세로로는 |2−9|=7만큼 떨어져 있습니다.\n**Step 3.** 두 방향의 거리를 더하면 7+7=14입니다.",
    "difficulty": "lv4",
    "_qid": "R-0089",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "composite_func",
    "type": "조각함수·삼중 합성·분기 조건",
    "problem": "$f(x)=\\begin{cases}2^{x-2}&(x\\le3)\\\\ \\log_2(x-2)+2&(x>3)\\end{cases}$일 때 $f(f(f(4)))+f(f(3))$의 값은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$12$",
      "$3$",
      "$10$",
      "$2$"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 입력 4는 3보다 크므로 f(4)=log₂(4−2)+2=3입니다. 다음 입력 3부터는 등호가 있는 첫 식을 씁니다.\n**Step 2.** f(3)=2^{3−2}=2이고 f(2)=2^{2−2}=1입니다. 따라서 4에서 세 번 적용하면 4→3→2→1입니다.\n**Step 3.** 3에서 두 번 적용해도 3→2→1입니다. 두 최종값의 합은 1+1=2입니다.",
    "difficulty": "lv4",
    "_qid": "R-0090",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 방정식·두 해·비에타",
    "problem": "방정식 $\\log_{3}(x-2)+\\log_{3}(12-x)=\\log_{3}16$의 두 실근을 $\\alpha<\\beta$라 한다. $\\alpha\\beta$의 값은?",
    "answerType": "choice",
    "choices": [
      "$35$",
      "$46$",
      "$38$",
      "$40$",
      "$28$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 정의역은 2<x<12입니다. 이 구간에서 로그를 합치면 (x−2)(12−x)=16입니다.\n**Step 2.** 곱을 펼치면 −x²+14x−24=16이므로 x²−14x+40=0입니다. 곱이 40이고 합이 14인 수는 4와 10입니다.\n**Step 3.** 전개해 정리하면 x²−14x+40=(x−4)(x−10)=0입니다.\n**Step 4.** 두 해 모두 정의역에 속하므로 근의 곱은 4×10=40입니다.",
    "difficulty": "lv4",
    "_qid": "R-0091",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "지수함수 매개변수·역함수·연립 조건",
    "problem": "$f(x)=2^{x-p}+q$에 대하여 $f(2)=5$, $f(4)=8$이다. $g$가 $f$의 역함수일 때 $p+q+g(12)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$10$",
      "$11$",
      "$13$",
      "$15$",
      "$14$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=2^{2−p}라 두면 입력이 2에서 4로 커질 때 지수항은 4배가 됩니다. t+q=5, 4t+q=8입니다.\n**Step 2.** 두 입력의 차가 2이므로 지수항의 비는 2²=4입니다. 두 식을 빼면 3t=8−5=3이고, 이로써 t와 q를 차례로 구할 수 있습니다.\n**Step 3.** 두 식을 빼면 t=1이고 q=4입니다. 2^{2−p}=1이므로 p=2입니다.\n**Step 4.** g(12)는 2^{x−2}+4=12의 해이므로 x−2=3, x=5입니다. 합은 2+4+5=11입니다.",
    "difficulty": "lv4",
    "_qid": "R-0092",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 진수 동치·교점의 기하",
    "problem": "두 곡선 $y=\\log_{3}(x-2)$, $y=\\log_{3}(10-x)$의 교점 $P$에서 $x$축에 내린 수선의 발을 $H$라 한다. $OH$의 2배는? (단, $O$는 원점)",
    "answerType": "choice",
    "choices": [
      "$12$",
      "$14$",
      "$10$",
      "$2$",
      "$20$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 공통 정의역은 2<x<10입니다. 같은 밑의 로그값이 같으므로 x−2=10−x입니다.\n**Step 2.** 따라서 교점의 x좌표는 6입니다. 수선의 발은 H=(6,0)이므로 OH=6입니다.\n**Step 3.** 그 두 배는 12입니다.",
    "difficulty": "lv4",
    "_qid": "R-0093",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "밑변환·로그 그래프·삼각형",
    "problem": "직선 $x=64$가 곡선 $y=\\log_2x$, $y=\\log_4x$와 만나는 점을 각각 $A,B$라 한다. 원점 $O$에 대하여 삼각형 $OAB$의 넓이는?",
    "answerType": "choice",
    "choices": [
      "$92$",
      "$96$",
      "$94$",
      "$106$",
      "$98$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 64=2⁶=4³이므로 x=64에서 두 높이는 6과 3입니다.\n**Step 2.** AB는 수직선분으로 길이가 3입니다. 이 선분을 밑변으로 잡으면 높이는 원점에서 x=64까지의 수평거리 64입니다.\n**Step 3.** 따라서 넓이는 3×64/2=96입니다.",
    "difficulty": "lv4",
    "_qid": "R-0094",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "밑변환·서로 다른 로그그래프 거리",
    "problem": "직선 $x=729$가 두 곡선 $y=\\log_{3}x$, $y=\\log_{9}x$와 만나는 점을 $A,B$라 한다. $AB^2$의 값은?",
    "answerType": "choice",
    "choices": [
      "$7$",
      "$19$",
      "$1$",
      "$9$",
      "$6$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 729=3⁶이고 9=3²이므로 729=9³이기도 합니다.\n**Step 2.** 따라서 같은 수직선 x=729 위의 두 높이는 6과 3입니다.\n**Step 3.** AB=6−3=3이므로 AB²=9입니다.",
    "difficulty": "lv4",
    "_qid": "R-0095",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 그래프·절편·삼각형 넓이",
    "problem": "곡선 $y=\\log_{3}(x-2)$의 $x$절편을 $A$라 하고, 곡선 위의 점 $B$의 $x$좌표가 $29$라 한다. $B$에서 $x$축에 내린 수선의 발을 $H$라 할 때 삼각형 $ABH$의 넓이의 2배는?",
    "answerType": "choice",
    "choices": [
      "$75$",
      "$84$",
      "$76$",
      "$78$",
      "$82$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그가 정의되는 범위는 x>2입니다. 이 안에서 x절편과 B의 높이를 구합니다.\n**Step 2.** x절편 A는 x−2=3⁰=1인 점이므로 A=(3,0)입니다.\n**Step 3.** B에서는 x=29이므로 y=log₃27=3입니다. 따라서 H=(29,0)이고 AH=26, BH=3입니다.\n**Step 4.** 넓이의 두 배는 직각을 이루는 두 변의 곱 26×3=78입니다.",
    "difficulty": "lv4",
    "_qid": "R-0096",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식·정수 격자·양끝값",
    "problem": "정수 $x$가 $0\\le \\log_{3}(x-2)\\le 4$를 만족한다. 가능한 $x$의 최솟값과 최댓값의 합은?",
    "answerType": "choice",
    "choices": [
      "$90$",
      "$86$",
      "$84$",
      "$88$",
      "$82$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3이 1보다 크므로 0≤log₃(x−2)≤4는 1≤x−2≤81과 같습니다.\n**Step 2.** 양변에 2를 더하면 3≤x≤83입니다. 양 끝에 등호가 있으므로 둘 다 허용됩니다.\n**Step 3.** 최솟값과 최댓값의 합은 3+83=86입니다.",
    "difficulty": "lv4",
    "_qid": "R-0097",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수·로그 역함수·합성 관계",
    "problem": "$f(x)=3^{x-2}+4$, $g(x)=\\log_{3}(x-4)+2$이다. $g(f(4))+f(g(13))$의 값은?",
    "answerType": "choice",
    "choices": [
      "$17$",
      "$22$",
      "$20$",
      "$5$",
      "$29$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g에 넣는 값은 4보다 커야 합니다. f는 양수인 지수항에 4를 더하므로 g(f(4))가 정의되고, g(13) 역시 정의됩니다.\n**Step 2.** 먼저 f(4)=3²+4=13입니다. 그러면 g(f(4))=log₃(13−4)+2=4입니다.\n**Step 3.** 반대 순서에서는 g(13)=4를 먼저 구하고 f(4)=13을 얻습니다.\n**Step 4.** 두 항의 합은 4+13=17입니다.",
    "difficulty": "lv4",
    "_qid": "R-0098",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대칭·행렬식·삼각형 넓이",
    "problem": "$y=3^x$의 점 $P(2,9)$와 역함수 $y=\\log_{3}x$의 점 $Q(9,2)$ 및 원점 $O$로 만든 삼각형의 넓이의 2배는?",
    "answerType": "choice",
    "choices": [
      "$81$",
      "$74$",
      "$79$",
      "$77$",
      "$85$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 원점과 P(2,9), Q(9,2)가 이루는 삼각형에서 넓이의 두 배는 좌표 교차곱 차의 절댓값입니다.\n**Step 2.** 두 교차곱은 2×2=4와 9×9=81입니다.\n**Step 3.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 4.** 따라서 구하는 값은 |4−81|=77입니다.",
    "difficulty": "lv4",
    "_qid": "R-0099",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "평행이동 역함수·좌표거리",
    "problem": "$f(x)=3^{x-2}$의 역함수를 $g$라 한다. $f$ 위의 점 $P(4,9)$를 $y=x$에 대칭한 점 $Q$에 대하여 두 점의 가로 거리와 세로 거리의 합는?",
    "answerType": "choice",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$10$",
      "$5$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 직선 y=x에 대칭시키면 P(4,9)의 두 좌표가 바뀌어 Q=(9,4)가 됩니다.\n**Step 2.** 가로 차와 세로 차의 절댓값은 각각 5입니다.\n**Step 3.** 문제에서 두 거리를 더하므로 5+5=10입니다.",
    "difficulty": "lv4",
    "_qid": "R-0100",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "거듭제곱 지수 정리",
    "problem": "$2^3\\times2^4\\div2^2=2^k$를 만족하는 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "5",
      "10",
      "13",
      "-5",
      "2"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 2의 거듭제곱끼리 곱하면 인수 2의 개수가 합쳐져 지수는 3+4=7입니다.\n**Step 2.** 여기서 2의 2제곱으로 나누면 인수 2개가 약분됩니다.\n**Step 3.** 남은 지수는 7−2=5이므로 k=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0101",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "거듭제곱 지수 정리",
    "problem": "$2^5\\times2^2\\div2^3=2^k$를 만족하는 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "7",
      "1",
      "-6",
      "4",
      "-1"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 2의 거듭제곱끼리 곱하면 인수 2의 개수가 합쳐져 지수는 5+2=7입니다.\n**Step 2.** 여기서 2의 3제곱으로 나누면 인수 3개가 약분됩니다.\n**Step 3.** 남은 지수는 7−3=4이므로 k=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0102",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "지수방정식의 그래프 해석",
    "problem": "두 함수 $y=2^x$과 $y=4$의 그래프가 만나는 점의 $x$좌표는?",
    "answerType": "short",
    "choices": [],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 두 그래프의 높이가 같으므로 2ˣ=4입니다.\n**Step 2.** 4를 같은 밑으로 쓰면 2²입니다.\n**Step 3.** 2의 지수함수는 증가하므로 이 높이에 도달하는 입력은 x=2 하나입니다.",
    "difficulty": "lv1",
    "_qid": "R-0103",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수-로그 역연산",
    "problem": "$2^{\\log_{2}5}$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 5,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=log₂5라고 놓으면 로그의 정의에 따라 2ᵗ=5입니다.\n**Step 2.** 문제의 지수 자리에 들어 있는 수가 바로 t입니다.\n**Step 3.** 따라서 주어진 거듭제곱은 2ᵗ=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0104",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그 덧셈",
    "problem": "$\\log_{2}4+\\log_{2}8$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$4$",
      "③$5$",
      "④$6$",
      "⑤$7$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 4=2²이므로 첫째 로그는 2입니다.\n**Step 2.** 8=2³이므로 둘째 로그는 3입니다.\n**Step 3.** 두 값을 더하면 2+3=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0105",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그를 지수로 변환",
    "problem": "$\\log_{2}32$의 값은?",
    "answerType": "choice",
    "choices": [
      "0",
      "-5",
      "8",
      "9",
      "5"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그값을 t라 놓으면 2ᵗ=32를 만족하는 지수를 찾는 문제가 됩니다.\n**Step 2.** 2×2×2×2×2=32이므로 필요한 인수는 5개입니다.\n**Step 3.** 따라서 t=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0106",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그를 지수로 변환",
    "problem": "$\\log_{3}27$의 값은?",
    "answerType": "choice",
    "choices": [
      "1",
      "3",
      "0",
      "11",
      "6"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그값을 t라 놓으면 3ᵗ=27을 만족하는 지수를 찾는 문제가 됩니다.\n**Step 2.** 3×3×3=27이므로 필요한 인수는 3개입니다.\n**Step 3.** 따라서 t=3입니다.",
    "difficulty": "lv1",
    "_qid": "R-0107",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수-로그 복합 계산",
    "problem": "$3^{2\\log_{3}2}$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=log₃2라 두면 3ᵗ=2입니다.\n**Step 2.** 지수가 2t이므로 3^{2t}=(3ᵗ)²로 묶을 수 있습니다.\n**Step 3.** 따라서 값은 2²=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0108",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그 덧셈 (음수 포함)",
    "problem": "$\\log_{3}9+\\log_{3}\\dfrac{1}{3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$-1$",
      "②$0$",
      "③$1$",
      "④$2$",
      "⑤$3$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 9=3²이므로 log₃9=2입니다.\n**Step 2.** 1/3은 3의 역수이므로 3⁻¹입니다. 따라서 둘째 로그는 −1입니다.\n**Step 3.** 두 값을 더하면 2+(−1)=1입니다.",
    "difficulty": "lv1",
    "_qid": "R-0109",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "밑이 다른 로그 계산",
    "problem": "$\\log_{2}16-\\log_{4}16$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$1$",
      "②$2$",
      "③$3$",
      "④$4$",
      "⑤$6$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수가 같지만 밑이 다르므로 각각의 밑으로 16을 씁니다.\n**Step 2.** 16=2⁴이므로 첫 로그는 4이고, 16=4²이므로 둘째 로그는 2입니다.\n**Step 3.** 그 차는 4−2=2입니다.",
    "difficulty": "lv1",
    "_qid": "R-0110",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그의 합과 차",
    "problem": "$\\log_2(2^2)+\\log_2(2^3)-\\log_2 2$의 값은?",
    "answerType": "choice",
    "choices": [
      "-6",
      "8",
      "4",
      "3",
      "-4"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑이 2인 로그에서 진수가 2의 거듭제곱이면 결과는 그 지수입니다.\n**Step 2.** 첫 두 로그의 값은 2, 3이고, 마지막 log₂2는 2¹=2이므로 1입니다.\n**Step 3.** 주어진 부호대로 계산하면 2+3−1=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0111",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그의 합과 차",
    "problem": "$\\log_2(2^3)+\\log_2(2^4)-\\log_2 2$의 값은?",
    "answerType": "choice",
    "choices": [
      "8",
      "6",
      "-4",
      "3",
      "14"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑이 2인 로그에서 진수가 2의 거듭제곱이면 결과는 그 지수입니다.\n**Step 2.** 첫 두 로그의 값은 3, 4이고, 마지막 log₂2는 2¹=2이므로 1입니다.\n**Step 3.** 주어진 부호대로 계산하면 3+4−1=6입니다.",
    "difficulty": "lv1",
    "_qid": "R-0112",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수와 로그 혼합 덧셈",
    "problem": "$4^{\\frac{1}{2}}+\\log_{5}25$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 지수 1/2은 양의 제곱근을 뜻하므로 4의 1/2제곱은 2입니다.\n**Step 2.** 5²=25이므로 log₅25도 2입니다.\n**Step 3.** 따라서 합은 2+2=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0113",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그 밑변환 곱셈",
    "problem": "$\\log_{2}3\\cdot\\log_{3}8$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$1$",
      "②$2$",
      "③$3$",
      "④$4$",
      "⑤$8$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑을 바꿀 때 분모에 놓이는 log₂3은 0이 아닙니다. 3이 2⁰=1과 다르기 때문입니다.\n**Step 2.** log₃8을 밑 2로 바꾸면 log₂8/log₂3입니다.\n**Step 3.** 여기에 첫 인수 log₂3을 곱하면 분모와 약분되어 log₂8만 남습니다.\n**Step 4.** 2³=8이므로 답은 3입니다.",
    "difficulty": "lv1",
    "_qid": "R-0114",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "지수함수의 역함수 기본",
    "problem": "$f(x)=2^x$의 역함수를 $g(x)$라 할 때 $g(16)$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 역함수는 출력에서 원래 입력을 찾습니다. 따라서 g(16)은 2ˣ=16의 해입니다.\n**Step 2.** 16을 밑 2로 쓰면 2⁴입니다.\n**Step 3.** 두 지수가 같아야 하므로 g(16)=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0115",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "밑 통일",
    "problem": "$3^{x+2}=3^7$일 때 $x$의 값은?",
    "answerType": "choice",
    "choices": [
      "5",
      "3",
      "2",
      "10",
      "4"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 양변은 모두 밑이 3인 거듭제곱입니다.\n**Step 2.** 밑 3의 지수함수는 증가하므로 값이 같으면 지수도 같아 x+2=7입니다.\n**Step 3.** 양변에서 2를 빼면 x=5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0116",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_basic",
    "type": "밑 통일",
    "problem": "$3^{x+3}=3^7$일 때 $x$의 값은?",
    "answerType": "choice",
    "choices": [
      "4",
      "2",
      "3",
      "12",
      "1"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 양변은 모두 밑이 3인 거듭제곱입니다.\n**Step 2.** 밑 3의 지수함수는 증가하므로 값이 같으면 지수도 같아 x+3=7입니다.\n**Step 3.** 양변에서 3을 빼면 x=4입니다.",
    "difficulty": "lv1",
    "_qid": "R-0117",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "평행이동된 지수함수의 역함수",
    "problem": "$f(x)=3^{x+1}$의 역함수를 $g(x)$라 할 때 $g(27)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$0$",
      "②$1$",
      "③$2$",
      "④$3$",
      "⑤$4$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(27)는 3^{x+1}=27을 만족시키는 입력입니다.\n**Step 2.** 27=3³이므로 x+1=3입니다.\n**Step 3.** 따라서 그 입력은 x=2입니다.",
    "difficulty": "lv1",
    "_qid": "R-0118",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "로그함수의 역함수",
    "problem": "함수 $f(x)=\\log_{2}x$의 역함수를 $g(x)$라 할 때 $g(5)$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 32,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(5)는 원래 함수에 넣어 출력 5를 만드는 수입니다.\n**Step 2.** 따라서 log₂x=5를 만족해야 합니다.\n**Step 3.** 로그의 정의에서 x=2⁵=32입니다.",
    "difficulty": "lv1",
    "_qid": "R-0119",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 값의 합",
    "problem": "$f(x)=2^x$의 역함수 $g(x)$에 대하여 $g(4)+g(8)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$4$",
      "③$5$",
      "④$6$",
      "⑤$7$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(4)는 2ˣ=4의 해이므로 2입니다.\n**Step 2.** g(8)은 2ˣ=8의 해이므로 3입니다.\n**Step 3.** 따라서 두 역함수값의 합은 5입니다.",
    "difficulty": "lv1",
    "_qid": "R-0120",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "진수 조건을 갖는 로그 방정식",
    "problem": "$\\log_2(x-2)=4$의 해 $x$는?",
    "answerType": "choice",
    "choices": [
      "13",
      "23",
      "28",
      "18",
      "17"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 x−2가 양수여야 하므로 x>2입니다.\n**Step 2.** 로그값이 4이라는 것은 진수 x−2가 2의 4제곱, 즉 16이라는 뜻입니다.\n**Step 3.** 따라서 x=16+2=18이고 정의역도 만족합니다.",
    "difficulty": "lv1",
    "_qid": "R-0121",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "진수 조건을 갖는 로그 방정식",
    "problem": "$\\log_2(x-3)=3$의 해 $x$는?",
    "answerType": "choice",
    "choices": [
      "9",
      "16",
      "1",
      "11",
      "8"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 x−3가 양수여야 하므로 x>3입니다.\n**Step 2.** 로그값이 3이라는 것은 진수 x−3가 2의 3제곱, 즉 8이라는 뜻입니다.\n**Step 3.** 따라서 x=8+3=11이고 정의역도 만족합니다.",
    "difficulty": "lv1",
    "_qid": "R-0122",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수와 y=x 대칭",
    "problem": "함수 $f(x)=5^x$의 그래프 위의 점 $(1,\\ 5)$에 대하여, 역함수 $g(x)$의 그래프 위의 대응하는 점의 좌표가 $(a,\\ b)$일 때 $a+b$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": 6,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 원래 함수에서 입력 1에 대응하는 출력은 5입니다.\n**Step 2.** 역함수에서는 이 대응이 뒤집혀 입력 5의 출력이 1입니다. 따라서 (a,b)=(5,1)입니다.\n**Step 3.** 구하는 합은 5+1=6입니다.",
    "difficulty": "lv1",
    "_qid": "R-0123",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "평행이동된 지수함수의 역함수 (복합)",
    "problem": "$f(x)=2^{x-2}+1$의 역함수를 $g(x)$라 할 때 $g(5)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$3$",
      "③$4$",
      "④$5$",
      "⑤$6$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 원래 함수의 출력은 1보다 크므로 역함수의 입력도 1보다 커야 합니다. 5는 이 조건을 만족합니다.\n**Step 2.** 역함수값 g(5)를 구하려면 2^{x−2}+1=5를 풉니다.\n**Step 3.** 1을 빼면 2^{x−2}=4=2²이므로 x−2=2입니다.\n**Step 4.** 따라서 x=4가 원하는 입력입니다.",
    "difficulty": "lv1",
    "_qid": "R-0124",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "로그함수의 역함수 (합 계산)",
    "problem": "$f(x)=\\log_{3}(x-2)$의 역함수를 $g(x)$라 할 때 $g(2)+g(0)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$10$",
      "②$12$",
      "③$14$",
      "④$16$",
      "⑤$18$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(2)는 log₃(x−2)=2의 해입니다. x−2=9에서 g(2)=11입니다.\n**Step 2.** g(0)은 x−2=3⁰=1을 만족하는 입력이므로 3입니다. 두 입력 모두 x>2입니다.\n**Step 3.** 따라서 g(2)+g(0)=11+3=14입니다.",
    "difficulty": "lv1",
    "_qid": "R-0125",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "역함수 관계 이용",
    "problem": "$\\log_{2}(2^{x-2})=5$를 만족하는 $x$의 값은?",
    "answerType": "choice",
    "choices": [
      "4",
      "6",
      "13",
      "15",
      "7"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2의 로그는 2를 몇 제곱했는지 읽습니다. 진수 2^{x−2}는 항상 양수입니다.\n**Step 2.** 따라서 로그를 취한 결과는 지수 x−2이고, 조건은 x−2=5입니다.\n**Step 3.** 양변에 2를 더하면 x=7입니다.",
    "difficulty": "lv2",
    "_qid": "R-0126",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "역함수 관계 이용",
    "problem": "$\\log_{3}(3^{x-1})=4$를 만족하는 $x$의 값은?",
    "answerType": "choice",
    "choices": [
      "5",
      "0",
      "17",
      "6",
      "8"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3의 로그는 3을 몇 제곱했는지 읽습니다. 진수 3^{x−1}는 항상 양수입니다.\n**Step 2.** 따라서 로그를 취한 결과는 지수 x−1이고, 조건은 x−1=4입니다.\n**Step 3.** 양변에 1을 더하면 x=5입니다.",
    "difficulty": "lv2",
    "_qid": "R-0127",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "graph_func",
    "type": "그래프 함수",
    "problem": "함수 $y=2^x$의 그래프와 함수 $y=16\\cdot 2^{-x}$의 그래프의 교점의 $y$좌표를 구하시오.",
    "answerType": "short",
    "choices": [],
    "answer": "4",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 두 높이가 같으므로 2ˣ=16×2^{−x}입니다.\n**Step 2.** 16=2⁴이므로 오른쪽은 2^{4−x}입니다. 따라서 x=4−x에서 x=2입니다.\n**Step 3.** 구하는 값은 y좌표이므로 y=2²=4입니다.",
    "difficulty": "lv2",
    "_qid": "R-0128",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "$\\log_2 3=a$, $\\log_2 5=b$일 때, $\\log_2 45$를 $a$, $b$로 나타내면?",
    "answerType": "choice",
    "choices": [
      "①$2a+b$",
      "②$a+2b$",
      "③$a+b+1$",
      "④$3a+b$",
      "⑤$a+b$"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 주어진 a와 b에 맞추어 45를 3과 5의 곱으로 쓰면 45=3²×5입니다.\n**Step 2.** 곱의 로그는 로그의 합이고, 3²에는 인수 3이 두 개 있으므로 log₂45=2log₂3+log₂5입니다.\n**Step 3.** 주어진 문자를 대입하면 2a+b입니다.",
    "difficulty": "lv2",
    "_qid": "R-0129",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "$\\log_3 4\\times\\log_4 9$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$1$",
      "②$2$",
      "③$3$",
      "④$4$",
      "⑤$6$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑변환식의 분모 log₃4는 4≠1이므로 0이 아닙니다. 따라서 같은 인수를 약분할 수 있습니다.\n**Step 2.** 둘째 로그의 밑을 3으로 바꾸면 log₄9=log₃9/log₃4입니다.\n**Step 3.** 여기에 첫 인수 log₃4를 곱하면 같은 인수가 약분됩니다.\n**Step 4.** 남는 값은 log₃9=2입니다.",
    "difficulty": "lv2",
    "_qid": "R-0130",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그합과 진수조건",
    "problem": "$\\log_2x+\\log_2(x-2)=\\log_2 8$의 해 $x$는?",
    "answerType": "choice",
    "choices": [
      "8",
      "12",
      "14",
      "4",
      "7"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수 x와 x−2가 양수여야 하므로 x>2입니다.\n**Step 2.** 로그를 합치면 x(x−2)=8입니다. 정리하면 (x−4)(x+2)=0입니다.\n**Step 3.** 후보는 4와 -2이지만 x>2를 만족하는 해는 4 하나입니다.",
    "difficulty": "lv2",
    "_qid": "R-0131",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그합과 진수조건",
    "problem": "$\\log_2x+\\log_2(x-2)=\\log_2 3$의 해 $x$는?",
    "answerType": "choice",
    "choices": [
      "4",
      "-7",
      "3",
      "13",
      "6"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 진수 x와 x−2가 양수여야 하므로 x>2입니다.\n**Step 2.** 로그를 합치면 x(x−2)=3입니다. 정리하면 (x−3)(x+1)=0입니다.\n**Step 3.** 후보는 3와 -1이지만 x>2를 만족하는 해는 3 하나입니다.",
    "difficulty": "lv2",
    "_qid": "R-0132",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "$2^{\\log_2 5}+3^{\\log_3 7}$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "12",
    "explanation": "**[단계별 풀이]**\n**Step 1.** log₂5는 2를 거듭제곱하여 5를 만드는 지수이므로 첫 항의 값은 5입니다.\n**Step 2.** 마찬가지로 log₃7을 3의 지수에 넣으면 7이 됩니다.\n**Step 3.** 따라서 합은 5+7=12입니다.",
    "difficulty": "lv2",
    "_qid": "R-0133",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "$\\log_{25} 125$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$\\frac{2}{3}$",
      "②$1$",
      "③$\\frac{3}{2}$",
      "④$\\frac{5}{2}$",
      "⑤$\\frac{5}{3}$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=log₂₅125라 두면 25ᵗ=125입니다.\n**Step 2.** 25=5², 125=5³이므로 5^{2t}=5³입니다.\n**Step 3.** 지수 2t=3에서 t=3/2입니다.",
    "difficulty": "lv2",
    "_qid": "R-0134",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "방정식 $4^x-3\\cdot 2^x-4=0$의 양의 실근을 구하시오.",
    "answerType": "short",
    "choices": [],
    "answer": "2",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 4ˣ=(2ˣ)²이므로 t=2ˣ로 놓으면 t²−3t−4=0입니다.\n**Step 2.** (t−4)(t+1)=0에서 t=4 또는 −1입니다. 2ˣ는 양수이므로 −1은 제외합니다.\n**Step 3.** 2ˣ=4에서 x=2이고, 이는 양의 실근입니다.",
    "difficulty": "lv2",
    "_qid": "R-0135",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "평행이동된 함수의 좌표",
    "problem": "$y=2^{x-3}+5$의 그래프가 직선 $y=9$와 만나는 점의 $x$좌표는?",
    "answerType": "choice",
    "choices": [
      "11",
      "8",
      "13",
      "3",
      "5"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 곡선의 높이가 9이므로 2^{x−3}+5=9입니다.\n**Step 2.** 양변에서 5를 빼면 지수항이 4이고 이는 2²입니다.\n**Step 3.** 같은 밑의 지수를 비교해 x−3=2이므로 x=5입니다.",
    "difficulty": "lv2",
    "_qid": "R-0136",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "평행이동된 함수의 좌표",
    "problem": "$y=3^{x-2}+4$의 그래프가 직선 $y=13$와 만나는 점의 $x$좌표는?",
    "answerType": "choice",
    "choices": [
      "10",
      "7",
      "9",
      "4",
      "12"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 곡선의 높이가 13이므로 3^{x−2}+4=13입니다.\n**Step 2.** 양변에서 4를 빼면 지수항이 9이고 이는 3²입니다.\n**Step 3.** 같은 밑의 지수를 비교해 x−2=2이므로 x=4입니다.",
    "difficulty": "lv2",
    "_qid": "R-0137",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "$\\log_2 3\\cdot\\log_3 4\\cdot\\log_4 8$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$1$",
      "②$2$",
      "③$3$",
      "④$4$",
      "⑤$6$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑변환에서 분모로 쓰는 log₂3과 log₂4는 진수가 1보다 크므로 모두 양수입니다.\n**Step 2.** 밑을 모두 2로 통일하면 둘째 인수는 log₂4/log₂3, 셋째 인수는 log₂8/log₂4입니다.\n**Step 3.** 세 인수를 곱하면 log₂3과 log₂4가 각각 분자와 분모에서 약분됩니다.\n**Step 4.** 남은 log₂8은 2³=8에서 3입니다.",
    "difficulty": "lv2",
    "_qid": "R-0138",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "지수·로그 혼합",
    "problem": "$9^{\\frac{1}{2}\\log_3 4}$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$3$",
      "③$4$",
      "④$6$",
      "⑤$9$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 9를 3²으로 바꾸면 거듭제곱의 지수에 2가 곱해집니다.\n**Step 2.** 이에 따라 지수의 1/2과 2가 약분되어 3^{log₃4}가 됩니다.\n**Step 3.** log₃4는 3을 거듭제곱해 4를 만드는 지수이므로 결과는 4입니다.",
    "difficulty": "lv2",
    "_qid": "R-0139",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "$f(x)=2^{x-1}$일 때, $f^{-1}(8)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$2$",
      "②$3$",
      "③$4$",
      "④$5$",
      "⑤$6$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 역함수 기호는 f의 출력 8에 대응하는 입력을 묻습니다.\n**Step 2.** 2^{x−1}=8=2³이므로 x−1=3입니다.\n**Step 3.** 따라서 f⁻¹(8)=4입니다.",
    "difficulty": "lv2",
    "_qid": "R-0140",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "평행이동과 역산",
    "problem": "$y=\\log_{2}(x-1)$ 위의 점 $P$의 $y$좌표가 $3$일 때 $P$의 $x$좌표는?",
    "answerType": "choice",
    "choices": [
      "1",
      "10",
      "-1",
      "9",
      "21"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 곡선 위의 점은 진수 x−1이 양수인 x>1에 있습니다.\n**Step 2.** 점의 높이를 곡선식에 넣으면 log₂(x−1)=3입니다.\n**Step 3.** 로그의 정의에 따라 x−1=2의 3제곱=8입니다.\n**Step 4.** 따라서 x=9이고 진수가 양수이므로 이 점은 곡선 위에 있습니다.",
    "difficulty": "lv2",
    "_qid": "R-0141",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "평행이동과 역산",
    "problem": "$y=\\log_{3}(x-2)$ 위의 점 $P$의 $y$좌표가 $2$일 때 $P$의 $x$좌표는?",
    "answerType": "choice",
    "choices": [
      "23",
      "3",
      "11",
      "9",
      "21"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 x−2가 양수인 x>2에서 주어진 높이에 대응하는 점을 찾습니다.\n**Step 2.** 점의 높이를 곡선식에 넣으면 log₃(x−2)=2입니다.\n**Step 3.** 로그의 정의에 따라 x−2=3의 2제곱=9입니다.\n**Step 4.** 따라서 x=11이고 진수가 양수이므로 이 점은 곡선 위에 있습니다.",
    "difficulty": "lv2",
    "_qid": "R-0142",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "$f(x)=\\log_3(x-2)$일 때, $f^{-1}(2)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$5$",
      "②$7$",
      "③$9$",
      "④$11$",
      "⑤$13$"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** f⁻¹(2)는 log₃(x−2)=2를 만족하는 입력입니다.\n**Step 2.** 진수 x−2는 3²=9여야 합니다.\n**Step 3.** 따라서 x=11이고 정의역 x>2에 속합니다.",
    "difficulty": "lv2",
    "_qid": "R-0143",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "함수 $f(x)=3^x+1$의 역함수를 $g(x)$라 할 때, $g(4)$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "1",
    "explanation": "**[단계별 풀이]**\n**Step 1.** g(4)는 f의 출력이 4가 될 때의 입력입니다.\n**Step 2.** 3ˣ+1=4에서 3ˣ=3=3¹입니다.\n**Step 3.** 따라서 g(4)=1입니다.",
    "difficulty": "lv2",
    "_qid": "R-0144",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "함수 $f(x)=2^x$의 그래프와 그 역함수 $f^{-1}(x)$의 그래프의 교점이 직선 $y=x$ 위에 있을 때, 교점의 좌표 $(a, a)$에서 $2^a=a$를 만족하는 양수 $a$에 대하여, $f(a)+f^{-1}(a)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$a$",
      "②$2a$",
      "③$a^2$",
      "④$a+1$",
      "⑤$3a$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 점 P의 x좌표가 4이고 P=(a,a)이므로 a=4입니다. 실제로 f(4)=2⁰+3=4입니다.\n**Step 2.** 입력 4에 출력 4가 대응하므로 역함수에서도 입력 4에 출력 4가 대응합니다.\n**Step 3.** 따라서 f(a)+f⁻¹(a)=a+a=2a입니다. 수치로는 8이며 해당 선지는 ②입니다.",
    "difficulty": "lv2",
    "_qid": "R-0145",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "정수해 개수",
    "problem": "정수 $x$가 $2^x>2^1$, $x\\le 3$를 동시에 만족할 때 가능한 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "8",
      "-1",
      "2",
      "6",
      "-8"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 지수함수는 증가합니다.\n**Step 2.** 따라서 첫 부등식은 x>1이고, 나머지 조건까지 합치면 1<x≤3입니다.\n**Step 3.** 가능한 정수는 2, 3 두 개입니다.",
    "difficulty": "lv2",
    "_qid": "R-0146",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "정수해 개수",
    "problem": "정수 $x$가 $3^x>3^2$, $x\\le 4$를 동시에 만족할 때 가능한 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "-3",
      "2",
      "8",
      "1",
      "0"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3가 1보다 크므로 지수함수는 증가합니다.\n**Step 2.** 따라서 첫 부등식은 x>2이고, 나머지 조건까지 합치면 2<x≤4입니다.\n**Step 3.** 가능한 정수는 3, 4 두 개입니다.",
    "difficulty": "lv2",
    "_qid": "R-0147",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "$f(x)=\\log_2(2x+6)$일 때, $f^{-1}(4)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$3$",
      "②$5$",
      "③$7$",
      "④$9$",
      "⑤$11$"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수 조건 2x+6>0을 풀면 x>−3입니다. 이 범위 안에서 출력을 4로 만드는 입력을 찾습니다.\n**Step 2.** f⁻¹(4)를 찾으려면 log₂(2x+6)=4를 풉니다.\n**Step 3.** 진수가 2⁴=16이어야 하므로 2x+6=16입니다.\n**Step 4.** 2x=10에서 x=5이고 진수도 양수입니다.",
    "difficulty": "lv2",
    "_qid": "R-0148",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "함수 $f(x)=3^{2x}-2$의 역함수를 $g(x)$라 할 때, $g(7)$의 값은?",
    "answerType": "short",
    "choices": [],
    "answer": "1",
    "explanation": "**[단계별 풀이]**\n**Step 1.** 3의 거듭제곱은 양수이므로 f의 출력은 −2보다 큽니다. 따라서 출력 7의 역함수값을 구할 수 있습니다.\n**Step 2.** g(7)는 3^{2x}−2=7을 만족하는 입력입니다.\n**Step 3.** 양변에 2를 더하면 3^{2x}=9=3²입니다.\n**Step 4.** 지수가 같으므로 2x=2에서 x=1입니다.",
    "difficulty": "lv2",
    "_qid": "R-0149",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수",
    "problem": "함수 $f(x)=\\log_4(x+3)-1$의 역함수를 $f^{-1}$이라 할 때, $f^{-1}(0)+f^{-1}(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "①$10$",
      "②$12$",
      "③$14$",
      "④$16$",
      "⑤$18$"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그의 진수 x+3이 양수이려면 원래 입력은 x>−3이어야 합니다.\n**Step 2.** 출력이 0일 때 log₄(x+3)=1입니다. 따라서 x+3=4에서 f⁻¹(0)=1입니다.\n**Step 3.** 출력이 1일 때는 log₄(x+3)=2이므로 x+3=16에서 f⁻¹(1)=13입니다.\n**Step 4.** 두 경우 모두 진수가 양수이며, 합은 1+13=14입니다.",
    "difficulty": "lv2",
    "_qid": "R-0150",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "지수함수의 수평 대칭과 교점",
    "problem": "두 곡선 $y=2^{x-1}$, $y=2^{7-x}$의 교점을 $P$라 한다. $P$에서 두 좌표축에 내린 수선의 발을 $H,K$라 할 때 직사각형 $OH P K$의 넓이는?",
    "answerType": "choice",
    "choices": [
      "32",
      "35",
      "25",
      "19",
      "34"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 같은 밑의 지수함숫값이 같으므로 x−1=7−x입니다.\n**Step 2.** 이를 풀면 x=4이고 높이는 2^{4−1}=8입니다.\n**Step 3.** 좌표축에 수선을 내려 만든 직사각형의 가로와 세로는 이 점의 두 좌표입니다. 넓이는 4×8=32입니다.",
    "difficulty": "lv3",
    "_qid": "R-0151",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "지수함수의 수평 대칭과 교점",
    "problem": "두 곡선 $y=3^{x-2}$, $y=3^{6-x}$의 교점을 $P$라 한다. $P$에서 두 좌표축에 내린 수선의 발을 $H,K$라 할 때 직사각형 $OH P K$의 넓이는?",
    "answerType": "choice",
    "choices": [
      "55",
      "36",
      "33",
      "51",
      "27"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 교점에서는 같은 밑의 지수함숫값이 같으므로 x−2=6−x입니다.\n**Step 2.** 이를 풀면 x=4이고 높이는 3^{4−2}=9입니다.\n**Step 3.** 좌표축에 수선을 내려 만든 직사각형의 가로와 세로는 이 점의 두 좌표입니다. 넓이는 4×9=36입니다.",
    "difficulty": "lv3",
    "_qid": "R-0152",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 위 두 점의 좌표 차",
    "problem": "곡선 $y=\\log_{2}x$ 위의 두 점 $A,B$의 세로 좌표는 각각 $3$, $4$이다. $A,B$를 대각선의 양 끝점으로 하는 축에 평행한 직사각형의 둘레는?",
    "answerType": "choice",
    "choices": [
      "19",
      "37",
      "25",
      "18",
      "17"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그의 정의에 따라 높이가 3, 4인 점의 x좌표는 각각 8, 16입니다.\n**Step 2.** 두 점이 마주 보는 꼭짓점이므로 가로는 두 x좌표의 차 8, 세로는 두 높이의 차 1입니다.\n**Step 3.** 둘레는 네 변의 합이므로 2×(8+1)=18입니다.",
    "difficulty": "lv3",
    "_qid": "R-0153",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그함수 위 두 점의 좌표 차",
    "problem": "곡선 $y=\\log_{3}x$ 위의 두 점 $A,B$의 세로 좌표는 각각 $2$, $3$이다. $A,B$를 대각선의 양 끝점으로 하는 축에 평행한 직사각형의 둘레는?",
    "answerType": "choice",
    "choices": [
      "47",
      "53",
      "33",
      "38",
      "41"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그의 정의에 따라 높이가 2, 3인 점의 x좌표는 각각 9, 27입니다.\n**Step 2.** 두 점이 마주 보는 꼭짓점이므로 가로는 두 x좌표의 차 18, 세로는 두 높이의 차 1입니다.\n**Step 3.** 둘레는 네 변의 합이므로 2×(18+1)=38입니다.",
    "difficulty": "lv3",
    "_qid": "R-0154",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "서로 다른 지수함수의 평행이동 교점",
    "problem": "곡선 $y=2^x+1$와 $y=2^{x+1}-5$의 교점 $P$에서 $y$좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "0",
      "19",
      "-2",
      "7",
      "4"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=2ˣ로 놓으면 지수가 1 늘어난 항은 2t입니다.\n**Step 2.** 교점에서 두 높이가 같으므로 t+1=2t−5, 즉 1×t=6입니다. 따라서 t=6입니다.\n**Step 3.** 첫 곡선의 높이는 t+1이므로 y=7입니다.",
    "difficulty": "lv3",
    "_qid": "R-0155",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "서로 다른 지수함수의 평행이동 교점",
    "problem": "곡선 $y=3^x+1$와 $y=3^{x+1}-5$의 교점 $P$에서 $y$좌표를 구하시오.",
    "answerType": "choice",
    "choices": [
      "7",
      "6",
      "4",
      "-3",
      "-5"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=3ˣ로 놓으면 지수가 1 늘어난 항은 3t입니다.\n**Step 2.** 교점에서 두 높이가 같으므로 t+1=3t−5, 즉 2×t=6입니다. 따라서 t=3입니다.\n**Step 3.** 첫 곡선의 높이는 t+1이므로 y=4입니다.",
    "difficulty": "lv3",
    "_qid": "R-0156",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식과 짝수 조건",
    "problem": "양의 짝수 $n$이 $\\log_{2}n>2$ 및 $n\\le 18$을 만족한다. 가능한 $n$의 개수는?",
    "answerType": "choice",
    "choices": [
      "7",
      "14",
      "10",
      "26",
      "2"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 로그 부등식은 n>4과 같습니다.\n**Step 2.** 상한 18까지 이 조건을 만족하는 첫 짝수는 6이고 마지막은 18입니다.\n**Step 3.** 짝수가 2씩 증가하므로 개수는 (18−6)/2+1=7개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0157",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식과 짝수 조건",
    "problem": "양의 짝수 $n$이 $\\log_{3}n>1$ 및 $n\\le 24$을 만족한다. 가능한 $n$의 개수는?",
    "answerType": "choice",
    "choices": [
      "11",
      "2",
      "23",
      "4",
      "30"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3가 1보다 크므로 로그 부등식은 n>3과 같습니다.\n**Step 2.** 상한 24까지 이 조건을 만족하는 첫 짝수는 4이고 마지막은 24입니다.\n**Step 3.** 짝수가 2씩 증가하므로 개수는 (24−4)/2+1=11개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0158",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 합성 및 평행이동",
    "problem": "$f(x)=2^{x-1}$, $g=f^{-1}$라 한다. $g(8)+f(4)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "9",
      "5",
      "17",
      "21",
      "12"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 먼저 f(4)=2^{4−1}=8입니다.\n**Step 2.** 역함수는 이 대응을 거꾸로 읽으므로 g(8)=4입니다.\n**Step 3.** 두 함수값을 더하면 4+8=12입니다.",
    "difficulty": "lv3",
    "_qid": "R-0159",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 합성 및 평행이동",
    "problem": "$f(x)=3^{x-1}$, $g=f^{-1}$라 한다. $g(9)+f(3)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "21",
      "11",
      "12",
      "16",
      "3"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 먼저 f(3)=3^{3−1}=9입니다.\n**Step 2.** 역함수는 이 대응을 거꾸로 읽으므로 g(9)=3입니다.\n**Step 3.** 두 함수값을 더하면 3+9=12입니다.",
    "difficulty": "lv3",
    "_qid": "R-0160",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "합성 로그의 정의역과 정수 개수",
    "problem": "함수 $f(x)=\\log_{2}(x-2)+\\log_{2}(5-x)$의 정의역에 속하는 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "-11",
      "14",
      "3",
      "2",
      "25"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 로그를 각각 계산하려면 두 진수가 모두 양수여야 합니다.\n**Step 2.** x−2>0에서 x>2, 5−x>0에서 x<5이므로 공통 범위는 2<x<5입니다.\n**Step 3.** 양 끝을 제외하면 정수는 3, 4이므로 2개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0161",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "합성 로그의 정의역과 정수 개수",
    "problem": "함수 $f(x)=\\log_{3}(x-1)+\\log_{3}(3-x)$의 정의역에 속하는 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "-6",
      "-1",
      "-8",
      "10",
      "1"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 로그를 각각 계산하려면 두 진수가 모두 양수여야 합니다.\n**Step 2.** x−1>0에서 x>1, 3−x>0에서 x<3이므로 공통 범위는 1<x<3입니다.\n**Step 3.** 양 끝을 제외하면 정수는 2이므로 1개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0162",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "수평선 교점과 거리제곱",
    "problem": "곡선 $y=\\log_{2}(x-1)$와 직선 $y=2$의 교점 $P$에 대하여 $OP^2$의 값을 구하시오. ($O$는 원점)",
    "answerType": "choice",
    "choices": [
      "28",
      "29",
      "32",
      "20",
      "44"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 곡선의 정의역은 x>1입니다. 교점의 y좌표 2를 이용해 이 범위에서 x를 찾습니다.\n**Step 2.** 교점의 높이가 2이므로 진수 x−1는 2²=4입니다.\n**Step 3.** 따라서 x=5이고 P=(5,2)입니다.\n**Step 4.** 원점에서 P까지 가로와 세로가 직각을 이루므로 피타고라스 정리에 따라 OP²=5²+2²=29입니다.",
    "difficulty": "lv3",
    "_qid": "R-0163",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "수평선 교점과 거리제곱",
    "problem": "곡선 $y=\\log_{3}(x-2)$와 직선 $y=2$의 교점 $P$에 대하여 $OP^2$의 값을 구하시오. ($O$는 원점)",
    "answerType": "choice",
    "choices": [
      "126",
      "112",
      "120",
      "125",
      "140"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 곡선의 정의역은 x>2입니다. 교점의 y좌표 2를 이용해 이 범위에서 x를 찾습니다.\n**Step 2.** 교점의 높이가 2이므로 진수 x−2는 3²=9입니다.\n**Step 3.** 따라서 x=11이고 P=(11,2)입니다.\n**Step 4.** 원점에서 P까지 가로와 세로가 직각을 이루므로 피타고라스 정리에 따라 OP²=11²+2²=125입니다.",
    "difficulty": "lv3",
    "_qid": "R-0164",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "다중 로그 관계와 미지수",
    "problem": "$\\log_{2}a=3$, $\\log_a c=2$를 만족하는 양수 $a,c$에 대하여 $\\log_{2}c$의 값은?",
    "answerType": "choice",
    "choices": [
      "6",
      "8",
      "29",
      "9",
      "21"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** logₐc에서 밑은 a>0이고 a≠1이어야 하며 진수는 c>0이어야 합니다. 첫 조건에서 결정되는 a가 이 범위에 있는지 함께 봅니다.\n**Step 2.** 첫 로그 조건을 지수식으로 바꾸면 a=2의 3제곱=8입니다.\n**Step 3.** 둘째 로그의 밑은 a이므로 c=a²입니다. 즉 c는 2의 6제곱입니다.\n**Step 4.** 따라서 밑 2의 로그를 취하면 그 지수인 6이 남습니다.",
    "difficulty": "lv3",
    "_qid": "R-0165",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "다중 로그 관계와 미지수",
    "problem": "$\\log_{3}a=2$, $\\log_a c=2$를 만족하는 양수 $a,c$에 대하여 $\\log_{3}c$의 값은?",
    "answerType": "choice",
    "choices": [
      "11",
      "16",
      "2",
      "23",
      "4"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 둘째 로그가 정의되려면 a>0, a≠1, c>0이어야 합니다. 첫 조건으로 a를 정한 뒤 이 밑을 사용합니다.\n**Step 2.** 첫 로그 조건을 지수식으로 바꾸면 a=3의 2제곱=9입니다.\n**Step 3.** 둘째 로그의 밑은 a이므로 c=a²입니다. 즉 c는 3의 4제곱입니다.\n**Step 4.** 따라서 밑 3의 로그를 취하면 그 지수인 4이 남습니다.",
    "difficulty": "lv3",
    "_qid": "R-0166",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "두 점과 중점의 좌표",
    "problem": "곡선 $y=2^x$ 위의 점 $A(2,4)$, $B(4,16)$의 중점을 $M$이라 한다. $M$의 두 좌표 합의 2배는?",
    "answerType": "choice",
    "choices": [
      "26",
      "33",
      "28",
      "21",
      "41"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 중점의 각 좌표는 양 끝점의 해당 좌표를 평균하여 구합니다.\n**Step 2.** 따라서 가로 좌표는 (2+4)/2=3, 세로 좌표는 (4+16)/2=10입니다.\n**Step 3.** 두 좌표 합의 두 배는 2×(3+10)=26입니다.",
    "difficulty": "lv3",
    "_qid": "R-0167",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "두 점과 중점의 좌표",
    "problem": "곡선 $y=3^x$ 위의 점 $A(2,9)$, $B(4,81)$의 중점을 $M$이라 한다. $M$의 두 좌표 합의 2배는?",
    "answerType": "choice",
    "choices": [
      "96",
      "111",
      "93",
      "103",
      "101"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 중점의 각 좌표는 양 끝점의 해당 좌표를 평균하여 구합니다.\n**Step 2.** 따라서 가로 좌표는 (2+4)/2=3, 세로 좌표는 (9+81)/2=45입니다.\n**Step 3.** 두 좌표 합의 두 배는 2×(3+45)=96입니다.",
    "difficulty": "lv3",
    "_qid": "R-0168",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 이중 부등식의 정수해",
    "problem": "정수 $x$가 $1<\\log_{2}(x-1)<3$을 만족할 때, 가능한 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "4",
      "5",
      "7",
      "2",
      "20"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 로그값 사이의 대소관계는 진수 사이에서도 유지됩니다.\n**Step 2.** 따라서 2<x−1<8이고, 3<x<9입니다. 이 구간에서 진수는 양수입니다.\n**Step 3.** 끝점이 모두 빠지므로 정수는 4부터 8까지 5개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0169",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 이중 부등식의 정수해",
    "problem": "정수 $x$가 $1<\\log_{3}(x-2)<3$을 만족할 때, 가능한 정수 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "25",
      "42",
      "20",
      "46",
      "23"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3가 1보다 크므로 로그값 사이의 대소관계는 진수 사이에서도 유지됩니다.\n**Step 2.** 따라서 3<x−2<27이고, 5<x<29입니다. 이 구간에서 진수는 양수입니다.\n**Step 3.** 끝점이 모두 빠지므로 정수는 6부터 28까지 23개입니다.",
    "difficulty": "lv3",
    "_qid": "R-0170",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그 이차방정식의 두 해의 곱",
    "problem": "방정식 $(\\log_{2}x)^2-5\\log_{2}x+6=0$의 서로 다른 두 양의 실근의 곱은?",
    "answerType": "choice",
    "choices": [
      "32",
      "34",
      "39",
      "31",
      "51"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** x>0에서 로그값을 t로 놓으면 식은 (t−2)(t−3)=0으로 인수분해됩니다.\n**Step 2.** t=log₂x입니다. 2+3=5이고 2×3=6이므로 t²−5t+6을 두 일차식의 곱으로 쓸 수 있습니다.\n**Step 3.** 따라서 로그값은 2 또는 3입니다. 원래 미지수 x로 돌아가면 2의 2제곱과 3제곱, 즉 4와 8입니다.\n**Step 4.** 두 수 모두 양수이므로 근의 곱은 4×8=32입니다.",
    "difficulty": "lv3",
    "_qid": "R-0171",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그 이차방정식의 두 해의 곱",
    "problem": "방정식 $(\\log_{3}x)^2-6\\log_{3}x+8=0$의 서로 다른 두 양의 실근의 곱은?",
    "answerType": "choice",
    "choices": [
      "726",
      "716",
      "729",
      "730",
      "752"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** x>0에서 로그값을 t로 놓으면 식은 (t−2)(t−4)=0으로 인수분해됩니다.\n**Step 2.** t=log₃x입니다. 2+4=6이고 2×4=8이므로 t²−6t+8을 두 일차식의 곱으로 쓸 수 있습니다.\n**Step 3.** 따라서 로그값은 2 또는 4입니다. 원래 미지수 x로 돌아가면 3의 2제곱과 4제곱, 즉 9와 81입니다.\n**Step 4.** 두 수 모두 양수이므로 근의 곱은 9×81=729입니다.",
    "difficulty": "lv3",
    "_qid": "R-0172",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "평행이동과 지정 수평선 교점",
    "problem": "$y=\\log_{2}(x-3)+1$의 그래프와 $y=2$의 교점을 $P$라 한다. $P$의 $x$좌표와 점근선 $x=3$ 사이 거리의 제곱은?",
    "answerType": "choice",
    "choices": [
      "4",
      "-3",
      "1",
      "13",
      "7"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 곡선은 x>3에서 정의됩니다. 수직점근선은 정의역 경계인 x=3입니다.\n**Step 2.** 교점의 높이 2에서 바깥에 더한 1을 빼면 로그값은 1입니다.\n**Step 3.** 따라서 진수 x−3=2이고 x=5입니다. 점근선은 수직선 x=3입니다.\n**Step 4.** 교점에서 이 선까지의 거리는 가로 좌표 차 5−3=2입니다. 그 제곱은 4입니다.",
    "difficulty": "lv3",
    "_qid": "R-0173",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "평행이동과 지정 수평선 교점",
    "problem": "$y=\\log_{3}(x-2)+1$의 그래프와 $y=2$의 교점을 $P$라 한다. $P$의 $x$좌표와 점근선 $x=2$ 사이 거리의 제곱은?",
    "answerType": "choice",
    "choices": [
      "10",
      "9",
      "12",
      "21",
      "28"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 곡선은 x>2에서 정의됩니다. 수직점근선은 정의역 경계인 x=2입니다.\n**Step 2.** 교점의 높이 2에서 바깥에 더한 1을 빼면 로그값은 1입니다.\n**Step 3.** 따라서 진수 x−2=3이고 x=5입니다. 점근선은 수직선 x=2입니다.\n**Step 4.** 교점에서 이 선까지의 거리는 가로 좌표 차 5−2=3입니다. 그 제곱은 9입니다.",
    "difficulty": "lv3",
    "_qid": "R-0174",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "좌표축에 평행한 사각형 넓이",
    "problem": "곡선 $y=\\log_{2}(x-2)$ 위의 점 $A,B$의 $y$좌표가 각각 1, 3이다. $A,B$를 마주 보는 꼭짓점으로 하는 축에 평행한 직사각형의 넓이는?",
    "answerType": "choice",
    "choices": [
      "5",
      "12",
      "21",
      "10",
      "9"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점은 모두 로그곡선의 정의역 x>2에 있습니다. 높이를 먼저 알고 있으므로 지수식으로 x좌표를 구합니다.\n**Step 2.** 높이 1과 3에 대응하는 진수는 2¹=2와 2³=8입니다.\n**Step 3.** 진수가 x−2이므로 두 점은 (4,1), (10,3)입니다. 가로 길이는 10−4=6, 세로 길이는 3−1=2입니다.\n**Step 4.** 축에 평행한 직사각형의 넓이는 6×2=12입니다.",
    "difficulty": "lv3",
    "_qid": "R-0175",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대칭과 행렬식 넓이",
    "problem": "$f(x)=2^{x-1}$ 위의 점 $A(4,8)$를 직선 $y=x$에 대칭시킨 점을 $B$라 한다. 원점 $O$에 대해 삼각형 $OAB$의 넓이의 2배는?",
    "answerType": "choice",
    "choices": [
      "39",
      "41",
      "48",
      "46",
      "55"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y=x 대칭은 두 좌표를 맞바꾸므로 A=(4,8)에 대해 B=(8,4)입니다.\n**Step 2.** 원점이 한 꼭짓점일 때 삼각형 넓이의 두 배는 두 점의 좌표를 교차해 곱한 값의 차의 절댓값입니다.\n**Step 3.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 4.** 따라서 구하는 값은 |4×4−8×8|=48입니다.",
    "difficulty": "lv4",
    "_qid": "R-0176",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대칭과 행렬식 넓이",
    "problem": "$f(x)=3^{x-2}$ 위의 점 $A(4,9)$를 직선 $y=x$에 대칭시킨 점을 $B$라 한다. 원점 $O$에 대해 삼각형 $OAB$의 넓이의 2배는?",
    "answerType": "choice",
    "choices": [
      "60",
      "63",
      "58",
      "65",
      "84"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** y=x 대칭은 두 좌표를 맞바꾸므로 A=(4,9)에 대해 B=(9,4)입니다.\n**Step 2.** 원점이 한 꼭짓점일 때 삼각형 넓이의 두 배는 두 점의 좌표를 교차해 곱한 값의 차의 절댓값입니다.\n**Step 3.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 4.** 따라서 구하는 값은 |4×4−9×9|=65입니다.",
    "difficulty": "lv4",
    "_qid": "R-0177",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대응점 사이 거리 제곱",
    "problem": "$A=(2,4)$는 $y=2^x$ 위의 점이고 $B$는 직선 $y=x$에 대한 대칭점이다. 선분 $AB$ 길이의 제곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "13",
      "8",
      "12",
      "11",
      "-5"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 대칭점 B는 A의 두 좌표를 바꾼 (4,2)입니다.\n**Step 2.** 가로 차와 세로 차의 절댓값은 모두 2입니다.\n**Step 3.** 피타고라스 정리에 따라 AB²=2²+2²=8입니다.",
    "difficulty": "lv4",
    "_qid": "R-0178",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "inverse_func",
    "type": "역함수 대응점 사이 거리 제곱",
    "problem": "$A=(1,3)$는 $y=3^x$ 위의 점이고 $B$는 직선 $y=x$에 대한 대칭점이다. 선분 $AB$ 길이의 제곱을 구하시오.",
    "answerType": "choice",
    "choices": [
      "8",
      "15",
      "6",
      "20",
      "3"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 대칭점 B는 A의 두 좌표를 바꾼 (3,1)입니다.\n**Step 2.** 가로 차와 세로 차의 절댓값은 모두 2입니다.\n**Step 3.** 피타고라스 정리에 따라 AB²=2²+2²=8입니다.",
    "difficulty": "lv4",
    "_qid": "R-0179",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "수평 이동한 지수함수와 사다리꼴",
    "problem": "$y=2^{x-1}$ 위의 두 점 $A,B$의 함수값은 각각 $4,16$이다. $A,B$에서 $x$축에 내린 수선의 발을 $H,K$라 한다. 사다리꼴 $ABKH$의 넓이는?",
    "answerType": "choice",
    "choices": [
      "39",
      "29",
      "15",
      "20",
      "25"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 높이 4, 16는 밑 2의 2제곱과 4제곱입니다. 따라서 x−1=2 또는 4이고 두 x좌표는 3, 5입니다.\n**Step 2.** 두 수선은 서로 평행하며 그 길이는 4, 16입니다. 두 수선 사이의 수평거리 2가 사다리꼴의 높이입니다.\n**Step 3.** 따라서 넓이는 (4+16)×2/2=20입니다.",
    "difficulty": "lv4",
    "_qid": "R-0180",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "수평 이동한 지수함수와 사다리꼴",
    "problem": "$y=3^{x-2}$ 위의 두 점 $A,B$의 함수값은 각각 $3,27$이다. $A,B$에서 $x$축에 내린 수선의 발을 $H,K$라 한다. 사다리꼴 $ABKH$의 넓이는?",
    "answerType": "choice",
    "choices": [
      "31",
      "49",
      "33",
      "29",
      "30"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 높이 3, 27는 밑 3의 1제곱과 3제곱입니다. 따라서 x−2=1 또는 3이고 두 x좌표는 3, 5입니다.\n**Step 2.** 두 수선은 서로 평행하며 그 길이는 3, 27입니다. 두 수선 사이의 수평거리 2가 사다리꼴의 높이입니다.\n**Step 3.** 따라서 넓이는 (3+27)×2/2=30입니다.",
    "difficulty": "lv4",
    "_qid": "R-0181",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "두 함수와 동일 수평선의 교점",
    "problem": "$y=2^{x-2}$, $y=\\log_{2}(x-2)$와 직선 $y=2$의 교점을 차례로 $A,B$라 한다. 두 점 $A,B$의 거리에서 1을 뺀 값은?",
    "answerType": "choice",
    "choices": [
      "25",
      "2",
      "14",
      "6",
      "-5"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그곡선 위의 B는 x>2에 있어야 합니다. 지수곡선 위의 A와 B의 x좌표를 각각 구합니다.\n**Step 2.** 두 점은 모두 높이 2에 있습니다. 지수곡선에서는 2^{x−2}=2이므로 x=3입니다.\n**Step 3.** 로그곡선에서는 진수 x−2=2의 2제곱=4이므로 x=6입니다.\n**Step 4.** 높이가 같아 거리는 x좌표의 차 3입니다. 여기서 1을 빼면 2입니다.",
    "difficulty": "lv4",
    "_qid": "R-0182",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "두 함수와 동일 수평선의 교점",
    "problem": "$y=3^{x-1}$, $y=\\log_{3}(x-1)$와 직선 $y=3$의 교점을 차례로 $A,B$라 한다. 두 점 $A,B$의 거리에서 1을 뺀 값은?",
    "answerType": "choice",
    "choices": [
      "20",
      "26",
      "12",
      "16",
      "25"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그곡선 위의 B는 x>1에 있어야 합니다. 두 점은 높이가 같으므로 각 x좌표를 구하면 거리를 알 수 있습니다.\n**Step 2.** 두 점은 모두 높이 3에 있습니다. 지수곡선에서는 3^{x−1}=3이므로 x=2입니다.\n**Step 3.** 로그곡선에서는 진수 x−1=3의 3제곱=27이므로 x=28입니다.\n**Step 4.** 높이가 같아 거리는 x좌표의 차 26입니다. 여기서 1을 빼면 25입니다.",
    "difficulty": "lv4",
    "_qid": "R-0183",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "두 점으로 함수 평행이동 결정 후 도형 넓이",
    "problem": "밑이 $2$인 함수 $f(x)=\\log_{2}(x-a)+c$의 그래프가 $A(3,3)$, $B(5,4)$를 지난다. 원점 $O$에 대하여 $\\triangle OAB$의 넓이의 두 배와 $a+c$의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "3",
      "-7",
      "8",
      "6",
      "9"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점에서 진수가 모두 양수여야 합니다. 3−a>0과 5−a>0을 함께 만족시키는 범위는 a<3입니다.\n**Step 2.** 두 점을 대입하면 log₂(3−a)+c=3과 log₂(5−a)+c=4입니다. 둘째 식에서 첫째 식을 빼면 로그값의 차가 1입니다. 로그의 차는 두 진수의 비에 대한 로그이므로 그 비는 2¹입니다.\n**Step 3.** 5−a=2(3−a)를 풀면 a=1입니다. 두 진수가 양수이고 첫 점에서는 log₂2=1이므로 c=3−1=2입니다.\n**Step 4.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 5.** 삼각형 넓이의 두 배는 |3×4−5×3|=3입니다. 여기에 a+c를 더하면 6입니다.",
    "difficulty": "lv4",
    "_qid": "R-0184",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "두 점으로 함수 평행이동 결정 후 도형 넓이",
    "problem": "밑이 $3$인 함수 $f(x)=\\log_{3}(x-a)+c$의 그래프가 $A(5,2)$, $B(11,3)$를 지난다. 원점 $O$에 대하여 $\\triangle OAB$의 넓이의 두 배와 $a+c$의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "5",
      "10",
      "9",
      "12",
      "-3"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 두 점에서 5−a>0과 11−a>0이어야 하므로 a<5입니다. 이 범위에서 두 진수의 비를 구할 수 있습니다.\n**Step 2.** 두 점을 대입하면 log₃(5−a)+c=2와 log₃(11−a)+c=3입니다. 두 식을 빼서 얻는 로그값의 차는 1입니다. 로그의 차를 몫의 로그로 바꾸면 진수의 비가 3¹임을 알 수 있습니다.\n**Step 3.** 11−a=3(5−a)를 풀면 a=2입니다. 두 진수가 양수이고 첫 점에서는 log₃3=1이므로 c=2−1=1입니다.\n**Step 4.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 5.** 삼각형 넓이의 두 배는 |5×3−11×2|=7입니다. 여기에 a+c를 더하면 10입니다.",
    "difficulty": "lv4",
    "_qid": "R-0185",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "이차식으로 치환한 두 실근의 합",
    "problem": "방정식 $2^{2x}-12\\cdot2^x+32=0$의 모든 실근의 합은?",
    "answerType": "choice",
    "choices": [
      "2",
      "12",
      "17",
      "8",
      "5"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=2ˣ라 두면 첫 항은 t²입니다. 이차식을 인수분해하면 (t−4)(t−8)=0입니다.\n**Step 2.** 두 후보 4, 8는 모두 양수이므로 2ˣ의 값이 될 수 있습니다.\n**Step 3.** 각각을 밑 2의 거듭제곱으로 읽으면 x=2, 3입니다. 두 근의 합은 5입니다.",
    "difficulty": "lv4",
    "_qid": "R-0186",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "이차식으로 치환한 두 실근의 합",
    "problem": "방정식 $3^{2x}-12\\cdot3^x+27=0$의 모든 실근의 합은?",
    "answerType": "choice",
    "choices": [
      "5",
      "0",
      "8",
      "22",
      "3"
    ],
    "answer": 4,
    "explanation": "**[단계별 풀이]**\n**Step 1.** t=3ˣ라 두면 첫 항은 t²입니다. 이차식을 인수분해하면 (t−3)(t−9)=0입니다.\n**Step 2.** 두 후보 3, 9는 모두 양수이므로 3ˣ의 값이 될 수 있습니다.\n**Step 3.** 각각을 밑 3의 거듭제곱으로 읽으면 x=1, 2입니다. 두 근의 합은 3입니다.",
    "difficulty": "lv4",
    "_qid": "R-0187",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "두 로그부등식의 정수해 합",
    "problem": "정수 $x$가 $\\log_{2}(x-2)\\ge1$ 및 $\\log_{2}(10-x)\\ge1$을 동시에 만족한다. 가능한 모든 $x$값의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "30",
      "42",
      "33",
      "28",
      "35"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 로그값이 1 이상이려면 진수가 2 이상이어야 합니다.\n**Step 2.** 따라서 x−2≥2, 10−x≥2이고, 두 조건의 공통 범위는 4≤x≤8입니다.\n**Step 3.** 정수는 4, 5, 6, 7, 8입니다. 모두 더하면 30입니다.",
    "difficulty": "lv4",
    "_qid": "R-0188",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "두 로그부등식의 정수해 합",
    "problem": "정수 $x$가 $\\log_{3}(x-1)\\ge1$ 및 $\\log_{3}(11-x)\\ge1$을 동시에 만족한다. 가능한 모든 $x$값의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "27",
      "17",
      "28",
      "30",
      "25"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3가 1보다 크므로 로그값이 1 이상이려면 진수가 3 이상이어야 합니다.\n**Step 2.** 따라서 x−1≥3, 11−x≥3이고, 두 조건의 공통 범위는 4≤x≤8입니다.\n**Step 3.** 정수는 4, 5, 6, 7, 8입니다. 모두 더하면 30입니다.",
    "difficulty": "lv4",
    "_qid": "R-0189",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 방정식의 정의역과 근의 합",
    "problem": "$\\log_{2}\\!\\bigl((x-2)(8-x)\\bigr)=\\log_{2}5$의 서로 다른 실근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "10",
      "15",
      "33",
      "12",
      "5"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 하나의 로그가 곱 전체에 걸려 있으므로 정의역은 (x−2)(8−x)>0입니다. 두 인수가 모두 양수일 때 2<x<8이고, 둘 다 음수가 되려면 x<2와 x>8가 동시에 필요해 불가능합니다.\n**Step 2.** 같은 밑의 로그값이 같으므로 진수 (x−2)(8−x)가 5여야 합니다. 이 조건 자체가 진수의 양수 조건도 보장합니다.\n**Step 3.** 전개하면 x²−10x+21=0이고, 인수분해하면 (x−3)(x−7)=0입니다.\n**Step 4.** 두 근 3, 7의 합은 10입니다.",
    "difficulty": "lv4",
    "_qid": "R-0190",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_func",
    "type": "로그 방정식의 정의역과 근의 합",
    "problem": "$\\log_{3}\\!\\bigl((x-1)(7-x)\\bigr)=\\log_{3}5$의 서로 다른 실근의 합을 구하시오.",
    "answerType": "choice",
    "choices": [
      "10",
      "15",
      "5",
      "8",
      "17"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 하나의 로그가 곱 전체에 걸려 있으므로 정의역은 (x−1)(7−x)>0입니다. 두 인수가 모두 양수일 때 1<x<7이고, 둘 다 음수가 되려면 x<1와 x>7가 동시에 필요해 불가능합니다.\n**Step 2.** 같은 밑의 로그값이 같으므로 진수 (x−1)(7−x)가 5여야 합니다. 이 조건 자체가 진수의 양수 조건도 보장합니다.\n**Step 3.** 전개하면 x²−8x+12=0이고, 인수분해하면 (x−2)(x−6)=0입니다.\n**Step 4.** 두 근 2, 6의 합은 8입니다.",
    "difficulty": "lv4",
    "_qid": "R-0191",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 정의역과 정수 합동조건의 동시 충족",
    "problem": "정수 $x$가 $\\log_{2}(x-1)\\ge1$, $\\log_{2}(19-x)\\ge1$, $x\\equiv1\\pmod{4}$를 동시에 만족한다. 가능한 모든 $x^2$의 합은?",
    "answerType": "choice",
    "choices": [
      "561",
      "551",
      "564",
      "579",
      "583"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 2가 1보다 크므로 두 로그 조건은 x−1≥2, 19−x≥2입니다. 따라서 3≤x≤17입니다.\n**Step 2.** 합동 조건은 4로 나눈 나머지가 1이라는 뜻입니다. 범위 안에서 이에 맞는 정수는 5, 9, 13, 17입니다.\n**Step 3.** 각 수를 먼저 제곱한 뒤 더하면 5²+9²+13²+17²=564입니다.",
    "difficulty": "lv4",
    "_qid": "R-0192",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그 정의역과 정수 합동조건의 동시 충족",
    "problem": "정수 $x$가 $\\log_{3}(x-2)\\ge1$, $\\log_{3}(25-x)\\ge1$, $x\\equiv2\\pmod{5}$를 동시에 만족한다. 가능한 모든 $x^2$의 합은?",
    "answerType": "choice",
    "choices": [
      "970",
      "966",
      "967",
      "963",
      "953"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 밑 3가 1보다 크므로 두 로그 조건은 x−2≥3, 25−x≥3입니다. 따라서 5≤x≤22입니다.\n**Step 2.** 합동 조건은 5로 나눈 나머지가 2라는 뜻입니다. 범위 안에서 이에 맞는 정수는 7, 12, 17, 22입니다.\n**Step 3.** 각 수를 먼저 제곱한 뒤 더하면 7²+12²+17²+22²=966입니다.",
    "difficulty": "lv4",
    "_qid": "R-0193",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그함수 위 점과 수직선 대칭 삼각형",
    "problem": "$y=\\log_{2}(x-3)$ 위에서 $y=2$인 점을 $A$라 하고, 직선 $x=3$에 대하여 $A$의 대칭점을 $B$라 한다. 원점 $O$와 $A,B$가 이루는 삼각형의 넓이는?",
    "answerType": "choice",
    "choices": [
      "5",
      "8",
      "10",
      "3",
      "27"
    ],
    "answer": 1,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그곡선 위의 A는 x>3에 있습니다. B는 A의 대칭점이므로 B까지 이 정의역에 있을 필요는 없습니다.\n**Step 2.** 높이가 2이므로 진수 x−3=2²=4입니다. 따라서 A=(7,2)입니다.\n**Step 3.** A는 대칭축 x=3의 오른쪽으로 4만큼 떨어져 있습니다. 대칭점은 왼쪽으로 같은 거리여서 B=(-1,2)입니다.\n**Step 4.** 수평 밑변 AB=8이고 원점에서 높이는 2입니다. 넓이는 8×2/2=8입니다.",
    "difficulty": "lv4",
    "_qid": "R-0194",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_log",
    "type": "로그함수 위 점과 수직선 대칭 삼각형",
    "problem": "$y=\\log_{3}(x-2)$ 위에서 $y=2$인 점을 $A$라 하고, 직선 $x=2$에 대하여 $A$의 대칭점을 $B$라 한다. 원점 $O$와 $A,B$가 이루는 삼각형의 넓이는?",
    "answerType": "choice",
    "choices": [
      "18",
      "15",
      "33",
      "37",
      "25"
    ],
    "answer": 0,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 로그곡선의 정의역 x>2는 A에 적용됩니다. B는 곡선 위의 점이라는 조건 없이 대칭으로 정합니다.\n**Step 2.** 높이가 2이므로 진수 x−2=3²=9입니다. 따라서 A=(11,2)입니다.\n**Step 3.** A는 대칭축 x=2의 오른쪽으로 9만큼 떨어져 있습니다. 대칭점은 왼쪽으로 같은 거리여서 B=(-7,2)입니다.\n**Step 4.** 수평 밑변 AB=18이고 원점에서 높이는 2입니다. 넓이는 18×2/2=18입니다.",
    "difficulty": "lv4",
    "_qid": "R-0195",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "평행이동 지수함수 위 삼각형 넓이",
    "problem": "$y=2^{x-2}$의 그래프 위에서 $x$좌표가 $2,4$인 두 점을 $A,B$라 한다. 원점 $O$와 $A,B$가 만드는 삼각형의 넓이의 두 배를 구하시오.",
    "answerType": "choice",
    "choices": [
      "1",
      "23",
      "19",
      "4",
      "2"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** x=2에서 지수는 0이므로 A=(2,1)입니다.\n**Step 2.** x=4에서는 지수가 2이므로 B=(4,4)입니다.\n**Step 3.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 4.** 원점과 두 점이 만드는 삼각형 넓이의 두 배는 교차곱 차의 절댓값 |2×4−4×1|=4입니다.",
    "difficulty": "lv4",
    "_qid": "R-0196",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "평행이동 지수함수 위 삼각형 넓이",
    "problem": "$y=3^{x-1}$의 그래프 위에서 $x$좌표가 $1,3$인 두 점을 $A,B$라 한다. 원점 $O$와 $A,B$가 만드는 삼각형의 넓이의 두 배를 구하시오.",
    "answerType": "choice",
    "choices": [
      "7",
      "13",
      "6",
      "18",
      "29"
    ],
    "answer": 2,
    "explanation": "**[단계별 풀이]**\n**Step 1.** x=1에서 지수는 0이므로 A=(1,1)입니다.\n**Step 2.** x=3에서는 지수가 2이므로 B=(3,9)입니다.\n**Step 3.** 원점 O와 두 점 U(p,q), V(r,s)가 만드는 삼각형에는 좌표 넓이 공식 2×넓이=|ps−qr|를 씁니다. 두 좌표를 대각선 방향으로 각각 곱한 뒤 차를 구합니다. 절댓값은 점을 적는 순서가 바뀌어도 넓이가 같도록 합니다.\n**Step 4.** 원점과 두 점이 만드는 삼각형 넓이의 두 배는 교차곱 차의 절댓값 |1×9−3×1|=6입니다.",
    "difficulty": "lv4",
    "_qid": "R-0197",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식과 나머지 조건",
    "problem": "정수 $x$가 $1<\\log_{2}(x-2)<4$를 만족하고 $x-2$가 3의 배수일 때, 가능한 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "12",
      "10",
      "4",
      "5",
      "2"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수를 t=x−2로 놓습니다. 밑 2가 1보다 크므로 부등식은 2<t<16입니다.\n**Step 2.** 이 범위에서 3의 배수는 3부터 15까지입니다. 양 끝의 로그 부등호가 엄격하므로 경계값 자체는 제외합니다.\n**Step 3.** 각 t에 x=t+2가 하나씩 대응합니다. 따라서 개수는 (15−3)/3+1=5개입니다.",
    "difficulty": "lv4",
    "_qid": "R-0198",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "log_basic",
    "type": "로그부등식과 나머지 조건",
    "problem": "정수 $x$가 $1<\\log_{3}(x-1)<4$를 만족하고 $x-1$가 3의 배수일 때, 가능한 $x$의 개수는?",
    "answerType": "choice",
    "choices": [
      "12",
      "40",
      "16",
      "25",
      "20"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 진수를 t=x−1로 놓습니다. 밑 3가 1보다 크므로 부등식은 3<t<81입니다.\n**Step 2.** 이 범위에서 3의 배수는 6부터 78까지입니다. 양 끝의 로그 부등호가 엄격하므로 경계값 자체는 제외합니다.\n**Step 3.** 각 t에 x=t+1가 하나씩 대응합니다. 따라서 개수는 (78−6)/3+1=25개입니다.",
    "difficulty": "lv4",
    "_qid": "R-0199",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "exp_func",
    "type": "두 점에서 평행이동 매개변수 결정과 함수값",
    "problem": "함수 $f(x)=2^{x-a}+c$의 그래프가 $(2,5)$, $(4,11)$를 지나고 $a,c$는 정수이다. $f(5)+ac$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "20",
      "21",
      "9",
      "22",
      "31"
    ],
    "answer": 3,
    "explanation": "**[단계별 풀이]**\n**Step 1.** 첫 점의 지수항을 t=2^{2−a}라 두면 t+c=5입니다. x가 2에서 4로 늘면 지수가 2 커지므로 둘째 점에서는 4t+c=11입니다.\n**Step 2.** 두 식을 빼면 3t=6에서 t=2, c=3입니다. 2^{2−a}=2¹이므로 2−a=1, 즉 a=1입니다.\n**Step 3.** 따라서 f(5)=2⁴+3=19이고 ac=1×3=3이므로 구하는 합은 22입니다.",
    "difficulty": "lv4",
    "_qid": "R-0200",
    "_reviewed": true,
    "_source": "original"
  }
];

const QUESTION_BANK = [
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 2}(3x+1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항함수의 극한은 직접 대입법으로 구한다. 다항함수 $f(x)$는 모든 실수에서 연속이므로, $\\lim_{x \\to a}f(x) = f(a)$가 성립한다. 즉, $x$에 $a$를 그대로 대입하면 극한값을 얻는다.\n\n**Step 1.** $f(x) = 3x + 1$은 다항함수이므로 직접 대입한다.\n$\\lim_{x \\to 2}(3x+1) = 3(2) + 1$\n\n**Step 2.** 계산한다.\n$= 6 + 1 = 7$\n\n**∴ 답: ③ $7$**\n\n① $5$: $3(1)+2=5$처럼 잘못 대입한 경우이다.\n② $6$: $3(2)=6$으로 상수항 $+1$을 빠뜨린 경우이다.\n④ $8$: $4(2)=8$로 계수를 잘못 적용한 경우이다.\n⑤ $9$: $3(2)+3=9$로 상수항을 잘못 기억한 경우이다.\n\n**💡 포인트:** 다항함수의 극한은 직접 대입이 가장 빠르고 정확한 방법이다.",
    "difficulty": "lv1",
    "_qid": "R-0001",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 1}(x^2+2x-1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 4"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항함수는 모든 실수에서 연속이므로, 극한값은 해당 점에서의 함수값과 같다. $\\lim_{x \\to a}f(x) = f(a)$를 이용하여 $x$에 값을 직접 대입한다.\n\n**Step 1.** $f(x) = x^2 + 2x - 1$에 $x = 1$을 대입한다.\n$\\lim_{x \\to 1}(x^2+2x-1) = (1)^2 + 2(1) - 1$\n\n**Step 2.** 계산한다.\n$= 1 + 2 - 1 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** 다항함수의 극한 계산은 직접 대입법을 사용하며, 각 항을 정확히 계산하는 것이 중요하다.",
    "difficulty": "lv1",
    "_qid": "R-0002",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 3}\\dfrac{x^2-9}{x-3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$0$",
      "$-6$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{0}{0}$ 부정형이 나오면 인수분해를 통해 공통인수를 약분한다. $x^2 - 9 = (x-3)(x+3)$처럼 합차공식을 활용하면, 분모와 공통인수를 소거할 수 있다.\n\n**Step 1.** $x = 3$을 대입하면 $\\frac{0}{0}$ 부정형이므로 분자를 인수분해한다.\n$x^2 - 9 = (x-3)(x+3)$\n\n**Step 2.** 공통인수 $(x-3)$을 약분한다.\n$\\dfrac{(x-3)(x+3)}{x-3} = x + 3$\n\n**Step 3.** $x \\to 3$을 대입한다.\n$x + 3 \\to 3 + 3 = 6$\n\n**∴ 답: ② $6$**\n\n① $3$: 약분 후 $x+3$에서 $+3$을 빠뜨리고 $x=3$만 답한 경우이다.\n③ $9$: $x^2-9$에서 $x=3$ 대입 시 $9-9=0$이 아니라 $x^2=9$로 혼동한 경우이다.\n④ $0$: 부정형을 해결하지 않고 분자에 직접 대입한 경우이다.\n⑤ $-6$: 부호를 잘못 처리한 경우이다.\n\n**💡 포인트:** $\\frac{0}{0}$ 부정형에서는 반드시 인수분해 후 약분하여 극한을 구한다.",
    "difficulty": "lv1",
    "_qid": "R-0003",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{|x|}{x}$에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$-1$",
      "$0$",
      "극한값이 존재하지 않는다",
      "$\\infty$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 절댓값 함수의 극한에서는 좌극한과 우극한을 각각 구해야 한다. $|x| = x$ ($x > 0$), $|x| = -x$ ($x < 0$)이므로, $x \\to 0$ 양쪽에서 함수의 행동이 다릅니다. 극한이 존재하려면 좌극한 = 우극한이어야 한다.\n\n**Step 1.** 우극한을 구한다. $x > 0$일 때 $|x| = x$이므로\n$\\lim_{x \\to 0^+}\\dfrac{|x|}{x} = \\lim_{x \\to 0^+}\\dfrac{x}{x} = 1$\n\n**Step 2.** 좌극한을 구한다. $x < 0$일 때 $|x| = -x$이므로\n$\\lim_{x \\to 0^-}\\dfrac{|x|}{x} = \\lim_{x \\to 0^-}\\dfrac{-x}{x} = -1$\n\n**Step 3.** 좌극한 $= -1 \\neq 1 =$ 우극한이므로 극한값이 존재하지 않는다.\n\n**∴ 답: ④ 극한값이 존재하지 않는다**\n\n① $1$: 우극한만 고려한 경우이다.\n② $-1$: 좌극한만 고려한 경우이다.\n③ $0$: 좌극한과 우극한의 평균을 취한 오류이다.\n⑤ $\\infty$: 분모가 0에 가까워진다고 발산한다고 오해한 경우이다.\n\n**💡 포인트:** 절댓값이 포함된 극한은 반드시 좌극한과 우극한을 따로 조사해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0004",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 1^+}\\dfrac{1}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$-\\infty$",
      "$\\infty$",
      "존재하지 않는다"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 한쪽 극한(편측극한)에서 분모가 0에 가까워질 때, 분모의 부호에 따라 $+\\infty$ 또는 $-\\infty$로 발산한다. $x \\to 1^+$는 $x$가 1보다 큰 쪽에서 1에 접근한다는 의미이다.\n\n**Step 1.** $x \\to 1^+$이면 $x > 1$이므로 $x - 1 > 0$이다.\n\n**Step 2.** $x - 1 \\to 0^+$ (양수이면서 0에 접근)이므로\n$\\dfrac{1}{x-1} \\to +\\infty$\n\n**∴ 답: ④ $\\infty$**\n\n① $0$: 분자가 유한하므로 0이 된다고 오해한 경우이다.\n② $1$: 대입을 시도하다가 잘못된 값을 얻은 경우이다.\n③ $-\\infty$: $x-1$의 부호를 음수로 잘못 판단한 경우이다.\n⑤ 존재하지 않는다: 편측극한에서는 $\\pm\\infty$도 판단할 수 있다.\n\n**💡 포인트:** 편측극한에서 분모 → 0일 때, 분모의 부호를 정확히 판단하는 것이 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0005",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$f(x)=x^2-4x+3$일 때, $\\lim_{x \\to 2}f(x)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -3",
      "③ -1",
      "④ 0",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항함수는 모든 실수에서 연속이므로, 극한값은 함수값과 동일한다. $f(x) = x^2 - 4x + 3$에 $x = 2$를 직접 대입하면 된다.\n\n**Step 1.** $f(x) = x^2 - 4x + 3$에 $x = 2$를 대입한다.\n$f(2) = (2)^2 - 4(2) + 3$\n\n**Step 2.** 계산한다.\n$= 4 - 8 + 3 = -1$\n\n**∴ 답: $-1$**\n\n**💡 포인트:** 다항함수의 극한은 직접 대입으로 구하며, 부호 계산에 주의한다.",
    "difficulty": "lv1",
    "_qid": "R-0006",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to -1}\\dfrac{x^2+3x+2}{x+1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{0}{0}$ 부정형에서는 분자를 인수분해하여 공통인수를 약분한다. $x^2+3x+2$는 두 수의 곱이 2이고 합이 3인 $(x+1)(x+2)$로 분해된다.\n\n**Step 1.** $x = -1$ 대입 시 $\\frac{0}{0}$ 부정형이므로 분자를 인수분해한다.\n$x^2 + 3x + 2 = (x+1)(x+2)$\n\n**Step 2.** 공통인수 $(x+1)$을 약분한다.\n$\\dfrac{(x+1)(x+2)}{x+1} = x + 2$\n\n**Step 3.** $x \\to -1$을 대입한다.\n$x + 2 \\to -1 + 2 = 1$\n\n**∴ 답: ③ $1$**\n\n① $-1$: $x=-1$만 대입하고 $+2$를 빠뜨린 경우이다.\n② $0$: 분자에 직접 대입하여 0을 답한 경우이다.\n④ $2$: $(x+2)$에 $x=0$을 대입한 경우이다.\n⑤ $3$: 인수분해를 잘못 한 경우이다.\n\n**💡 포인트:** $\\frac{0}{0}$ 부정형은 인수분해 → 약분 → 대입 순서로 해결한다.",
    "difficulty": "lv1",
    "_qid": "R-0007",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "함수 $f(x)=\\begin{cases} x+2 & (x<1) \\\\ 3x & (x \\geq 1) \\end{cases}$에서 $\\lim_{x \\to 1}f(x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "존재하지 않는다",
      "$4$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 구간별로 정의된 함수(조각 함수)의 극한은 좌극한과 우극한을 각각 구해야 한다. 두 값이 같으면 극한이 존재하고, 다르면 존재하지 않는다.\n\n**Step 1.** 좌극한을 구한다. $x < 1$일 때 $f(x) = x + 2$이므로\n$\\lim_{x \\to 1^-}f(x) = 1 + 2 = 3$\n\n**Step 2.** 우극한을 구한다. $x \\geq 1$일 때 $f(x) = 3x$이므로\n$\\lim_{x \\to 1^+}f(x) = 3(1) = 3$\n\n**Step 3.** 좌극한 $= 3 =$ 우극한이므로 극한이 존재한다.\n$\\lim_{x \\to 1}f(x) = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $f(x) = x+2$에서 $x$값만 답한 경우이다.\n② $2$: $f(x) = x+2$에서 상수항만 답한 경우이다.\n④ 존재하지 않는다: 좌극한과 우극한이 같은지 확인하지 않은 경우이다.\n⑤ $4$: $f(x) = x+2$에 $x=2$를 대입한 경우이다.\n\n**💡 포인트:** 조각 함수의 극한에서는 반드시 좌극한과 우극한을 각각 구하여 일치 여부를 확인한다.",
    "difficulty": "lv2",
    "_qid": "R-0008",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{2x^2+3x}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 3",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{0}{0}$ 부정형에서 분자와 분모에 공통인수 $x$가 있으면 약분하여 극한을 구한다. 분자에서 $x$를 인수로 묶어낸 후 약분한다.\n\n**Step 1.** 분자에서 $x$를 묶어냅니다.\n$\\dfrac{2x^2+3x}{x} = \\dfrac{x(2x+3)}{x} = 2x + 3$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$2(0) + 3 = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** 분자에서 공통인수를 묶어 약분하는 것이 $\\frac{0}{0}$ 부정형 해결의 기본이다.",
    "difficulty": "lv1",
    "_qid": "R-0009",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 2}\\dfrac{x^3-8}{x-2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세제곱의 차 공식 $a^3 - b^3 = (a-b)(a^2+ab+b^2)$을 이용한다. $x^3 - 8 = x^3 - 2^3$이므로 인수분해하여 공통인수를 약분할 수 있다.\n\n**Step 1.** 분자를 세제곱 차 공식으로 인수분해한다.\n$x^3 - 8 = (x-2)(x^2+2x+4)$\n\n**Step 2.** 공통인수 $(x-2)$를 약분한다.\n$\\dfrac{(x-2)(x^2+2x+4)}{x-2} = x^2 + 2x + 4$\n\n**Step 3.** $x \\to 2$를 대입한다.\n$4 + 4 + 4 = 12$\n\n**∴ 답: ③ $12$**\n\n① $4$: $x^2$만 계산하고 나머지 항을 빠뜨린 경우이다.\n② $8$: $x^3 = 8$로 분자 원래 값을 답한 경우이다.\n④ $16$: $x^2+2x+4$에서 $(2)^2+2(2)+4$를 $16$으로 잘못 계산한 경우이다.\n⑤ $24$: 인수분해 공식을 잘못 적용한 경우이다.\n\n**💡 포인트:** $a^3 - b^3 = (a-b)(a^2+ab+b^2)$ 공식은 세제곱 관련 극한 문제에서 필수이다.",
    "difficulty": "lv2",
    "_qid": "R-0010",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "함수 $f(x)=\\begin{cases} 2x+1 & (x<2) \\\\ x^2-1 & (x \\geq 2) \\end{cases}$에서 $\\lim_{x \\to 2^-}f(x)+\\lim_{x \\to 2^+}f(x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 조각 함수에서 좌극한과 우극한은 각 구간의 식을 사용하여 독립적으로 구한다. $x \\to 2^-$는 왼쪽($x < 2$) 구간의 식을, $x \\to 2^+$는 오른쪽($x \\geq 2$) 구간의 식을 사용한다.\n\n**Step 1.** 좌극한을 구한다. $x < 2$일 때 $f(x) = 2x+1$이므로\n$\\lim_{x \\to 2^-}f(x) = 2(2)+1 = 5$\n\n**Step 2.** 우극한을 구한다. $x \\geq 2$일 때 $f(x) = x^2-1$이므로\n$\\lim_{x \\to 2^+}f(x) = 4-1 = 3$\n\n**Step 3.** 두 극한값을 더한다.\n$5 + 3 = 8$\n\n**∴ 답: ③ $8$**\n\n① $6$: 좌극한 또는 우극한 중 하나를 잘못 계산한 경우이다.\n② $7$: 좌극한을 $4$로 잘못 구한 경우이다.\n④ $9$: 우극한을 $4$로 잘못 구한 경우이다.\n⑤ $10$: 좌극한과 우극한 모두 $5$로 계산한 경우이다.\n\n**💡 포인트:** 좌극한과 우극한은 각각 해당 구간의 함수식을 사용하여 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0011",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 4}\\dfrac{\\sqrt{x}-2}{x-4}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{8}$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식이 포함된 $\\frac{0}{0}$ 부정형에서는 분모를 인수분해한다. $x - 4 = (\\sqrt{x}-2)(\\sqrt{x}+2)$로 분해할 수 있으므로, 공통인수를 약분한다.\n\n**Step 1.** 분모를 인수분해한다.\n$x - 4 = (\\sqrt{x})^2 - 2^2 = (\\sqrt{x}-2)(\\sqrt{x}+2)$\n\n**Step 2.** 공통인수 $(\\sqrt{x}-2)$를 약분한다.\n$\\dfrac{\\sqrt{x}-2}{(\\sqrt{x}-2)(\\sqrt{x}+2)} = \\dfrac{1}{\\sqrt{x}+2}$\n\n**Step 3.** $x \\to 4$를 대입한다.\n$\\dfrac{1}{\\sqrt{4}+2} = \\dfrac{1}{2+2} = \\dfrac{1}{4}$\n\n**∴ 답: ② $\\dfrac{1}{4}$**\n\n① $\\dfrac{1}{2}$: $\\sqrt{x}+2$에서 $\\sqrt{4}=2$만 대입한 경우이다.\n③ $\\dfrac{1}{8}$: 분모를 $2(\\sqrt{x}+2)$로 잘못 계산한 경우이다.\n④ $1$: 약분 과정에서 오류가 있는 경우이다.\n⑤ $2$: 분모와 분자를 바꾸어 계산한 경우이다.\n\n**💡 포인트:** $\\sqrt{x}-a$ 형태가 보이면 $x-a^2 = (\\sqrt{x}-a)(\\sqrt{x}+a)$ 분해를 활용한다.",
    "difficulty": "lv2",
    "_qid": "R-0012",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^2-1}{x^2-3x+2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -12",
      "② -7",
      "③ -5",
      "④ -2",
      "⑤ 8"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자와 분모 모두 $\\frac{0}{0}$ 부정형이면, 각각 인수분해하여 공통인수를 약분한다. $x^2-1 = (x-1)(x+1)$, $x^2-3x+2 = (x-1)(x-2)$로 분해된다.\n\n**Step 1.** 분자와 분모를 각각 인수분해한다.\n$\\dfrac{(x-1)(x+1)}{(x-1)(x-2)}$\n\n**Step 2.** 공통인수 $(x-1)$을 약분한다.\n$= \\dfrac{x+1}{x-2}$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$\\dfrac{1+1}{1-2} = \\dfrac{2}{-1} = -2$\n\n**∴ 답: $-2$**\n\n**💡 포인트:** 분자·분모를 각각 인수분해한 후 공통인수를 약분하는 것이 기본 전략이다.",
    "difficulty": "lv2",
    "_qid": "R-0013",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(1+x)^2-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $(1+x)^2$을 전개한 후 분자를 정리하면 공통인수 $x$를 약분할 수 있다. 이 형태는 $f(x) = x^2$의 $x = 1$에서의 미분계수와도 관련된다.\n\n**Step 1.** 분자를 전개한다.\n$(1+x)^2 - 1 = 1 + 2x + x^2 - 1 = 2x + x^2 = x(2+x)$\n\n**Step 2.** 공통인수 $x$를 약분한다.\n$\\dfrac{x(2+x)}{x} = 2 + x$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$2 + 0 = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: 분자에 직접 대입하여 $0$을 답한 경우이다.\n② $1$: 전개 시 $2x$의 계수를 잘못 계산한 경우이다.\n④ $3$: $(1+x)^2 = 1+3x+x^2$으로 잘못 전개한 경우이다.\n⑤ $4$: $(1+x)^2$을 $(2x)^2$로 혼동한 경우이다.\n\n**💡 포인트:** $(1+x)^n - 1$ 형태의 극한에서는 이항전개 후 $x$로 약분한다.",
    "difficulty": "lv1",
    "_qid": "R-0014",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{h \\to 0}\\dfrac{(2+h)^2-4}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 이 식은 $f(x) = x^2$에서 $x = 2$일 때의 미분계수 $f'(2) = \\lim_{h \\to 0}\\frac{f(2+h)-f(2)}{h}$와 같은 형태이다. 전개 후 $h$로 약분한다.\n\n**Step 1.** 분자를 전개한다.\n$(2+h)^2 - 4 = 4 + 4h + h^2 - 4 = 4h + h^2 = h(4+h)$\n\n**Step 2.** $h$로 약분한다.\n$\\dfrac{h(4+h)}{h} = 4 + h$\n\n**Step 3.** $h \\to 0$을 대입한다.\n$4 + 0 = 4$\n\n**∴ 답: ③ $4$**\n\n① $2$: $(2+h)^2$을 $2+2h+h^2$으로 잘못 전개한 경우이다.\n② $3$: 전개 시 중간항 계수를 잘못 구한 경우이다.\n④ $5$: 전개 과정에서 추가 항이 생긴 경우이다.\n⑤ $6$: $(2+h)^2$을 $4+6h+h^2$으로 잘못 전개한 경우이다.\n\n**💡 포인트:** $(a+h)^2 - a^2 = 2ah + h^2$이므로 $h$로 나누면 $2a + h \\to 2a$이다.",
    "difficulty": "lv1",
    "_qid": "R-0015",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 2}\\dfrac{x^2-5x+6}{x^2-4}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{4}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$0$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자·분모 모두 $x=2$에서 0이 되므로 각각 인수분해한다. $x^2-5x+6 = (x-2)(x-3)$, $x^2-4 = (x-2)(x+2)$이고, 공통인수 $(x-2)$를 약분한다.\n\n**Step 1.** 분자와 분모를 인수분해한다.\n$\\dfrac{(x-2)(x-3)}{(x-2)(x+2)}$\n\n**Step 2.** 공통인수 $(x-2)$를 약분한다.\n$= \\dfrac{x-3}{x+2}$\n\n**Step 3.** $x \\to 2$를 대입한다.\n$\\dfrac{2-3}{2+2} = \\dfrac{-1}{4} = -\\dfrac{1}{4}$\n\n**∴ 답: ① $-\\dfrac{1}{4}$**\n\n② $\\dfrac{1}{4}$: 부호를 잘못 처리한 경우이다.\n③ $-\\dfrac{1}{2}$: 분모의 인수분해를 잘못한 경우이다.\n④ $\\dfrac{1}{2}$: 부호와 분모를 모두 잘못 처리한 경우이다.\n⑤ $0$: 분자만 0이라고 판단한 경우이다.\n\n**💡 포인트:** 인수분해 후 부호 처리에 특히 주의해야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0016",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to -2}\\dfrac{x^3+8}{x+2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 10",
      "② 11",
      "③ 12",
      "④ 14",
      "⑤ 17"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세제곱의 합 공식 $a^3 + b^3 = (a+b)(a^2-ab+b^2)$을 이용한다. $x^3 + 8 = x^3 + 2^3 = (x+2)(x^2-2x+4)$로 분해된다.\n\n**Step 1.** 분자를 세제곱 합 공식으로 인수분해한다.\n$x^3 + 8 = (x+2)(x^2-2x+4)$\n\n**Step 2.** 공통인수 $(x+2)$를 약분한다.\n$\\dfrac{(x+2)(x^2-2x+4)}{x+2} = x^2-2x+4$\n\n**Step 3.** $x \\to -2$를 대입한다.\n$(-2)^2 - 2(-2) + 4 = 4 + 4 + 4 = 12$\n\n**∴ 답: $12$**\n\n**💡 포인트:** $a^3 + b^3 = (a+b)(a^2-ab+b^2)$ 공식을 정확히 기억한다. 중간항의 부호에 주의한다.",
    "difficulty": "lv2",
    "_qid": "R-0017",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^3-1}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x^3 - 1 = (x-1)(x^2+x+1)$은 세제곱 차 공식이다. 공통인수 $(x-1)$을 약분한 후 대입한다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^3 - 1 = (x-1)(x^2+x+1)$\n\n**Step 2.** 공통인수 $(x-1)$을 약분한다.\n$\\dfrac{(x-1)(x^2+x+1)}{x-1} = x^2+x+1$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$1 + 1 + 1 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $x^2+x+1$에서 $x$항과 상수항을 빠뜨린 경우이다.\n② $2$: 상수항을 빠뜨린 경우이다.\n④ $4$: 인수분해 공식을 $(x^2+2x+1)$로 혼동한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{x^n - a^n}{x - a} \\to na^{n-1}$이라는 일반 공식도 활용할 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0018",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 3}\\dfrac{x^2-9}{x^2-6x+9}$에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$6$",
      "$\\infty$",
      "극한값이 존재하지 않는다",
      "$-6$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 약분 후에도 분모가 0이 되면 극한이 발산하거나 존재하지 않을 수 있다. 이때 좌극한과 우극한을 각각 조사하여 발산 방향이 같은지 확인한다.\n\n**Step 1.** 분자와 분모를 인수분해한다.\n$\\dfrac{(x-3)(x+3)}{(x-3)^2} = \\dfrac{x+3}{x-3}$\n\n**Step 2.** 좌극한을 조사한다. $x \\to 3^-$이면 $x-3 < 0$이고 $x+3 \\to 6 > 0$이므로\n$\\dfrac{x+3}{x-3} \\to \\dfrac{6}{0^-} = -\\infty$\n\n**Step 3.** 우극한을 조사한다. $x \\to 3^+$이면 $x-3 > 0$이고 $x+3 \\to 6 > 0$이므로\n$\\dfrac{x+3}{x-3} \\to \\dfrac{6}{0^+} = +\\infty$\n\n**Step 4.** 좌극한 $= -\\infty \\neq +\\infty =$ 우극한이므로 극한이 존재하지 않는다.\n\n**∴ 답: ④ 극한값이 존재하지 않는다**\n\n① $0$: 분자가 0이므로 극한도 0이라고 오해한 경우이다.\n② $6$: $x+3$에 $x=3$을 대입하고 분모를 무시한 경우이다.\n③ $\\infty$: 우극한만 고려한 경우이다.\n⑤ $-6$: 부호 처리 오류이다.\n\n**💡 포인트:** 약분 후 분모가 여전히 0이면, 좌극한·우극한의 부호를 반드시 확인한다.",
    "difficulty": "lv3",
    "_qid": "R-0019",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}[x]$ ($[x]$는 가우스 함수)에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$-1$",
      "$1$",
      "극한값이 존재하지 않는다",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 가우스 함수(바닥함수) $[x]$는 $x$를 넘지 않는 최대 정수이다. 정수 점에서 좌극한과 우극한이 달라지므로, 정수에서는 극한이 존재하지 않는다.\n\n**Step 1.** 우극한을 구한다. $x \\to 0^+$이면 $0 < x < 1$이므로\n$[x] = 0$, 따라서 $\\lim_{x \\to 0^+}[x] = 0$\n\n**Step 2.** 좌극한을 구한다. $x \\to 0^-$이면 $-1 < x < 0$이므로\n$[x] = -1$, 따라서 $\\lim_{x \\to 0^-}[x] = -1$\n\n**Step 3.** 좌극한 $= -1 \\neq 0 =$ 우극한이므로 극한이 존재하지 않는다.\n\n**∴ 답: ④ 극한값이 존재하지 않는다**\n\n① $0$: 우극한만 고려한 경우이다.\n② $-1$: 좌극한만 고려한 경우이다.\n③ $1$: $[x]$의 정의를 잘못 이해한 경우이다.\n⑤ $\\dfrac{1}{2}$: 좌극한과 우극한의 평균을 취한 오류이다.\n\n**💡 포인트:** 가우스 함수는 모든 정수 점에서 좌극한 ≠ 우극한이므로 극한이 존재하지 않는다.",
    "difficulty": "lv3",
    "_qid": "R-0020",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^4-1}{x-1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 3",
      "③ 4",
      "④ 6",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x^n - 1 = (x-1)(x^{n-1} + x^{n-2} + \\cdots + x + 1)$을 이용한다. 또는 $\\lim_{x \\to 1}\\frac{x^n - 1}{x - 1} = n$이라는 공식을 직접 활용할 수도 있다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^4 - 1 = (x-1)(x^3+x^2+x+1)$\n\n**Step 2.** 공통인수 $(x-1)$을 약분한다.\n$\\dfrac{(x-1)(x^3+x^2+x+1)}{x-1} = x^3+x^2+x+1$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$1 + 1 + 1 + 1 = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** $\\frac{x^n - 1}{x - 1} \\to n$ (as $x \\to 1$)은 자주 출제되는 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0021",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(x+3)^2-9}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 2",
      "③ 3",
      "④ 6",
      "⑤ 16"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $(a+b)^2 - a^2 = 2ab + b^2$ 전개 공식을 활용한다. 분자를 전개하여 공통인수를 약분한다.\n\n**Step 1.** 분자를 전개한다.\n$(x+3)^2 - 9 = x^2 + 6x + 9 - 9 = x^2 + 6x = x(x+6)$\n\n**Step 2.** 공통인수 $x$를 약분한다.\n$\\dfrac{x(x+6)}{x} = x + 6$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$0 + 6 = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $(a+h)^2 - a^2 = 2ah + h^2$이므로 $h$로 나누면 $2a + h \\to 2a$이다.",
    "difficulty": "lv1",
    "_qid": "R-0022",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 2}\\dfrac{x^2-4}{x^2-3x+2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{0}{0}$ 부정형에서 분자·분모를 각각 인수분해하고 공통인수를 약분한다. $x^2-4 = (x-2)(x+2)$, $x^2-3x+2 = (x-1)(x-2)$이다.\n\n**Step 1.** 분자와 분모를 인수분해한다.\n$\\dfrac{(x-2)(x+2)}{(x-1)(x-2)}$\n\n**Step 2.** 공통인수 $(x-2)$를 약분한다.\n$= \\dfrac{x+2}{x-1}$\n\n**Step 3.** $x \\to 2$를 대입한다.\n$\\dfrac{2+2}{2-1} = \\dfrac{4}{1} = 4$\n\n**∴ 답: ④ $4$**\n\n① $1$: 분모의 인수분해를 잘못한 경우이다.\n② $2$: $x+2$에서 $x=0$을 대입한 경우이다.\n③ $3$: 분자를 $(x-1)(x+2)$로 잘못 분해한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** 인수분해할 때 분자와 분모의 공통인수를 정확히 찾는 것이 핵심이다.",
    "difficulty": "lv2",
    "_qid": "R-0023",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{5x^3-3x^2+x}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ -1",
      "④ 1",
      "⑤ 11"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자의 각 항에 공통인수 $x$가 있으므로 $x$를 묶어낸 후 약분한다.\n\n**Step 1.** 분자에서 $x$를 묶어냅니다.\n$\\dfrac{x(5x^2-3x+1)}{x} = 5x^2-3x+1$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$5(0)^2 - 3(0) + 1 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 분자의 모든 항에 $x$가 공통인수로 있는지 확인한 후 약분한다.",
    "difficulty": "lv1",
    "_qid": "R-0024",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to -1}\\dfrac{x^3+1}{x+1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x^3 + 1 = x^3 + 1^3 = (x+1)(x^2-x+1)$은 세제곱 합 공식이다. 공통인수 $(x+1)$을 약분한다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^3 + 1 = (x+1)(x^2-x+1)$\n\n**Step 2.** 공통인수 $(x+1)$을 약분한다.\n$= x^2-x+1$\n\n**Step 3.** $x \\to -1$을 대입한다.\n$(-1)^2 - (-1) + 1 = 1 + 1 + 1 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $x^2$만 계산한 경우이다.\n② $2$: $-x$ 항을 빠뜨린 경우이다.\n④ $4$: $x^2-x+1$을 잘못 대입한 경우이다.\n⑤ $5$: 인수분해 공식을 잘못 적용한 경우이다.\n\n**💡 포인트:** $a^3 + b^3 = (a+b)(a^2-ab+b^2)$에서 중간항의 부호가 '마이너스'임에 주의한다.",
    "difficulty": "lv2",
    "_qid": "R-0025",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1}{x}$에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$\\infty$",
      "$-\\infty$",
      "극한값이 존재하지 않는다"
    ],
    "answer": 4,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{1}{x}$에서 $x \\to 0$일 때, 좌극한과 우극한의 부호가 다르면 극한이 존재하지 않는다. 양쪽에서 발산 방향이 반대이다.\n\n**Step 1.** 우극한을 구한다. $x \\to 0^+$이면 $x > 0$이므로\n$\\dfrac{1}{x} \\to +\\infty$\n\n**Step 2.** 좌극한을 구한다. $x \\to 0^-$이면 $x < 0$이므로\n$\\dfrac{1}{x} \\to -\\infty$\n\n**Step 3.** 좌극한 $= -\\infty \\neq +\\infty =$ 우극한이므로 극한이 존재하지 않는다.\n\n**∴ 답: ⑤ 극한값이 존재하지 않는다**\n\n① $0$: $x$가 0에 접근하면 값도 0이 된다고 오해한 경우이다.\n② $1$: 분자가 1이라서 극한도 1이라고 오해한 경우이다.\n③ $\\infty$: 우극한만 고려한 경우이다.\n④ $-\\infty$: 좌극한만 고려한 경우이다.\n\n**💡 포인트:** $\\frac{1}{x}$는 $x=0$ 양쪽에서 서로 다른 방향으로 발산하므로 극한이 존재하지 않는다.",
    "difficulty": "lv2",
    "_qid": "R-0026",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^2+x-2}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{0}{0}$ 부정형에서 분자를 인수분해한다. $x^2+x-2$에서 곱이 $-2$이고 합이 $1$인 두 수는 $2$와 $-1$이므로 $(x-1)(x+2)$로 분해된다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^2+x-2 = (x-1)(x+2)$\n\n**Step 2.** 공통인수 $(x-1)$을 약분한다.\n$\\dfrac{(x-1)(x+2)}{x-1} = x+2$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$1 + 2 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $x+2$에서 $+2$를 빠뜨린 경우이다.\n② $2$: 상수항을 $1$로 잘못 계산한 경우이다.\n④ $4$: 인수분해를 $(x-1)(x+3)$으로 잘못한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** 이차식의 인수분해에서는 곱과 합의 관계를 정확히 파악한다.",
    "difficulty": "lv1",
    "_qid": "R-0027",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{h \\to 0}\\dfrac{(3+h)^3-27}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 24",
      "② 25",
      "③ 27",
      "④ 28",
      "⑤ 29"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 이 식은 $f(x)=x^3$에서 $x=3$일 때의 미분계수 형태이다. $t = 3+h$로 치환하면 $\\frac{t^3-27}{t-3}$이 되고, 세제곱 차 공식을 적용한다.\n\n**Step 1.** $t = 3+h$로 치환하면 $h = t-3$이고 $h \\to 0$이면 $t \\to 3$이다.\n$\\dfrac{t^3-27}{t-3}$\n\n**Step 2.** 분자를 인수분해한다.\n$t^3 - 27 = (t-3)(t^2+3t+9)$\n\n**Step 3.** 약분 후 대입한다.\n$t^2+3t+9 \\to 9+9+9 = 27$\n\n**∴ 답: $27$**\n\n**💡 포인트:** $(a+h)^3 - a^3$ 형태는 $f(x)=x^3$의 미분계수 $3a^2$와 같다. $3 \\times 3^2 = 27$로도 바로 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0028",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(2+x)^3-8}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $t = 2+x$로 치환하면 $\\frac{t^3-8}{t-2}$ 형태가 된다. 세제곱 차 공식 $a^3-b^3 = (a-b)(a^2+ab+b^2)$을 적용한다.\n\n**Step 1.** $t = 2+x$로 치환하면 $x = t-2$, $t \\to 2$이다.\n$\\dfrac{t^3-8}{t-2} = \\dfrac{(t-2)(t^2+2t+4)}{t-2} = t^2+2t+4$\n\n**Step 2.** $t \\to 2$를 대입한다.\n$4 + 4 + 4 = 12$\n\n**∴ 답: ③ $12$**\n\n① $4$: $t^2$만 계산한 경우이다.\n② $8$: $2^3 = 8$을 답한 경우이다.\n④ $16$: 계산 오류이다.\n⑤ $24$: $f'(x) = 3x^2$에서 $x=2$를 넣은 것이 아닌 다른 오류이다.\n\n**💡 포인트:** $f(x) = x^3$의 $x=2$에서의 미분계수 $3(2)^2 = 12$로도 바로 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0029",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_basic",
    "type": "극한 기본",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x}{|x|}$에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$-1$",
      "$0$",
      "극한값이 존재하지 않는다",
      "$2$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{x}{|x|}$은 $\\frac{|x|}{x}$의 역수이지만 값은 동일한다(둘 다 $\\pm 1$). 좌극한과 우극한을 각각 구해 비교한다.\n\n**Step 1.** 우극한: $x > 0$이면 $|x| = x$이므로\n$\\dfrac{x}{|x|} = \\dfrac{x}{x} = 1$, 따라서 $\\lim_{x \\to 0^+} = 1$\n\n**Step 2.** 좌극한: $x < 0$이면 $|x| = -x$이므로\n$\\dfrac{x}{|x|} = \\dfrac{x}{-x} = -1$, 따라서 $\\lim_{x \\to 0^-} = -1$\n\n**Step 3.** 좌극한 $= -1 \\neq 1 =$ 우극한이므로 극한이 존재하지 않는다.\n\n**∴ 답: ④ 극한값이 존재하지 않는다**\n\n① $1$: 우극한만 고려한 경우이다.\n② $-1$: 좌극한만 고려한 경우이다.\n③ $0$: 양극한의 평균으로 잘못 구한 경우이다.\n⑤ $2$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{x}{|x|}$와 $\\frac{|x|}{x}$는 같은 함수이다. 절댓값이 있으면 부호별 분석이 필수이다.",
    "difficulty": "lv2",
    "_qid": "R-0030",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^2-3x+2}{x^2-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$0$",
      "$1$",
      "$-1$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자·분모가 모두 $x=1$에서 0이므로 각각 인수분해한다. $x^2-3x+2 = (x-1)(x-2)$, $x^2-1 = (x-1)(x+1)$이다.\n\n**Step 1.** 분자와 분모를 인수분해한다.\n$\\dfrac{(x-1)(x-2)}{(x-1)(x+1)}$\n\n**Step 2.** 공통인수 $(x-1)$을 약분한다.\n$= \\dfrac{x-2}{x+1}$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$\\dfrac{1-2}{1+1} = \\dfrac{-1}{2} = -\\dfrac{1}{2}$\n\n**∴ 답: ① $-\\dfrac{1}{2}$**\n\n② $\\dfrac{1}{2}$: 부호를 잘못 처리한 경우이다.\n③ $0$: 분자가 0이므로 전체도 0이라고 판단한 경우이다.\n④ $1$: 약분 과정에서 오류가 있는 경우이다.\n⑤ $-1$: 분모를 1로 잘못 계산한 경우이다.\n\n**💡 포인트:** 약분 후 분자의 부호를 정확히 계산해야 한다.",
    "difficulty": "lv1",
    "_qid": "R-0031",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 9}\\dfrac{\\sqrt{x}-3}{x-9}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{9}$",
      "$3$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x - 9 = (\\sqrt{x}-3)(\\sqrt{x}+3)$으로 분해하여 공통인수를 약분한다. 이는 $\\sqrt{x}-a$ 형태의 극한에서 자주 사용하는 기법이다.\n\n**Step 1.** 분모를 인수분해한다.\n$x - 9 = (\\sqrt{x})^2 - 3^2 = (\\sqrt{x}-3)(\\sqrt{x}+3)$\n\n**Step 2.** 공통인수 $(\\sqrt{x}-3)$을 약분한다.\n$\\dfrac{\\sqrt{x}-3}{(\\sqrt{x}-3)(\\sqrt{x}+3)} = \\dfrac{1}{\\sqrt{x}+3}$\n\n**Step 3.** $x \\to 9$를 대입한다.\n$\\dfrac{1}{3+3} = \\dfrac{1}{6}$\n\n**∴ 답: ② $\\dfrac{1}{6}$**\n\n① $\\dfrac{1}{3}$: 분모에서 $\\sqrt{9}=3$만 계산한 경우이다.\n③ $\\dfrac{1}{9}$: $x=9$를 직접 분모에 넣은 경우이다.\n④ $3$: 분모와 분자를 바꿔 계산한 경우이다.\n⑤ $6$: 역수를 취하지 않은 경우이다.\n\n**💡 포인트:** $\\frac{\\sqrt{x}-a}{x-a^2} = \\frac{1}{\\sqrt{x}+a}$는 무리식 극한의 기본 패턴이다.",
    "difficulty": "lv1",
    "_qid": "R-0032",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{x+4}-\\sqrt{4-x}}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자에 무리식의 차가 있을 때는 유리화(conjugate multiplication)한다. $\\sqrt{A}-\\sqrt{B}$에 $\\sqrt{A}+\\sqrt{B}$를 곱하면 $A-B$가 된다.\n\n**Step 1.** 분자를 유리화한다.\n$\\dfrac{(\\sqrt{x+4}-\\sqrt{4-x})(\\sqrt{x+4}+\\sqrt{4-x})}{x(\\sqrt{x+4}+\\sqrt{4-x})}$\n\n**Step 2.** 분자를 정리한다.\n$= \\dfrac{(x+4)-(4-x)}{x(\\sqrt{x+4}+\\sqrt{4-x})} = \\dfrac{2x}{x(\\sqrt{x+4}+\\sqrt{4-x})}$\n\n**Step 3.** $x$를 약분하고 $x \\to 0$을 대입한다.\n$= \\dfrac{2}{\\sqrt{x+4}+\\sqrt{4-x}} \\to \\dfrac{2}{\\sqrt{4}+\\sqrt{4}} = \\dfrac{2}{4} = \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $\\dfrac{1}{8}$: 유리화 과정에서 계수를 잘못 처리한 경우이다.\n② $\\dfrac{1}{4}$: 분자에서 $2x$가 아닌 $x$로 계산한 경우이다.\n④ $1$: 분모의 합을 $2$로 잘못 계산한 경우이다.\n⑤ $2$: 분모를 $1$로 잘못 처리한 경우이다.\n\n**💡 포인트:** 무리식의 차에는 유리화 기법을 적용한다. 분자 정리 시 부호에 주의한다.",
    "difficulty": "lv2",
    "_qid": "R-0033",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 4}\\dfrac{x-4}{\\sqrt{x}-2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 3",
      "③ 4",
      "④ 8",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x - 4 = (\\sqrt{x}-2)(\\sqrt{x}+2)$로 분해한다. 또는 분모를 유리화하여 공통인수를 약분할 수 있다.\n\n**Step 1.** 분자를 인수분해한다.\n$x - 4 = (\\sqrt{x}-2)(\\sqrt{x}+2)$\n\n**Step 2.** 공통인수 $(\\sqrt{x}-2)$를 약분한다.\n$\\dfrac{(\\sqrt{x}-2)(\\sqrt{x}+2)}{\\sqrt{x}-2} = \\sqrt{x}+2$\n\n**Step 3.** $x \\to 4$를 대입한다.\n$\\sqrt{4}+2 = 2+2 = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** 이 극한은 R-0012의 역수이다. $\\frac{\\sqrt{x}-a}{x-a^2}$와 $\\frac{x-a^2}{\\sqrt{x}-a}$의 관계를 이해한다.",
    "difficulty": "lv1",
    "_qid": "R-0034",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+2x}-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자에 $\\sqrt{A}-B$ 형태가 있으면 유리화(분자·분모에 $\\sqrt{A}+B$를 곱함)한다.\n\n**Step 1.** 분자를 유리화한다.\n$\\dfrac{(\\sqrt{1+2x}-1)(\\sqrt{1+2x}+1)}{x(\\sqrt{1+2x}+1)} = \\dfrac{(1+2x)-1}{x(\\sqrt{1+2x}+1)}$\n\n**Step 2.** 분자를 정리한다.\n$= \\dfrac{2x}{x(\\sqrt{1+2x}+1)} = \\dfrac{2}{\\sqrt{1+2x}+1}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{2}{\\sqrt{1}+1} = \\dfrac{2}{2} = 1$\n\n**∴ 답: ② $1$**\n\n① $\\dfrac{1}{2}$: $\\frac{2}{2}$에서 분자를 1로 잘못 처리한 경우이다.\n③ $\\dfrac{3}{2}$: 유리화 과정에서 계산 오류가 있는 경우이다.\n④ $2$: 분모에서 $+1$을 빠뜨린 경우이다.\n⑤ $\\dfrac{5}{2}$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{\\sqrt{1+ax}-1}{x} \\to \\frac{a}{2}$는 자주 출제되는 패턴이다.",
    "difficulty": "lv2",
    "_qid": "R-0035",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 2}\\dfrac{x^2-4}{\\sqrt{x+2}-2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분모에 무리식이 있으면 유리화한다. 분자는 인수분해하고, 분모는 켤레식을 곱하여 유리화한다.\n\n**Step 1.** 분모를 유리화한다. 분자·분모에 $(\\sqrt{x+2}+2)$를 곱한다.\n$\\dfrac{(x^2-4)(\\sqrt{x+2}+2)}{(\\sqrt{x+2}-2)(\\sqrt{x+2}+2)} = \\dfrac{(x^2-4)(\\sqrt{x+2}+2)}{(x+2)-4}$\n\n**Step 2.** 분모를 정리한다.\n$= \\dfrac{(x^2-4)(\\sqrt{x+2}+2)}{x-2} = \\dfrac{(x-2)(x+2)(\\sqrt{x+2}+2)}{x-2}$\n\n**Step 3.** $(x-2)$를 약분하고 대입한다.\n$= (x+2)(\\sqrt{x+2}+2) \\to (4)(\\sqrt{4}+2) = 4 \\times 4 = 16$\n\n**∴ 답: ④ $16$**\n\n① $4$: $(x+2)$만 계산한 경우이다.\n② $8$: $\\sqrt{x+2}+2$만 계산한 경우이다.\n③ $12$: 유리화 과정에서 일부 항을 빠뜨린 경우이다.\n⑤ $20$: 계산 오류이다.\n\n**💡 포인트:** 분모의 유리화와 분자의 인수분해를 동시에 적용하는 복합 문제이다.",
    "difficulty": "lv3",
    "_qid": "R-0036",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 3}\\dfrac{x^2-9}{\\sqrt{x+1}-2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 14",
      "② 24",
      "③ 27",
      "④ 28",
      "⑤ 34"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분모의 무리식을 유리화하고, 분자를 인수분해하여 공통인수를 약분한다.\n\n**Step 1.** 분모를 유리화한다.\n$\\dfrac{(x^2-9)(\\sqrt{x+1}+2)}{(\\sqrt{x+1}-2)(\\sqrt{x+1}+2)} = \\dfrac{(x^2-9)(\\sqrt{x+1}+2)}{(x+1)-4} = \\dfrac{(x^2-9)(\\sqrt{x+1}+2)}{x-3}$\n\n**Step 2.** $x^2-9 = (x-3)(x+3)$을 대입하고 약분한다.\n$= \\dfrac{(x-3)(x+3)(\\sqrt{x+1}+2)}{x-3} = (x+3)(\\sqrt{x+1}+2)$\n\n**Step 3.** $x \\to 3$을 대입한다.\n$(3+3)(\\sqrt{4}+2) = 6 \\times 4 = 24$\n\n**∴ 답: $24$**\n\n**💡 포인트:** 분모 유리화 후 $x-a$ 형태의 공통인수가 나타나는지 확인한다.",
    "difficulty": "lv3",
    "_qid": "R-0037",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+x}-\\sqrt{1-x}}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식의 차를 유리화한다. $\\sqrt{A}-\\sqrt{B}$에 $\\sqrt{A}+\\sqrt{B}$를 곱하면 $A-B$가 된다.\n\n**Step 1.** 유리화한다.\n$\\dfrac{(\\sqrt{1+x}-\\sqrt{1-x})(\\sqrt{1+x}+\\sqrt{1-x})}{x(\\sqrt{1+x}+\\sqrt{1-x})} = \\dfrac{(1+x)-(1-x)}{x(\\sqrt{1+x}+\\sqrt{1-x})}$\n\n**Step 2.** 분자를 정리한다.\n$= \\dfrac{2x}{x(\\sqrt{1+x}+\\sqrt{1-x})} = \\dfrac{2}{\\sqrt{1+x}+\\sqrt{1-x}}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{2}{1+1} = 1$\n\n**∴ 답: ② $1$**\n\n① $\\dfrac{1}{2}$: 분자의 $2x$를 $x$로 잘못 계산한 경우이다.\n③ $\\dfrac{3}{2}$: 유리화 과정에서 오류가 있는 경우이다.\n④ $2$: 분모를 $1$로 잘못 계산한 경우이다.\n⑤ $\\dfrac{5}{2}$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{\\sqrt{1+x}-\\sqrt{1-x}}{x}$ 형태는 유리화가 필수이다.",
    "difficulty": "lv2",
    "_qid": "R-0038",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(1+3x)^2-(1-x)^2}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합차공식 $A^2 - B^2 = (A+B)(A-B)$을 이용하면 전개 없이 간단히 풀 수 있다.\n\n**Step 1.** 합차공식을 적용한다. $A = 1+3x$, $B = 1-x$로 놓으면\n$A+B = 2+2x$, $A-B = 4x$\n$\\dfrac{(2+2x)(4x)}{x}$\n\n**Step 2.** $x$를 약분한다.\n$= (2+2x) \\cdot 4 = 4(2+2x)$\n\n$\\dfrac{(2+2x)(4x)}{x} = 4(2+2x)$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$4(2+0) = 8$\n\n**∴ 답: ④ $8$**\n\n① $2$: 합차공식 적용에서 계수를 잘못 처리한 경우이다.\n② $4$: $A-B = 4x$에서 $4$만 답한 경우이다.\n③ $6$: 전개 시 일부 항을 누락한 경우이다.\n⑤ $10$: 전개 과정에서 추가 항이 생긴 경우이다.\n\n**💡 포인트:** $A^2-B^2 = (A+B)(A-B)$를 활용하면 전개 없이 빠르게 풀 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0039",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^3-3x+2}{(x-1)^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자가 $(x-1)^2$으로 나누어떨어지는지 확인한다. $x=1$ 대입 시 분자도 0이고, 미분해도 $3x^2-3$에 $x=1$ 대입 시 0이므로 $(x-1)^2$이 인수이다.\n\n**Step 1.** 조립제법으로 분자를 인수분해한다.\n$x^3-3x+2 = (x-1)(x^2+x-2) = (x-1)(x-1)(x+2) = (x-1)^2(x+2)$\n\n**Step 2.** $(x-1)^2$를 약분한다.\n$\\dfrac{(x-1)^2(x+2)}{(x-1)^2} = x+2$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$1+2 = 3$\n\n**∴ 답: ④ $3$**\n\n① $0$: 부정형을 해결하지 않은 경우이다.\n② $1$: $x+2$에서 $+2$를 빠뜨린 경우이다.\n③ $2$: 인수분해를 잘못한 경우이다.\n⑤ $4$: 인수분해에서 $(x+3)$으로 잘못 구한 경우이다.\n\n**💡 포인트:** 분모가 $(x-a)^2$이면 분자도 $(x-a)^2$을 인수로 가져야 극한이 존재한다.",
    "difficulty": "lv3",
    "_qid": "R-0040",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to -1}\\dfrac{x^3+3x^2+3x+1}{(x+1)^2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -10",
      "② -5",
      "③ -4",
      "④ 0",
      "⑤ 1"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x^3+3x^2+3x+1 = (x+1)^3$은 완전세제곱 전개식이다. $(a+b)^3 = a^3+3a^2b+3ab^2+b^3$의 계수 패턴 $1, 3, 3, 1$을 인식한다.\n\n**Step 1.** 분자를 인식한다.\n$x^3+3x^2+3x+1 = (x+1)^3$\n\n**Step 2.** 약분한다.\n$\\dfrac{(x+1)^3}{(x+1)^2} = x+1$\n\n**Step 3.** $x \\to -1$을 대입한다.\n$-1+1 = 0$\n\n**∴ 답: $0$**\n\n**💡 포인트:** 계수가 $1, 3, 3, 1$ 패턴이면 완전세제곱 $(x+1)^3$을 의심한다.",
    "difficulty": "lv2",
    "_qid": "R-0041",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{x^2+16}-4}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자를 유리화한다. $\\sqrt{A}-B$에 $\\sqrt{A}+B$를 곱하면 $A-B^2$가 된다.\n\n**Step 1.** 유리화한다.\n$\\dfrac{(\\sqrt{x^2+16}-4)(\\sqrt{x^2+16}+4)}{x^2(\\sqrt{x^2+16}+4)} = \\dfrac{(x^2+16)-16}{x^2(\\sqrt{x^2+16}+4)}$\n\n**Step 2.** 분자를 정리한다.\n$= \\dfrac{x^2}{x^2(\\sqrt{x^2+16}+4)} = \\dfrac{1}{\\sqrt{x^2+16}+4}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{1}{\\sqrt{16}+4} = \\dfrac{1}{4+4} = \\dfrac{1}{8}$\n\n**∴ 답: ② $\\dfrac{1}{8}$**\n\n① $\\dfrac{1}{16}$: $\\sqrt{16}+4$를 $16$으로 잘못 계산한 경우이다.\n③ $\\dfrac{1}{4}$: 분모에서 $+4$를 빠뜨린 경우이다.\n④ $\\dfrac{1}{2}$: 유리화 과정에서 오류가 있는 경우이다.\n⑤ $1$: 분모를 $1$로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\frac{\\sqrt{x^2+a^2}-a}{x^2} = \\frac{1}{\\sqrt{x^2+a^2}+a} \\to \\frac{1}{2a}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0042",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt[3]{1+x}-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $t = \\sqrt[3]{1+x}$로 치환하면 $t^3 = 1+x$, $x = t^3-1$이 된다. $a^3-b^3 = (a-b)(a^2+ab+b^2)$ 공식으로 약분한다.\n\n**Step 1.** $t = \\sqrt[3]{1+x}$로 치환한다. $x \\to 0$이면 $t \\to 1$이다.\n$\\dfrac{t-1}{t^3-1}$\n\n**Step 2.** 분모를 인수분해한다.\n$t^3-1 = (t-1)(t^2+t+1)$\n\n**Step 3.** 약분하고 대입한다.\n$\\dfrac{t-1}{(t-1)(t^2+t+1)} = \\dfrac{1}{t^2+t+1} \\to \\dfrac{1}{1+1+1} = \\dfrac{1}{3}$\n\n**∴ 답: ② $\\dfrac{1}{3}$**\n\n① $\\dfrac{1}{4}$: $t^2+t+1$을 $4$로 잘못 계산한 경우이다.\n③ $\\dfrac{1}{2}$: $\\sqrt{1+x}$와 혼동한 경우이다.\n④ $1$: 치환을 하지 않고 잘못 계산한 경우이다.\n⑤ $2$: 분모와 분자를 바꾼 경우이다.\n\n**💡 포인트:** 세제곱근 극한에서는 $t = \\sqrt[3]{\\cdot}$으로 치환하여 $a^3-b^3$ 공식을 활용한다.",
    "difficulty": "lv3",
    "_qid": "R-0043",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 2}\\dfrac{x^3-8}{x^2-4}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자와 분모를 각각 인수분해한다. $x^3-8 = (x-2)(x^2+2x+4)$, $x^2-4 = (x-2)(x+2)$이고, 공통인수 $(x-2)$를 약분한다.\n\n**Step 1.** 분자와 분모를 인수분해한다.\n$\\dfrac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}$\n\n**Step 2.** $(x-2)$를 약분한다.\n$= \\dfrac{x^2+2x+4}{x+2}$\n\n**Step 3.** $x \\to 2$를 대입한다.\n$\\dfrac{4+4+4}{2+2} = \\dfrac{12}{4} = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** 세제곱과 이차식이 혼합된 문제에서는 각각의 인수분해 공식을 정확히 적용한다.",
    "difficulty": "lv2",
    "_qid": "R-0044",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{\\sqrt{x+3}-\\sqrt{5-x}}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식의 차를 유리화한다. 분자에 켤레식을 곱하면 $(x+3)-(5-x) = 2(x-1)$이 되어 공통인수를 약분할 수 있다.\n\n**Step 1.** 유리화한다.\n$\\dfrac{(\\sqrt{x+3}-\\sqrt{5-x})(\\sqrt{x+3}+\\sqrt{5-x})}{(x-1)(\\sqrt{x+3}+\\sqrt{5-x})} = \\dfrac{(x+3)-(5-x)}{(x-1)(\\sqrt{x+3}+\\sqrt{5-x})}$\n\n**Step 2.** 분자를 정리한다.\n$= \\dfrac{2x-2}{(x-1)(\\sqrt{x+3}+\\sqrt{5-x})} = \\dfrac{2(x-1)}{(x-1)(\\sqrt{x+3}+\\sqrt{5-x})} = \\dfrac{2}{\\sqrt{x+3}+\\sqrt{5-x}}$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$\\dfrac{2}{\\sqrt{4}+\\sqrt{4}} = \\dfrac{2}{2+2} = \\dfrac{2}{4} = \\dfrac{1}{2}$\n\n**∴ 답: ② $\\dfrac{1}{2}$**\n\n① $\\dfrac{1}{4}$: 분자의 $2$를 빠뜨린 경우이다.\n③ $\\dfrac{3}{4}$: 계산 오류이다.\n④ $1$: 분모를 $2$로 잘못 계산한 경우이다.\n⑤ $\\dfrac{5}{4}$: 계산 오류이다.\n\n**💡 포인트:** 유리화 후 분자에서 $(x-a)$ 형태가 나오는지 확인한다.",
    "difficulty": "lv2",
    "_qid": "R-0045",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(1+x)^3-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $(1+x)^3$을 전개하면 $1+3x+3x^2+x^3$이다. $1$을 빼고 $x$로 나누면 공통인수를 약분할 수 있다.\n\n**Step 1.** 분자를 전개한다.\n$(1+x)^3 - 1 = 1+3x+3x^2+x^3-1 = 3x+3x^2+x^3 = x(3+3x+x^2)$\n\n**Step 2.** $x$를 약분한다.\n$\\dfrac{x(3+3x+x^2)}{x} = 3+3x+x^2$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$3+0+0 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $(1+x)^3$의 전개에서 $3x$의 계수를 $1$로 잘못 구한 경우이다.\n② $2$: 계수를 잘못 계산한 경우이다.\n④ $4$: $(1+x)^3$을 $(1+x)^4$과 혼동한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{(1+x)^n - 1}{x} \\to n$은 자주 출제되는 중요 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0046",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{\\sqrt{2x-1}-1}{\\sqrt{3x-2}-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$3$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자·분모 모두 무리식이면 각각 유리화하여 $\\frac{0}{0}$을 해결한다. 분자·분모에 각각의 켤레식을 곱하는 방법이 효과적이다.\n\n**Step 1.** 분자·분모를 동시에 유리화한다.\n$\\dfrac{\\sqrt{2x-1}-1}{\\sqrt{3x-2}-1} \\cdot \\dfrac{\\sqrt{3x-2}+1}{\\sqrt{3x-2}+1} \\cdot \\dfrac{\\sqrt{2x-1}+1}{\\sqrt{2x-1}+1}$\n\n정리하면: $\\dfrac{(2x-1)-1}{(3x-2)-1} \\cdot \\dfrac{\\sqrt{3x-2}+1}{\\sqrt{2x-1}+1} = \\dfrac{2(x-1)}{3(x-1)} \\cdot \\dfrac{\\sqrt{3x-2}+1}{\\sqrt{2x-1}+1}$\n\n**Step 2.** $(x-1)$을 약분한다.\n$= \\dfrac{2}{3} \\cdot \\dfrac{\\sqrt{3x-2}+1}{\\sqrt{2x-1}+1}$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$= \\dfrac{2}{3} \\cdot \\dfrac{1+1}{1+1} = \\dfrac{2}{3} \\cdot 1 = \\dfrac{2}{3}$\n\n**∴ 답: ② $\\dfrac{2}{3}$**\n\n① $\\dfrac{1}{3}$: 분자의 계수 $2$를 빠뜨린 경우이다.\n③ $1$: 비율 계산을 생략한 경우이다.\n④ $\\dfrac{3}{2}$: 분자와 분모를 바꾼 경우이다.\n⑤ $3$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{\\sqrt{ax+b}-c}{\\sqrt{dx+e}-f}$ 형태에서는 각각 유리화하여 $\\frac{a}{d}$의 비율을 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0047",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(2+x)^2-(2-x)^2}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 4",
      "③ 6",
      "④ 8",
      "⑤ 10"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합차공식 $A^2-B^2 = (A+B)(A-B)$을 활용하면 빠르게 풀 수 있다.\n\n**Step 1.** 합차공식을 적용한다. $A = 2+x$, $B = 2-x$로 놓으면\n$A+B = 4$, $A-B = 2x$\n$(2+x)^2-(2-x)^2 = 4 \\cdot 2x = 8x$\n\n**Step 2.** $x$로 나눕니다.\n$\\dfrac{8x}{x} = 8$\n\n**∴ 답: $8$**\n\n**💡 포인트:** $A^2-B^2 = (A+B)(A-B)$를 활용하면 전개 없이 간단히 풀 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0048",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^{10}-1}{x-1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 5",
      "③ 8",
      "④ 10",
      "⑤ 15"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{x^n-1}{x-1} = x^{n-1}+x^{n-2}+\\cdots+x+1$ (등비급수의 합 공식)이다. $x \\to 1$을 대입하면 각 항이 모두 $1$이므로 합은 $n$이다.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{x^{10}-1}{x-1} = x^9+x^8+x^7+\\cdots+x+1$ (총 $10$개 항)\n\n**Step 2.** $x \\to 1$을 대입한다.\n$1+1+1+\\cdots+1 = 10$\n\n**∴ 답: $10$**\n\n**💡 포인트:** $\\lim_{x \\to 1}\\frac{x^n-1}{x-1} = n$은 매우 중요한 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0049",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(1+x)^4-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{(1+x)^n - 1}{x} \\to n$ (as $x \\to 0$)은 미분계수의 정의에서 유래한다. $f(x) = x^n$, $f'(1) = n \\cdot 1^{n-1} = n$이다.\n\n**Step 1.** $(1+x)^4$를 전개한다.\n$(1+x)^4 = 1+4x+6x^2+4x^3+x^4$\n\n**Step 2.** $1$을 빼고 $x$로 나눕니다.\n$\\dfrac{4x+6x^2+4x^3+x^4}{x} = 4+6x+4x^2+x^3$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$4+0+0+0 = 4$\n\n**∴ 답: ④ $4$**\n\n① $1$: 이항계수를 잘못 적용한 경우이다.\n② $2$: $(1+x)^2$의 결과와 혼동한 경우이다.\n③ $3$: $(1+x)^3$의 결과와 혼동한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{(1+x)^n-1}{x} \\to n$이라는 공식을 기억하면 바로 풀 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0050",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{\\sqrt{x}-1}{\\sqrt[3]{x}-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $t = x^{1/6}$으로 치환하면 $\\sqrt{x} = t^3$, $\\sqrt[3]{x} = t^2$이 되어 다항식의 극한으로 변환된다.\n\n**Step 1.** $t = x^{1/6}$으로 치환한다. $x \\to 1$이면 $t \\to 1$이다.\n$\\dfrac{t^3-1}{t^2-1}$\n\n**Step 2.** 각각 인수분해한다.\n$\\dfrac{(t-1)(t^2+t+1)}{(t-1)(t+1)} = \\dfrac{t^2+t+1}{t+1}$\n\n**Step 3.** $t \\to 1$을 대입한다.\n$\\dfrac{1+1+1}{1+1} = \\dfrac{3}{2}$\n\n**∴ 답: ③ $\\dfrac{3}{2}$**\n\n① $\\dfrac{1}{2}$: 분자와 분모를 바꾼 경우이다.\n② $1$: 치환 없이 잘못 계산한 경우이다.\n④ $2$: 분자를 $t^2+t$로 잘못 계산한 경우이다.\n⑤ $3$: 분모의 $+1$을 빠뜨린 경우이다.\n\n**💡 포인트:** 서로 다른 거듭제곱근의 비는 공통 치환 $t = x^{1/(lcm)}$으로 해결한다.",
    "difficulty": "lv3",
    "_qid": "R-0051",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(3+x)^2-9}{2x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 3",
      "③ 5",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $(3+x)^2 - 9$를 전개하여 공통인수 $x$를 약분한다.\n\n**Step 1.** 분자를 전개한다.\n$(3+x)^2 - 9 = 9+6x+x^2-9 = 6x+x^2 = x(6+x)$\n\n**Step 2.** $x$를 약분한다.\n$\\dfrac{x(6+x)}{2x} = \\dfrac{6+x}{2}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{6+0}{2} = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** $\\frac{(a+h)^2 - a^2}{h} \\to 2a$이므로, 분모가 $2x$이면 결과는 $\\frac{2a}{2} = a$이다.",
    "difficulty": "lv1",
    "_qid": "R-0052",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^2-2x+1}{x^3-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "존재하지 않는다"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자는 $(x-1)^2$, 분모는 $(x-1)(x^2+x+1)$로 인수분해된다. 약분 후 분자에 $(x-1)$이 남으므로 $x \\to 1$에서 0이 된다.\n\n**Step 1.** 분자와 분모를 인수분해한다.\n$\\dfrac{(x-1)^2}{(x-1)(x^2+x+1)}$\n\n**Step 2.** 공통인수 $(x-1)$을 약분한다.\n$= \\dfrac{x-1}{x^2+x+1}$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$\\dfrac{0}{3} = 0$\n\n**∴ 답: ① $0$**\n\n② $\\dfrac{1}{3}$: $(x-1)$을 약분하지 않고 분모만 계산한 경우이다.\n③ $\\dfrac{2}{3}$: 약분 과정에서 오류가 있는 경우이다.\n④ $1$: 인수분해를 잘못한 경우이다.\n⑤ 존재하지 않는다: 0/0 부정형을 해결한 후에는 극한이 존재한다.\n\n**💡 포인트:** 약분 후에도 분자에 $(x-a)$ 인수가 남으면 극한값은 0이다.",
    "difficulty": "lv2",
    "_qid": "R-0053",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+4x}-1}{\\sqrt{1+6x}-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$3$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자·분모 모두 무리식이면 각각 유리화한다. $\\frac{\\sqrt{1+ax}-1}{x} \\to \\frac{a}{2}$이므로 비율은 $\\frac{a}{b}$의 형태가 된다.\n\n**Step 1.** 분자를 유리화: $\\frac{\\sqrt{1+4x}-1}{x} = \\frac{4}{\\sqrt{1+4x}+1} \\to \\frac{4}{2} = 2$\n\n**Step 2.** 분모를 유리화: $\\frac{\\sqrt{1+6x}-1}{x} = \\frac{6}{\\sqrt{1+6x}+1} \\to \\frac{6}{2} = 3$\n\n**Step 3.** 비율을 구한다.\n$\\dfrac{\\text{분자}/x}{\\text{분모}/x} = \\dfrac{2}{3}$\n\n**∴ 답: ② $\\dfrac{2}{3}$**\n\n① $\\dfrac{1}{3}$: $\\frac{\\sqrt{1+4x}-1}{\\sqrt{1+6x}-1}$에서 계수를 $\\frac{4}{6}$이 아닌 $\\frac{2}{6}$으로 잘못 구한 경우이다.\n③ $1$: 분자와 분모가 같다고 판단한 경우이다.\n④ $\\dfrac{3}{2}$: 분자와 분모를 바꾼 경우이다.\n⑤ $3$: 분자의 계수를 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\frac{\\sqrt{1+ax}-1}{\\sqrt{1+bx}-1} \\to \\frac{a}{b}$는 유용한 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0054",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(1+2x)^3-1}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 1",
      "③ 6",
      "④ 9",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $(1+2x)^3$을 전개하거나, 합성함수 미분의 관점에서 $f(x) = (1+2x)^3$의 $x=0$에서의 미분계수로 볼 수 있다.\n\n**Step 1.** $(1+2x)^3$을 전개한다.\n$= 1+6x+12x^2+8x^3$\n\n**Step 2.** $1$을 빼고 $x$로 나눕니다.\n$\\dfrac{6x+12x^2+8x^3}{x} = 6+12x+8x^2$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$6+0+0 = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\frac{(1+ax)^n - 1}{x} \\to na$는 연쇄법칙의 결과와 일치한다.",
    "difficulty": "lv2",
    "_qid": "R-0055",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{x+9}-3}{\\sqrt{x+4}-2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자·분모를 각각 유리화하면 $\\frac{\\sqrt{x+b}+b'}{\\sqrt{x+a}+a'}$ 형태의 비율이 된다.\n\n**Step 1.** 분자를 유리화: $\\frac{\\sqrt{x+9}-3}{x} = \\frac{1}{\\sqrt{x+9}+3}$\n분모를 유리화: $\\frac{\\sqrt{x+4}-2}{x} = \\frac{1}{\\sqrt{x+4}+2}$\n\n**Step 2.** 비율을 구한다.\n$\\dfrac{\\frac{1}{\\sqrt{x+9}+3}}{\\frac{1}{\\sqrt{x+4}+2}} = \\dfrac{\\sqrt{x+4}+2}{\\sqrt{x+9}+3}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{\\sqrt{4}+2}{\\sqrt{9}+3} = \\dfrac{4}{6} = \\dfrac{2}{3}$\n\n**∴ 답: ② $\\dfrac{2}{3}$**\n\n① $\\dfrac{1}{3}$: 분자의 합을 잘못 계산한 경우이다.\n③ $1$: 분자와 분모가 같다고 판단한 경우이다.\n④ $\\dfrac{4}{3}$: 분모의 합을 $3$으로 잘못 계산한 경우이다.\n⑤ $2$: 계산 오류이다.\n\n**💡 포인트:** 무리식의 비에서는 각각 유리화한 후 비율을 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0056",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 8}\\dfrac{\\sqrt[3]{x}-2}{x-8}$의 값에 $12$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -4",
      "③ 1",
      "④ 3",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $t = \\sqrt[3]{x}$로 치환하면 $x = t^3$이고, $x - 8 = t^3 - 8 = (t-2)(t^2+2t+4)$이다.\n\n**Step 1.** $t = \\sqrt[3]{x}$로 치환한다. $x \\to 8$이면 $t \\to 2$이다.\n$\\dfrac{t-2}{t^3-8} = \\dfrac{t-2}{(t-2)(t^2+2t+4)} = \\dfrac{1}{t^2+2t+4}$\n\n**Step 2.** $t \\to 2$를 대입한다.\n$\\dfrac{1}{4+4+4} = \\dfrac{1}{12}$\n\n**Step 3.** $12$를 곱한다.\n$\\dfrac{1}{12} \\times 12 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 세제곱근 극한에서 $\\frac{\\sqrt[3]{x}-a}{x-a^3} = \\frac{1}{3a^2}$이다.",
    "difficulty": "lv3",
    "_qid": "R-0057",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{(1+x)(1+2x)(1+3x)-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세 인수를 전개할 때, $x \\to 0$이면 $x^2$ 이상의 항은 $0$이 되므로 일차항의 계수만 구하면 된다.\n\n**Step 1.** 전개한다. 일차항만 추적하면\n$(1+x)(1+2x) = 1+3x+2x^2$\n$(1+3x+2x^2)(1+3x) = 1+6x+\\text{(고차항)}$\n\n더 정확히: $(1+x)(1+2x)(1+3x) = 1 + (1+2+3)x + \\text{(고차항)} = 1+6x+\\cdots$\n\n**Step 2.** $1$을 빼고 $x$로 나눕니다.\n$\\dfrac{6x + \\text{(고차항)}}{x} = 6 + \\text{(→0)}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\to 6$\n\n**∴ 답: ④ $6$**\n\n① $3$: $(1+2+3)$이 아닌 $3$만 계산한 경우이다.\n② $4$: 일부 항을 빠뜨린 경우이다.\n③ $5$: 계산 오류이다.\n⑤ $7$: 이차항의 계수를 포함한 경우이다.\n\n**💡 포인트:** $(1+a_1x)(1+a_2x)\\cdots(1+a_nx) - 1$을 $x$로 나누면 $a_1+a_2+\\cdots+a_n$으로 수렴한다.",
    "difficulty": "lv3",
    "_qid": "R-0058",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+x}+\\sqrt{1-x}-2}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 이중 유리화가 필요한 고난이도 문제이다. $\\sqrt{1+x}+\\sqrt{1-x}-2$에서 $A = \\sqrt{1+x}-1$, $B = \\sqrt{1-x}-1$로 분리한다.\n\n**Step 1.** $\\sqrt{1+x}-1$과 $\\sqrt{1-x}-1$을 각각 유리화한다.\n$\\sqrt{1+x}-1 = \\dfrac{x}{\\sqrt{1+x}+1}$, $\\sqrt{1-x}-1 = \\dfrac{-x}{\\sqrt{1-x}+1}$\n\n**Step 2.** 합산한다.\n$\\dfrac{x}{\\sqrt{1+x}+1} + \\dfrac{-x}{\\sqrt{1-x}+1} = x\\left(\\dfrac{1}{\\sqrt{1+x}+1} - \\dfrac{1}{\\sqrt{1-x}+1}\\right)$\n\n**Step 3.** 통분하여 정리하면\n$= x \\cdot \\dfrac{(\\sqrt{1-x}+1)-(\\sqrt{1+x}+1)}{(\\sqrt{1+x}+1)(\\sqrt{1-x}+1)} = x \\cdot \\dfrac{\\sqrt{1-x}-\\sqrt{1+x}}{(\\sqrt{1+x}+1)(\\sqrt{1-x}+1)}$\n\n분자의 $\\sqrt{1-x}-\\sqrt{1+x}$를 유리화: $\\frac{-2x}{\\sqrt{1-x}+\\sqrt{1+x}}$\n\n따라서 전체 = $\\frac{-2x^2}{(\\sqrt{1+x}+1)(\\sqrt{1-x}+1)(\\sqrt{1-x}+\\sqrt{1+x})}$\n\n$x^2$로 나누면: $\\frac{-2}{(\\sqrt{1+x}+1)(\\sqrt{1-x}+1)(\\sqrt{1-x}+\\sqrt{1+x})} \\to \\frac{-2}{2 \\cdot 2 \\cdot 2} = -\\frac{1}{4}$\n\n**∴ 답: ① $-\\dfrac{1}{4}$**\n\n② $-\\dfrac{1}{2}$: 이중 유리화에서 일부 계수를 빠뜨린 경우이다.\n③ $0$: 대칭성 때문에 상쇄된다고 오판한 경우이다.\n④ $\\dfrac{1}{4}$: 부호를 잘못 처리한 경우이다.\n⑤ $\\dfrac{1}{2}$: 계산 오류이다.\n\n**💡 포인트:** 이중 유리화는 고난이도 문제에서 필수적인 기법이다.",
    "difficulty": "lv4",
    "_qid": "R-0059",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^2-1}{\\sqrt{2x+7}-3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분모의 무리식을 유리화한다. 분자를 인수분해하고 공통인수를 약분한다.\n\n**Step 1.** 분모를 유리화한다.\n$\\dfrac{(x^2-1)(\\sqrt{2x+7}+3)}{(2x+7)-9} = \\dfrac{(x^2-1)(\\sqrt{2x+7}+3)}{2(x-1)}$\n\n**Step 2.** $x^2-1 = (x-1)(x+1)$을 대입하고 약분한다.\n$= \\dfrac{(x-1)(x+1)(\\sqrt{2x+7}+3)}{2(x-1)} = \\dfrac{(x+1)(\\sqrt{2x+7}+3)}{2}$\n\n**Step 3.** $x \\to 1$을 대입한다.\n$\\dfrac{2 \\times (\\sqrt{9}+3)}{2} = \\dfrac{2 \\times 6}{2} = 6$\n\n**∴ 답: ③ $6$**\n\n① $2$: $(x+1)$만 계산한 경우이다.\n② $4$: $\\sqrt{2x+7}+3 = 4$로 잘못 계산한 경우이다.\n④ $8$: 분모의 $2$를 빠뜨린 경우이다.\n⑤ $12$: 분모의 $2$로 나누지 않은 경우이다.\n\n**💡 포인트:** 유리화 시 분모의 계수 변화에 주의한다.",
    "difficulty": "lv3",
    "_qid": "R-0061",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{x^2+9}-3}{x^2}$의 값에 $6$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -3",
      "③ 1",
      "④ 2",
      "⑤ 11"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{x^2+a^2}-a$ 형태를 유리화하면 $\\frac{x^2}{\\sqrt{x^2+a^2}+a}$가 된다.\n\n**Step 1.** 유리화한다.\n$\\dfrac{\\sqrt{x^2+9}-3}{x^2} = \\dfrac{(x^2+9)-9}{x^2(\\sqrt{x^2+9}+3)} = \\dfrac{1}{\\sqrt{x^2+9}+3}$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$\\dfrac{1}{3+3} = \\dfrac{1}{6}$\n\n**Step 3.** $6$을 곱한다.\n$\\dfrac{1}{6} \\times 6 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\frac{\\sqrt{x^2+a^2}-a}{x^2} \\to \\frac{1}{2a}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0062",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{4+x}-\\sqrt{4-x}}{2x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식의 차를 유리화한다. 분자에 켤레식을 곱하면 $(4+x)-(4-x) = 2x$가 된다.\n\n**Step 1.** 분자를 유리화한다.\n$\\dfrac{(\\sqrt{4+x}-\\sqrt{4-x})(\\sqrt{4+x}+\\sqrt{4-x})}{2x(\\sqrt{4+x}+\\sqrt{4-x})} = \\dfrac{2x}{2x(\\sqrt{4+x}+\\sqrt{4-x})}$\n\n**Step 2.** $2x$를 약분한다.\n$= \\dfrac{1}{\\sqrt{4+x}+\\sqrt{4-x}}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{1}{\\sqrt{4}+\\sqrt{4}} = \\dfrac{1}{2+2} = \\dfrac{1}{4}$\n\n**∴ 답: ③ $\\dfrac{1}{4}$**\n\n① $\\dfrac{1}{16}$: 분모를 $16$으로 잘못 계산한 경우이다.\n② $\\dfrac{1}{8}$: 분모의 $2x$를 고려하지 못한 경우이다.\n④ $\\dfrac{1}{2}$: $\\sqrt{4}=2$만 계산한 경우이다.\n⑤ $1$: 유리화를 하지 않은 경우이다.\n\n**💡 포인트:** 유리화 후 약분이 깔끔하게 되는지 확인한다.",
    "difficulty": "lv2",
    "_qid": "R-0063",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin x}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1$은 삼각함수 극한의 가장 기본이 되는 공식이다. 이는 단위원에서 호의 길이와 사인값의 비가 $x \\to 0$에서 $1$로 수렴함을 의미한다. 조임 정리(sandwich theorem)로 증명된다.\n\n**Step 1.** 기본 극한 공식을 적용한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin x}{x} = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 분자 $\\sin 0 = 0$을 답한 경우이다.\n② $\\dfrac{1}{2}$: 다른 삼각함수 극한과 혼동한 경우이다.\n④ $2$: $\\frac{\\sin 2x}{x}$의 극한과 혼동한 경우이다.\n⑤ 존재하지 않는다: 이 극한은 확실히 존재한다.\n\n**💡 포인트:** $\\frac{\\sin x}{x} \\to 1$은 수학에서 가장 중요한 극한 공식 중 하나이다.",
    "difficulty": "lv1",
    "_qid": "R-0064",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan x}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -2",
      "③ -1",
      "④ 1",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\tan x = \\frac{\\sin x}{\\cos x}$이므로, $\\frac{\\tan x}{x} = \\frac{\\sin x}{x} \\cdot \\frac{1}{\\cos x}$로 변환한다. 각각의 극한이 알려져 있으므로 곱의 극한을 구한다.\n\n**Step 1.** $\\tan x$를 분해한다.\n$\\dfrac{\\tan x}{x} = \\dfrac{\\sin x}{x} \\cdot \\dfrac{1}{\\cos x}$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin x}{x} = 1$, $\\lim_{x \\to 0}\\dfrac{1}{\\cos x} = \\dfrac{1}{1} = 1$\n\n**Step 3.** 곱한다.\n$1 \\times 1 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\frac{\\tan x}{x} \\to 1$은 $\\frac{\\sin x}{x} \\to 1$에서 파생된다.",
    "difficulty": "lv1",
    "_qid": "R-0065",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 3x}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$\\dfrac{1}{3}$",
      "$9$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\sin ax}{x} = a \\cdot \\frac{\\sin ax}{ax}$로 변환한다. $ax \\to 0$이면 $\\frac{\\sin ax}{ax} \\to 1$이므로 결과는 $a$이다.\n\n**Step 1.** 계수를 맞춥니다.\n$\\dfrac{\\sin 3x}{x} = 3 \\cdot \\dfrac{\\sin 3x}{3x}$\n\n**Step 2.** $x \\to 0$이면 $3x \\to 0$이므로\n$3 \\cdot 1 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $\\frac{\\sin x}{x}$의 극한과 혼동한 경우이다.\n② $2$: 계수를 잘못 적용한 경우이다.\n④ $\\dfrac{1}{3}$: $\\frac{\\sin x}{3x}$의 극한과 혼동한 경우이다.\n⑤ $9$: $3^2$으로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\frac{\\sin ax}{bx} \\to \\frac{a}{b}$이다.",
    "difficulty": "lv1",
    "_qid": "R-0066",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 2x}{\\sin 5x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$ (as $x \\to 0$)이다. 이는 $\\frac{\\sin ax}{ax} \\to 1$과 $\\frac{bx}{\\sin bx} \\to 1$을 결합하면 얻어진다.\n\n**Step 1.** 비율을 변환한다.\n$\\dfrac{\\sin 2x}{\\sin 5x} = \\dfrac{\\sin 2x}{2x} \\cdot \\dfrac{5x}{\\sin 5x} \\cdot \\dfrac{2}{5}$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$1 \\cdot 1 \\cdot \\dfrac{2}{5} = \\dfrac{2}{5}$\n\n**∴ 답: ② $\\dfrac{2}{5}$**\n\n① $\\dfrac{1}{5}$: 분자의 계수 $2$를 빠뜨린 경우이다.\n③ $\\dfrac{5}{2}$: 분자와 분모를 바꾼 경우이다.\n④ $\\dfrac{1}{2}$: 분모의 계수 $5$를 빠뜨린 경우이다.\n⑤ $\\dfrac{3}{5}$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$는 삼각함수 극한의 핵심 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0067",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 4x}{\\sin 2x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -3",
      "③ 0",
      "④ 2",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$ 공식을 직접 적용한다.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{\\sin 4x}{\\sin 2x} \\to \\dfrac{4}{2} = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$를 바로 적용할 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0068",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan 3x}{2x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\tan ax}{bx} \\to \\frac{a}{b}$ (as $x \\to 0$)이다. 이는 $\\frac{\\tan ax}{ax} \\to 1$에서 유래한다.\n\n**Step 1.** 비율을 맞춥니다.\n$\\dfrac{\\tan 3x}{2x} = \\dfrac{3}{2} \\cdot \\dfrac{\\tan 3x}{3x}$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$\\dfrac{3}{2} \\cdot 1 = \\dfrac{3}{2}$\n\n**∴ 답: ③ $\\dfrac{3}{2}$**\n\n① $\\dfrac{1}{2}$: 분자의 계수 $3$을 빠뜨린 경우이다.\n② $1$: $\\frac{\\tan x}{x}$의 극한과 혼동한 경우이다.\n④ $2$: 분모 계수를 무시한 경우이다.\n⑤ $3$: 분모의 $2$를 빠뜨린 경우이다.\n\n**💡 포인트:** $\\frac{\\tan ax}{bx} \\to \\frac{a}{b}$는 $\\frac{\\sin ax}{bx} \\to \\frac{a}{b}$와 동일한 결과이다.",
    "difficulty": "lv2",
    "_qid": "R-0069",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 반각 공식 $1-\\cos x = 2\\sin^2\\frac{x}{2}$를 사용한다. 이를 통해 $\\frac{\\sin x}{x} \\to 1$ 공식으로 귀결시킵니다.\n\n**Step 1.** 반각 공식을 적용한다.\n$\\dfrac{1-\\cos x}{x^2} = \\dfrac{2\\sin^2\\frac{x}{2}}{x^2}$\n\n**Step 2.** 변형한다.\n$= \\dfrac{2\\sin^2\\frac{x}{2}}{4 \\cdot (\\frac{x}{2})^2} \\cdot \\dfrac{4}{4}$\n\n정리하면: $= \\dfrac{1}{2} \\cdot \\left(\\dfrac{\\sin\\frac{x}{2}}{\\frac{x}{2}}\\right)^2$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{1}{2} \\cdot 1^2 = \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $0$: $1-\\cos 0 = 0$을 분자에 대입한 경우이다.\n② $\\dfrac{1}{4}$: 반각 공식의 계수를 잘못 적용한 경우이다.\n④ $1$: $\\frac{\\sin x}{x}$의 극한과 혼동한 경우이다.\n⑤ $2$: 역수를 취한 경우이다.\n\n**💡 포인트:** $\\frac{1-\\cos x}{x^2} \\to \\frac{1}{2}$는 반드시 암기해야 하는 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0070",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x}{\\tan x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -4",
      "③ 1",
      "④ 2",
      "⑤ 11"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{x}{\\tan x}$는 $\\frac{\\tan x}{x}$의 역수이다. $\\frac{\\tan x}{x} \\to 1$이므로 역수도 $1$이다.\n\n**Step 1.** 변환한다.\n$\\dfrac{x}{\\tan x} = \\dfrac{x}{\\sin x} \\cdot \\cos x$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{x}{\\sin x} = 1$, $\\lim_{x \\to 0}\\cos x = 1$\n\n**Step 3.** 곱한다.\n$1 \\times 1 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\frac{x}{\\sin x} \\to 1$은 $\\frac{\\sin x}{x} \\to 1$의 역수 형태이다.",
    "difficulty": "lv1",
    "_qid": "R-0071",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin x \\cdot \\tan x}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 식을 분리하여 알려진 기본 극한 공식으로 변환한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{\\sin x \\cdot \\tan x}{x^2} = \\dfrac{\\sin x}{x} \\cdot \\dfrac{\\tan x}{x}$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin x}{x} = 1$, $\\lim_{x \\to 0}\\dfrac{\\tan x}{x} = 1$\n\n**Step 3.** 곱한다.\n$1 \\times 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 분자가 0이므로 전체도 0이라고 오해한 경우이다.\n② $\\dfrac{1}{2}$: $\\frac{1-\\cos x}{x^2}$의 극한과 혼동한 경우이다.\n④ $\\dfrac{3}{2}$: 계산 오류이다.\n⑤ $2$: 곱을 합으로 오해한 경우이다.\n\n**💡 포인트:** 여러 삼각함수가 곱해진 극한은 각각 분리하여 기본 공식을 적용한다.",
    "difficulty": "lv2",
    "_qid": "R-0072",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin^2 x}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\sin^2 x}{x} = \\frac{\\sin x}{x} \\cdot \\sin x$로 분리한다. 첫 번째 인수는 $1$로 수렴하고, 두 번째 인수는 $0$으로 수렴한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{\\sin^2 x}{x} = \\dfrac{\\sin x}{x} \\cdot \\sin x$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin x}{x} = 1$, $\\lim_{x \\to 0}\\sin x = 0$\n\n**Step 3.** 곱한다.\n$1 \\times 0 = 0$\n\n**∴ 답: ① $0$**\n\n② $\\dfrac{1}{2}$: $\\frac{1-\\cos x}{x}$의 극한과 혼동한 경우이다.\n③ $1$: $\\frac{\\sin x}{x}$의 극한과 혼동한 경우이다.\n④ $2$: 계산 오류이다.\n⑤ 존재하지 않는다: 극한값은 $0$으로 확실히 존재한다.\n\n**💡 포인트:** 분자의 차수가 분모보다 높으면 극한값은 $0$이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0073",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 5x}{\\sin 3x}$의 값에 $3$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$ 공식을 적용한다.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{\\sin 5x}{\\sin 3x} \\to \\dfrac{5}{3}$\n\n**Step 2.** $3$을 곱한다.\n$\\dfrac{5}{3} \\times 3 = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$를 바로 적용한다.",
    "difficulty": "lv2",
    "_qid": "R-0074",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\cos x - 1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\cos x - 1}{x} = -\\frac{1-\\cos x}{x^2} \\cdot x$로 변환한다. $\\frac{1-\\cos x}{x^2} \\to \\frac{1}{2}$이고 $x \\to 0$이므로 전체는 $0$이다.\n\n**Step 1.** 식을 변환한다.\n$\\dfrac{\\cos x - 1}{x} = -\\dfrac{1-\\cos x}{x^2} \\cdot x$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x^2} = \\dfrac{1}{2}$, $\\lim_{x \\to 0} x = 0$\n\n**Step 3.** 곱한다.\n$-\\dfrac{1}{2} \\cdot 0 = 0$\n\n**∴ 답: ③ $0$**\n\n① $-1$: $\\cos x$의 미분값 $-\\sin x$와 혼동한 경우이다.\n② $-\\dfrac{1}{2}$: $\\frac{1-\\cos x}{x^2} \\to \\frac{1}{2}$에서 $x$를 빼지 않은 경우이다.\n④ $\\dfrac{1}{2}$: 부호를 잘못 처리한 경우이다.\n⑤ $1$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{1-\\cos x}{x} \\to 0$이지만 $\\frac{1-\\cos x}{x^2} \\to \\frac{1}{2}$이다. 분모의 차수에 주의한다.",
    "difficulty": "lv2",
    "_qid": "R-0075",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(x^2)}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $t = x^2$으로 치환하면 $x \\to 0$일 때 $t \\to 0$이므로, $\\frac{\\sin t}{t} \\to 1$ 공식을 바로 적용할 수 있다.\n\n**Step 1.** $t = x^2$으로 치환한다. $x \\to 0$이면 $t \\to 0$이다.\n$\\dfrac{\\sin(x^2)}{x^2} = \\dfrac{\\sin t}{t}$\n\n**Step 2.** 기본 극한 공식을 적용한다.\n$\\lim_{t \\to 0}\\dfrac{\\sin t}{t} = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $\\sin(0) = 0$을 답한 경우이다.\n② $\\dfrac{1}{2}$: $\\frac{1-\\cos x}{x^2}$의 극한과 혼동한 경우이다.\n④ $2$: 계산 오류이다.\n⑤ 존재하지 않는다: 극한은 확실히 존재한다.\n\n**💡 포인트:** $\\frac{\\sin f(x)}{f(x)} \\to 1$ (단, $f(x) \\to 0$)은 치환의 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0076",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan 2x}{\\tan 3x}$의 값에 $3$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 2",
      "③ 5",
      "④ 6",
      "⑤ 12"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\tan ax}{\\tan bx} \\to \\frac{a}{b}$ (as $x \\to 0$)이다.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{\\tan 2x}{\\tan 3x} \\to \\dfrac{2}{3}$\n\n**Step 2.** $3$을 곱한다.\n$\\dfrac{2}{3} \\times 3 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\frac{\\tan ax}{\\tan bx} \\to \\frac{a}{b}$는 $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$와 같은 결과이다.",
    "difficulty": "lv2",
    "_qid": "R-0077",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1-\\cos 2x}{x\\sin x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 이배각 공식 $1-\\cos 2x = 2\\sin^2 x$를 사용하면 분자를 $\\sin x$로 변환할 수 있다.\n\n**Step 1.** 이배각 공식을 적용한다.\n$\\dfrac{1-\\cos 2x}{x\\sin x} = \\dfrac{2\\sin^2 x}{x\\sin x}$\n\n**Step 2.** $\\sin x$를 약분한다.\n$= \\dfrac{2\\sin x}{x}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$2 \\cdot \\dfrac{\\sin x}{x} \\to 2 \\cdot 1 = 2$\n\n**∴ 답: ② $2$**\n\n① $1$: $1-\\cos 2x = \\sin^2 x$로 잘못 적용한 경우이다.\n③ $3$: 이배각 공식의 계수를 잘못 적용한 경우이다.\n④ $4$: $1-\\cos 2x = 4\\sin^2 x$로 잘못 적용한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $1-\\cos 2x = 2\\sin^2 x$는 삼각함수 극한에서 매우 자주 사용된다.",
    "difficulty": "lv2",
    "_qid": "R-0078",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(\\sin x)}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 극한을 분리한다. $\\frac{\\sin(\\sin x)}{x} = \\frac{\\sin(\\sin x)}{\\sin x} \\cdot \\frac{\\sin x}{x}$로 분해하면 각각 알려진 극한이다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{\\sin(\\sin x)}{x} = \\dfrac{\\sin(\\sin x)}{\\sin x} \\cdot \\dfrac{\\sin x}{x}$\n\n**Step 2.** $t = \\sin x$로 놓으면 $x \\to 0$일 때 $t \\to 0$이므로\n$\\dfrac{\\sin t}{t} \\to 1$\n\n**Step 3.** $\\frac{\\sin x}{x} \\to 1$이므로\n$1 \\times 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $\\sin(\\sin 0) = 0$을 답한 경우이다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $2$: 중첩이라서 $2$배라고 오해한 경우이다.\n⑤ 존재하지 않는다: 극한은 확실히 존재한다.\n\n**💡 포인트:** $\\frac{\\sin(f(x))}{f(x)} \\to 1$ (단, $f(x) \\to 0$)을 활용한다.",
    "difficulty": "lv3",
    "_qid": "R-0079",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 3x+\\sin 5x}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 8",
      "③ 11",
      "④ 12",
      "⑤ 13"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 극한의 합 법칙에 의해 각 항의 극한을 따로 구하여 더한다. $\\frac{\\sin ax}{x} \\to a$이다.\n\n**Step 1.** 항을 분리한다.\n$\\dfrac{\\sin 3x}{x} + \\dfrac{\\sin 5x}{x}$\n\n**Step 2.** 각각의 극한을 구한다.\n$\\dfrac{\\sin 3x}{x} \\to 3$, $\\dfrac{\\sin 5x}{x} \\to 5$\n\n**Step 3.** 더한다.\n$3 + 5 = 8$\n\n**∴ 답: $8$**\n\n**💡 포인트:** $\\frac{\\sin ax + \\sin bx}{x} \\to a + b$이다.",
    "difficulty": "lv2",
    "_qid": "R-0080",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan x-\\sin x}{x^3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\tan x - \\sin x = \\sin x(\\frac{1}{\\cos x} - 1) = \\frac{\\sin x(1-\\cos x)}{\\cos x}$로 변환한다.\n\n**Step 1.** 식을 변환한다.\n$\\dfrac{\\tan x - \\sin x}{x^3} = \\dfrac{\\sin x(1-\\cos x)}{x^3 \\cos x}$\n\n**Step 2.** 분리한다.\n$= \\dfrac{\\sin x}{x} \\cdot \\dfrac{1-\\cos x}{x^2} \\cdot \\dfrac{1}{\\cos x}$\n\n**Step 3.** 각 극한을 구한다.\n$1 \\cdot \\dfrac{1}{2} \\cdot 1 = \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $0$: 분자가 0이므로 전체도 0이라고 판단한 경우이다.\n② $\\dfrac{1}{4}$: $\\frac{1-\\cos x}{x^2}$을 $\\frac{1}{4}$로 잘못 구한 경우이다.\n④ $1$: $\\frac{1}{\\cos x}$ 항을 $2$로 잘못 계산한 경우이다.\n⑤ $2$: 역수를 취한 경우이다.\n\n**💡 포인트:** 삼각함수 극한의 결합에서는 기본 공식들로 분리하여 계산한다.",
    "difficulty": "lv3",
    "_qid": "R-0081",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x+\\sin x}{2x}$의 값에 $4$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 1",
      "③ 4",
      "④ 6",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 식을 분리하여 각 항의 극한을 구한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{x+\\sin x}{2x} = \\dfrac{1}{2} + \\dfrac{\\sin x}{2x} = \\dfrac{1}{2} + \\dfrac{1}{2} \\cdot \\dfrac{\\sin x}{x}$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$\\dfrac{1}{2} + \\dfrac{1}{2} \\cdot 1 = 1$\n\n**Step 3.** $4$를 곱한다.\n$1 \\times 4 = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** $\\frac{x+\\sin x}{x} \\to 2$이므로, $\\frac{x+\\sin x}{2x} \\to 1$이다.",
    "difficulty": "lv1",
    "_qid": "R-0082",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^x-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$e$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\frac{e^x-1}{x} = 1$은 지수함수 극한의 기본 공식이다. 이는 $f(x) = e^x$의 $x = 0$에서의 미분계수 $f'(0) = e^0 = 1$과 같다.\n\n**Step 1.** 기본 극한 공식을 적용한다.\n$\\lim_{x \\to 0}\\dfrac{e^x-1}{x} = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $e^0-1 = 0$을 분자에 대입한 경우이다.\n② $\\dfrac{1}{2}$: 다른 극한과 혼동한 경우이다.\n④ $e$: $e^1 = e$와 혼동한 경우이다.\n⑤ $2$: $\\frac{e^{2x}-1}{x}$의 극한과 혼동한 경우이다.\n\n**💡 포인트:** $\\frac{e^x-1}{x} \\to 1$은 $\\frac{\\sin x}{x} \\to 1$과 함께 가장 기본적인 극한 공식이다.",
    "difficulty": "lv1",
    "_qid": "R-0083",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{3x}-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$e$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{e^{ax}-1}{x} = a \\cdot \\frac{e^{ax}-1}{ax}$로 변환한다. $ax \\to 0$이면 $\\frac{e^{ax}-1}{ax} \\to 1$이므로 결과는 $a$이다.\n\n**Step 1.** 계수를 맞춥니다.\n$\\dfrac{e^{3x}-1}{x} = 3 \\cdot \\dfrac{e^{3x}-1}{3x}$\n\n**Step 2.** $x \\to 0$이면 $3x \\to 0$이므로\n$3 \\cdot 1 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $\\frac{e^x-1}{x}$의 극한과 혼동한 경우이다.\n② $2$: 계수를 잘못 적용한 경우이다.\n④ $e$: $e^1$와 혼동한 경우이다.\n⑤ $\\dfrac{1}{3}$: $\\frac{e^x-1}{3x}$의 극한과 혼동한 경우이다.\n\n**💡 포인트:** $\\frac{e^{ax}-1}{bx} \\to \\frac{a}{b}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0084",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{2x}-1}{\\sin 3x}$의 값에 $3$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 2",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{e^{ax}-1}{\\sin bx} = \\frac{e^{ax}-1}{ax} \\cdot \\frac{bx}{\\sin bx} \\cdot \\frac{a}{b}$로 변환한다.\n\n**Step 1.** 식을 변환한다.\n$\\dfrac{e^{2x}-1}{\\sin 3x} = \\dfrac{e^{2x}-1}{2x} \\cdot \\dfrac{3x}{\\sin 3x} \\cdot \\dfrac{2}{3}$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$1 \\cdot 1 \\cdot \\dfrac{2}{3} = \\dfrac{2}{3}$\n\n**Step 3.** $3$을 곱한다.\n$\\dfrac{2}{3} \\times 3 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\frac{e^{ax}-1}{\\sin bx} \\to \\frac{a}{b}$이다.",
    "difficulty": "lv3",
    "_qid": "R-0085",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\ln(1+x)}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$e$",
      "$\\dfrac{1}{e}$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\frac{\\ln(1+x)}{x} = 1$은 로그함수 극한의 기본 공식이다. 이는 $f(x) = \\ln(1+x)$의 $x = 0$에서의 미분계수 $f'(0) = 1$과 같다.\n\n**Step 1.** 기본 극한 공식을 적용한다.\n$\\lim_{x \\to 0}\\dfrac{\\ln(1+x)}{x} = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $\\ln(1) = 0$을 분자에 대입한 경우이다.\n② $\\dfrac{1}{2}$: 다른 극한과 혼동한 경우이다.\n④ $e$: $e$의 정의와 혼동한 경우이다.\n⑤ $\\dfrac{1}{e}$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{\\ln(1+x)}{x} \\to 1$, $\\frac{e^x-1}{x} \\to 1$, $\\frac{\\sin x}{x} \\to 1$은 3대 기본 극한 공식이다.",
    "difficulty": "lv1",
    "_qid": "R-0086",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\ln(1+3x)}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$\\dfrac{1}{3}$",
      "$e$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\ln(1+ax)}{x} = a \\cdot \\frac{\\ln(1+ax)}{ax}$로 변환한다. $ax \\to 0$이면 $\\frac{\\ln(1+ax)}{ax} \\to 1$이다.\n\n**Step 1.** 계수를 맞춥니다.\n$\\dfrac{\\ln(1+3x)}{x} = 3 \\cdot \\dfrac{\\ln(1+3x)}{3x}$\n\n**Step 2.** $x \\to 0$이면 $3x \\to 0$이므로\n$3 \\cdot 1 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $\\frac{\\ln(1+x)}{x}$의 극한과 혼동한 경우이다.\n② $2$: 계수를 잘못 적용한 경우이다.\n④ $\\dfrac{1}{3}$: $\\frac{\\ln(1+x)}{3x}$의 극한과 혼동한 경우이다.\n⑤ $e$: $e$의 정의와 혼동한 경우이다.\n\n**💡 포인트:** $\\frac{\\ln(1+ax)}{bx} \\to \\frac{a}{b}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0087",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^x-1}{\\sin x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -3",
      "③ 0",
      "④ 1",
      "⑤ 3"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{e^x-1}{\\sin x} = \\frac{e^x-1}{x} \\cdot \\frac{x}{\\sin x}$로 변환한다. 각각 $1$로 수렴한다.\n\n**Step 1.** 식을 변환한다.\n$\\dfrac{e^x-1}{\\sin x} = \\dfrac{e^x-1}{x} \\cdot \\dfrac{x}{\\sin x}$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{e^x-1}{x} = 1$, $\\lim_{x \\to 0}\\dfrac{x}{\\sin x} = 1$\n\n**Step 3.** 곱한다.\n$1 \\times 1 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\frac{e^x-1}{\\sin x} \\to 1$은 두 기본 공식의 결합이다.",
    "difficulty": "lv2",
    "_qid": "R-0088",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{2x}-e^{-2x}}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $e^{2x}-e^{-2x}$를 $(e^{2x}-1) + (1-e^{-2x})$로 분리한다. 각각의 극한을 따로 구한다.\n\n**Step 1.** 분리한다.\n$\\dfrac{e^{2x}-e^{-2x}}{x} = \\dfrac{e^{2x}-1}{x} + \\dfrac{1-e^{-2x}}{x}$\n\n**Step 2.** 각각의 극한을 구한다.\n$\\dfrac{e^{2x}-1}{x} \\to 2$\n$\\dfrac{1-e^{-2x}}{x} = \\dfrac{e^{-2x}(e^{2x}-1)}{x} \\cdot \\frac{1}{e^{-2x}} \\to 2$ (또는 직접: $\\frac{1-e^{-2x}}{-2x} \\cdot (-2) \\to 1 \\cdot 2 = 2$)\n\n**Step 3.** 더한다.\n$2 + 2 = 4$\n\n**∴ 답: ④ $4$**\n\n① $1$: 한 항만 계산한 경우이다.\n② $2$: $e^{2x}-1$의 극한만 구한 경우이다.\n③ $3$: 두 번째 항의 극한을 $1$로 잘못 구한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{e^{ax}-e^{-ax}}{x} \\to 2a$이다.",
    "difficulty": "lv3",
    "_qid": "R-0089",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin^2 x}{1-\\cos x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sin^2 x = 1 - \\cos^2 x = (1-\\cos x)(1+\\cos x)$를 이용한다.\n\n**Step 1.** 분자를 변환한다.\n$\\dfrac{\\sin^2 x}{1-\\cos x} = \\dfrac{(1-\\cos x)(1+\\cos x)}{1-\\cos x}$\n\n**Step 2.** $(1-\\cos x)$를 약분한다.\n$= 1 + \\cos x$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$1 + 1 = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: $\\sin^2(0) = 0$을 답한 경우이다.\n② $1$: $\\cos 0 = 1$만 계산한 경우이다.\n④ $4$: $(1+\\cos x)^2$으로 잘못 계산한 경우이다.\n⑤ 존재하지 않는다: 약분으로 해결되므로 극한이 존재한다.\n\n**💡 포인트:** $\\sin^2 x = (1-\\cos x)(1+\\cos x)$를 활용하면 $1-\\cos x$가 약분된다.",
    "difficulty": "lv2",
    "_qid": "R-0090",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{5x}-e^{3x}}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -1",
      "③ 2",
      "④ 6",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $e^{5x}-e^{3x} = (e^{5x}-1) - (e^{3x}-1)$로 분리한다.\n\n**Step 1.** 분리한다.\n$\\dfrac{e^{5x}-e^{3x}}{x} = \\dfrac{e^{5x}-1}{x} - \\dfrac{e^{3x}-1}{x}$\n\n**Step 2.** 각각의 극한을 구한다.\n$\\dfrac{e^{5x}-1}{x} \\to 5$, $\\dfrac{e^{3x}-1}{x} \\to 3$\n\n**Step 3.** 빼준다.\n$5 - 3 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\frac{e^{ax}-e^{bx}}{x} \\to a - b$이다.",
    "difficulty": "lv2",
    "_qid": "R-0091",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\left(\\dfrac{\\sin 3x}{x}\\right)^2$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$3$",
      "$6$",
      "$9$",
      "$27$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 극한의 거듭제곱 법칙을 적용한다. $\\left(\\lim f(x)\\right)^n = \\lim \\left(f(x)\\right)^n$이다.\n\n**Step 1.** 안쪽 극한을 먼저 구한다.\n$\\dfrac{\\sin 3x}{x} \\to 3$\n\n**Step 2.** 제곱한다.\n$3^2 = 9$\n\n**∴ 답: ④ $9$**\n\n① $1$: $\\frac{\\sin x}{x} \\to 1$과 혼동한 경우이다.\n② $3$: 제곱을 하지 않은 경우이다.\n③ $6$: $2 \\times 3$으로 잘못 계산한 경우이다.\n⑤ $27$: $3^3$으로 잘못 계산한 경우이다.\n\n**💡 포인트:** 극한이 수렴하면 거듭제곱을 밖으로 뺄 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0092",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{\\sin x}-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$e$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 극한을 분리한다. $\\frac{e^{\\sin x}-1}{x} = \\frac{e^{\\sin x}-1}{\\sin x} \\cdot \\frac{\\sin x}{x}$로 분해한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{e^{\\sin x}-1}{x} = \\dfrac{e^{\\sin x}-1}{\\sin x} \\cdot \\dfrac{\\sin x}{x}$\n\n**Step 2.** $t = \\sin x$로 놓으면 $x \\to 0$일 때 $t \\to 0$이므로\n$\\dfrac{e^t - 1}{t} \\to 1$\n\n**Step 3.** $\\frac{\\sin x}{x} \\to 1$이므로\n$1 \\times 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $e^0-1 = 0$을 답한 경우이다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $e$: $e^1$을 답한 경우이다.\n⑤ $2$: 합성의 미분과 혼동한 경우이다.\n\n**💡 포인트:** $\\frac{e^{f(x)}-1}{f(x)} \\to 1$ (단, $f(x) \\to 0$)을 활용한다.",
    "difficulty": "lv3",
    "_qid": "R-0093",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{2^x-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$\\ln 2$",
      "$\\log_2 e$",
      "$2$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $2^x = e^{x\\ln 2}$이므로 $\\frac{2^x-1}{x} = \\frac{e^{x\\ln 2}-1}{x} = \\ln 2 \\cdot \\frac{e^{x\\ln 2}-1}{x\\ln 2}$이다.\n\n**Step 1.** $2^x = e^{x\\ln 2}$로 변환한다.\n$\\dfrac{2^x-1}{x} = \\dfrac{e^{x\\ln 2}-1}{x}$\n\n**Step 2.** 계수를 맞춥니다.\n$= \\ln 2 \\cdot \\dfrac{e^{x\\ln 2}-1}{x\\ln 2}$\n\n**Step 3.** $x \\to 0$이면 $x\\ln 2 \\to 0$이므로\n$\\ln 2 \\cdot 1 = \\ln 2$\n\n**∴ 답: ② $\\ln 2$**\n\n① $1$: $\\frac{e^x-1}{x} \\to 1$과 혼동한 경우이다.\n③ $\\log_2 e$: $\\ln 2$의 역수와 혼동한 경우이다.\n④ $2$: 밑 $2$를 답한 경우이다.\n⑤ $\\dfrac{1}{2}$: 계산 오류이다.\n\n**💡 포인트:** $\\frac{a^x-1}{x} \\to \\ln a$는 일반 지수함수의 기본 극한 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0094",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\ln(1+2x)}{\\sin 4x}$의 값에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 1",
      "④ 2",
      "⑤ 3"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\frac{\\ln(1+ax)}{\\sin bx} = \\frac{\\ln(1+ax)}{ax} \\cdot \\frac{bx}{\\sin bx} \\cdot \\frac{a}{b}$로 변환한다.\n\n**Step 1.** 변환한다.\n$\\dfrac{\\ln(1+2x)}{\\sin 4x} = \\dfrac{\\ln(1+2x)}{2x} \\cdot \\dfrac{4x}{\\sin 4x} \\cdot \\dfrac{2}{4}$\n\n**Step 2.** $x \\to 0$을 대입한다.\n$1 \\cdot 1 \\cdot \\dfrac{1}{2} = \\dfrac{1}{2}$\n\n**Step 3.** $2$를 곱한다.\n$\\dfrac{1}{2} \\times 2 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\frac{\\ln(1+ax)}{\\sin bx} \\to \\frac{a}{b}$이다.",
    "difficulty": "lv3",
    "_qid": "R-0095",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin x-x}{x^3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{6}$",
      "$-\\dfrac{1}{3}$",
      "$0$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 테일러 전개를 사용한다. $\\sin x = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\cdots$이므로 $\\sin x - x = -\\frac{x^3}{6} + \\cdots$이다.\n\n**Step 1.** 테일러 전개를 적용한다.\n$\\sin x - x = -\\dfrac{x^3}{6} + \\dfrac{x^5}{120} - \\cdots$\n\n**Step 2.** $x^3$으로 나눕니다.\n$\\dfrac{\\sin x - x}{x^3} = -\\dfrac{1}{6} + \\dfrac{x^2}{120} - \\cdots$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\to -\\dfrac{1}{6}$\n\n**∴ 답: ① $-\\dfrac{1}{6}$**\n\n② $-\\dfrac{1}{3}$: 테일러 전개의 계수를 잘못 기억한 경우이다.\n③ $0$: $\\sin x \\approx x$로만 근사한 경우이다.\n④ $\\dfrac{1}{6}$: 부호를 잘못 처리한 경우이다.\n⑤ $\\dfrac{1}{3}$: 계수와 부호 모두 잘못된 경우이다.\n\n**💡 포인트:** $\\frac{\\sin x - x}{x^3} \\to -\\frac{1}{6}$은 테일러 급수에서 유래하는 중요한 극한이다.",
    "difficulty": "lv4",
    "_qid": "R-0096",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x^2}\\cdot\\dfrac{x}{\\sin x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 각 인수의 극한을 따로 구하여 곱한다. 두 기본 극한 공식을 결합한 문제이다.\n\n**Step 1.** 각 인수의 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x^2} = \\dfrac{1}{2}$\n$\\lim_{x \\to 0}\\dfrac{x}{\\sin x} = 1$\n\n**Step 2.** 곱한다.\n$\\dfrac{1}{2} \\times 1 = \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $0$: $\\frac{1-\\cos 0}{0}$을 $0$으로 계산한 경우이다.\n② $\\dfrac{1}{4}$: $\\frac{1-\\cos x}{x^2}$을 $\\frac{1}{4}$로 잘못 구한 경우이다.\n④ $1$: $\\frac{x}{\\sin x}$의 값만 답한 경우이다.\n⑤ $2$: 역수를 취한 경우이다.\n\n**💡 포인트:** 기본 극한 공식들을 조합하여 복합 극한을 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0097",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{3x+1}{x+2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$\\dfrac{1}{2}$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수 $\\frac{ax+b}{cx+d}$에서 $x \\to \\infty$일 때, 분자·분모의 최고차항의 계수비가 극한값이다. 분자·분모를 $x$로 나누어 계산한다.\n\n**Step 1.** 분자·분모를 $x$로 나눕니다.\n$\\dfrac{3x+1}{x+2} = \\dfrac{3+\\frac{1}{x}}{1+\\frac{2}{x}}$\n\n**Step 2.** $x \\to \\infty$이면 $\\frac{1}{x} \\to 0$, $\\frac{2}{x} \\to 0$이므로\n$\\dfrac{3+0}{1+0} = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: 분자·분모의 상수항만 비교한 경우이다.\n② $2$: 계수를 잘못 읽은 경우이다.\n④ $\\dfrac{1}{2}$: 분모의 상수항을 분자의 계수로 나눈 경우이다.\n⑤ $\\infty$: 분자·분모의 차수가 같으면 발산하지 않는다.\n\n**💡 포인트:** 분자·분모의 차수가 같으면 극한값은 최고차 계수의 비이다.",
    "difficulty": "lv1",
    "_qid": "R-0098",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{5x^2+3x}{2x^2-1}$의 값에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 4",
      "③ 5",
      "④ 7",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자·분모의 최고차항의 차수가 같으면($x^2$), 극한값은 최고차 계수의 비이다.\n\n**Step 1.** 최고차 계수의 비를 구한다.\n$\\dfrac{5x^2+3x}{2x^2-1} \\to \\dfrac{5}{2}$\n\n**Step 2.** $2$를 곱한다.\n$\\dfrac{5}{2} \\times 2 = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** 분자·분모의 차수가 같으면 최고차 계수비가 극한값이다.",
    "difficulty": "lv1",
    "_qid": "R-0099",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{x^2+1}{x^3+1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$\\infty$",
      "$-1$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분모의 차수가 분자의 차수보다 크면 극한값은 $0$이다. 분자는 $x^2$ (2차), 분모는 $x^3$ (3차)이므로 분모가 훨씬 빨리 증가한다.\n\n**Step 1.** 분자·분모를 $x^3$ (최고차)으로 나눕니다.\n$\\dfrac{x^2+1}{x^3+1} = \\dfrac{\\frac{1}{x}+\\frac{1}{x^3}}{1+\\frac{1}{x^3}}$\n\n**Step 2.** $x \\to \\infty$이면 $\\frac{1}{x} \\to 0$, $\\frac{1}{x^3} \\to 0$이므로\n$\\dfrac{0+0}{1+0} = 0$\n\n**∴ 답: ① $0$**\n\n② $1$: 계수비를 $1$로 잘못 계산한 경우이다.\n③ $\\infty$: 분자 차수 > 분모 차수인 경우와 혼동한 것이다.\n④ $-1$: 부호 오류이다.\n⑤ $\\dfrac{1}{2}$: 계산 오류이다.\n\n**💡 포인트:** (분자 차수) < (분모 차수)이면 $\\to 0$, 같으면 계수비, 크면 $\\to \\pm\\infty$이다.",
    "difficulty": "lv1",
    "_qid": "R-0100",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{2x^3-x+1}{3x^2+5}$에 대한 설명으로 옳은 것은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{2}$",
      "$\\infty$",
      "$-\\infty$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수 $\\dfrac{P(x)}{Q(x)}$에서 $x \\to \\infty$일 때, 분자의 최고차항 차수가 분모의 최고차항 차수보다 크면 극한값은 $\\pm\\infty$이다. 분자 차수 = 분모 차수이면 최고차항의 계수비가 극한값이 되고, 분자 차수 < 분모 차수이면 극한값은 $0$이다.\n\n**Step 1.** 분자와 분모의 최고차항 차수를 비교한다.\n분자: $2x^3$ (3차), 분모: $3x^2$ (2차)\n분자 차수($3$) > 분모 차수($2$)\n\n**Step 2.** 분자 차수가 분모 차수보다 크므로 $x \\to \\infty$일 때 식의 값은 $\\infty$로 발산한다.\n$\\dfrac{2x^3-x+1}{3x^2+5} = \\dfrac{x^2(2-\\frac{1}{x^2}+\\frac{1}{x^3})}{x^2(3+\\frac{5}{x^2})} \\cdot x \\to \\dfrac{2}{3} \\cdot x \\to \\infty$\n\n**∴ 답: ④ $\\infty$**\n\n① $0$: 분자 차수가 분모 차수보다 작을 때의 결과이다.\n② $\\dfrac{2}{3}$: 분자 차수와 분모 차수가 같다고 착각한 경우이다.\n③ $\\dfrac{3}{2}$: 계수비를 뒤집어 구한 경우이다.\n⑤ $-\\infty$: 최고차 계수가 모두 양수이므로 $+\\infty$가 맞다.\n\n**💡 포인트:** 유리함수의 극한에서 가장 먼저 분자·분모의 최고차항 차수를 비교하는 것이 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0101",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{4x^2-3x+2}{2x^2+x-1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 2",
      "③ 3",
      "④ 5",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수에서 분자와 분모의 최고차항 차수가 같을 때, $x \\to \\infty$에서의 극한값은 최고차항의 계수비이다. 이는 $x^n$으로 분자·분모를 나누면 나머지 항이 모두 $0$으로 수렴하기 때문이다.\n\n**Step 1.** 분자·분모를 최고차항 $x^2$으로 나눕니다.\n$\\dfrac{4x^2-3x+2}{2x^2+x-1} = \\dfrac{4-\\frac{3}{x}+\\frac{2}{x^2}}{2+\\frac{1}{x}-\\frac{1}{x^2}}$\n\n**Step 2.** $x \\to \\infty$이면 $\\dfrac{1}{x}, \\dfrac{1}{x^2} \\to 0$이므로\n$\\to \\dfrac{4-0+0}{2+0-0} = \\dfrac{4}{2} = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** 분자·분모 차수가 같으면 최고차항 계수비가 답이다. $\\dfrac{4}{2} = 2$",
    "difficulty": "lv1",
    "_qid": "R-0102",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+3x}-x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$3$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\infty - \\infty$ 부정형은 유리화(conjugate)를 통해 해결한다. $\\sqrt{A}-B$ 꼴에서 $\\dfrac{(\\sqrt{A}-B)(\\sqrt{A}+B)}{\\sqrt{A}+B} = \\dfrac{A-B^2}{\\sqrt{A}+B}$로 변환한다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{x^2+3x}-x = \\dfrac{(x^2+3x)-x^2}{\\sqrt{x^2+3x}+x} = \\dfrac{3x}{\\sqrt{x^2+3x}+x}$\n\n**Step 2.** 분자·분모를 $x$로 나눕니다 ($x > 0$).\n$= \\dfrac{3}{\\sqrt{1+\\frac{3}{x}}+1}$\n\n**Step 3.** $x \\to \\infty$이면 $\\dfrac{3}{x} \\to 0$이므로\n$\\to \\dfrac{3}{\\sqrt{1}+1} = \\dfrac{3}{2}$\n\n**∴ 답: ④ $\\dfrac{3}{2}$**\n\n① $0$: 유리화를 하지 않고 $\\sqrt{x^2} = x$로만 계산한 경우이다.\n② $\\dfrac{1}{2}$: 분자의 $3x$에서 계수를 $1$로 착각한 경우이다.\n③ $1$: 분모를 $3$으로 나눈 경우이다.\n⑤ $3$: 분모의 $+x$ 부분을 빠뜨린 경우이다.\n\n**💡 포인트:** $\\sqrt{x^2+ax}-x$ 꼴의 극한값은 $\\dfrac{a}{2}$이다. 이 공식은 유리화 후 $x$로 나누면 자연스럽게 유도된다.",
    "difficulty": "lv2",
    "_qid": "R-0103",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+x}-x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{x^2+ax}-x$ 꼴에서 $x \\to \\infty$일 때 극한값은 $\\dfrac{a}{2}$이다. 이는 유리화 후 분자·분모를 $x$로 나누면 유도된다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{x^2+x}-x = \\dfrac{(x^2+x)-x^2}{\\sqrt{x^2+x}+x} = \\dfrac{x}{\\sqrt{x^2+x}+x}$\n\n**Step 2.** 분자·분모를 $x$로 나눕니다.\n$= \\dfrac{1}{\\sqrt{1+\\frac{1}{x}}+1} \\to \\dfrac{1}{1+1} = \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $0$: $\\sqrt{x^2+x} \\approx x$로만 근사한 경우이다.\n② $\\dfrac{1}{4}$: 분모를 $4$로 잘못 계산한 경우이다.\n④ $1$: 분모에서 $+1$을 누락한 경우이다.\n⑤ $2$: 분자·분모를 바꿔 계산한 경우이다.\n\n**💡 포인트:** $\\sqrt{x^2+ax}-x \\to \\dfrac{a}{2}$ 공식을 활용하면 $a=1$이므로 답은 $\\dfrac{1}{2}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0104",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+4x}-x)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 2",
      "④ 4",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{x^2+ax}-x$ 꼴에서 유리화하면 $\\dfrac{ax}{\\sqrt{x^2+ax}+x}$이 되고, $x \\to \\infty$일 때 극한값은 $\\dfrac{a}{2}$이다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{x^2+4x}-x = \\dfrac{4x}{\\sqrt{x^2+4x}+x}$\n\n**Step 2.** $x$로 나눕니다.\n$= \\dfrac{4}{\\sqrt{1+\\frac{4}{x}}+1} \\to \\dfrac{4}{2} = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $a=4$이므로 $\\dfrac{a}{2} = \\dfrac{4}{2} = 2$이다.",
    "difficulty": "lv2",
    "_qid": "R-0105",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to -\\infty}\\dfrac{3x+1}{x-2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x \\to -\\infty$에서도 유리함수의 극한은 최고차항의 계수비로 결정된다. 분자·분모의 차수가 같으면 $x \\to +\\infty$든 $x \\to -\\infty$든 계수비가 같다.\n\n**Step 1.** 분자·분모를 $x$로 나눕니다.\n$\\dfrac{3x+1}{x-2} = \\dfrac{3+\\frac{1}{x}}{1-\\frac{2}{x}}$\n\n**Step 2.** $x \\to -\\infty$이면 $\\dfrac{1}{x}, \\dfrac{2}{x} \\to 0$이므로\n$\\to \\dfrac{3}{1} = 3$\n\n**∴ 답: ④ $3$**\n\n① $-3$: $x \\to -\\infty$에서 부호가 바뀐다고 착각한 경우이다.\n② $-1$: 잘못된 계산이다.\n③ $1$: 분자·분모의 계수를 같다고 본 경우이다.\n⑤ $-\\dfrac{1}{2}$: 상수항끼리 비교한 경우이다.\n\n**💡 포인트:** 분자·분모의 최고차항 차수가 같으면 $x \\to \\pm\\infty$ 모두 계수비가 극한값이다. $x \\to -\\infty$라고 해서 부호가 바뀌지 않는다.",
    "difficulty": "lv1",
    "_qid": "R-0106",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{\\sqrt{4x^2+1}}{x+1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리함수와 다항함수의 비에서 $x \\to \\infty$일 때, $\\sqrt{ax^2+b} \\approx \\sqrt{a} \\cdot |x|$로 근사한다. $x > 0$이면 $|x| = x$이다.\n\n**Step 1.** 분자에서 $x$를 꺼냅니다 ($x > 0$이므로 $\\sqrt{x^2} = x$).\n$\\dfrac{\\sqrt{4x^2+1}}{x+1} = \\dfrac{x\\sqrt{4+\\frac{1}{x^2}}}{x(1+\\frac{1}{x})} = \\dfrac{\\sqrt{4+\\frac{1}{x^2}}}{1+\\frac{1}{x}}$\n\n**Step 2.** $x \\to \\infty$이면\n$\\to \\dfrac{\\sqrt{4}}{1} = \\dfrac{2}{1} = 2$\n\n**∴ 답: ② $2$**\n\n① $1$: $\\sqrt{4}$를 $1$로 잘못 계산한 경우이다.\n③ $3$: 계산 오류이다.\n④ $4$: $\\sqrt{4x^2} = 4x$로 잘못 계산한 경우이다.\n⑤ $\\dfrac{1}{2}$: 분자·분모를 바꿔 계산한 경우이다.\n\n**💡 포인트:** $\\sqrt{ax^2+\\cdots}$에서 $x > 0$일 때 $\\sqrt{a} \\cdot x$를 꺼내고, 나머지는 $0$으로 수렴시킵니다.",
    "difficulty": "lv2",
    "_qid": "R-0107",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+6x+1}-x)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 3",
      "④ 4",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{x^2+ax+b}-x$ 꼴에서 유리화하면 일차항 $ax$만 극한에 영향을 주고, 상수항은 무시된다. 결과는 $\\dfrac{a}{2}$이다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{x^2+6x+1}-x = \\dfrac{(x^2+6x+1)-x^2}{\\sqrt{x^2+6x+1}+x} = \\dfrac{6x+1}{\\sqrt{x^2+6x+1}+x}$\n\n**Step 2.** $x$로 나눕니다.\n$= \\dfrac{6+\\frac{1}{x}}{\\sqrt{1+\\frac{6}{x}+\\frac{1}{x^2}}+1} \\to \\dfrac{6}{2} = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** $\\sqrt{x^2+ax+b}-x$의 극한값은 상수항 $b$에 무관하게 항상 $\\dfrac{a}{2}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0108",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{\\sqrt{9x^2+1}-\\sqrt{4x^2+1}}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$\\dfrac{5}{2}$",
      "$5$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x > 0$일 때 $\\sqrt{ax^2+b} \\approx \\sqrt{a} \\cdot x$이므로, $\\sqrt{9x^2+1} - \\sqrt{4x^2+1} \\approx 3x - 2x = x$로 근사된다. 이를 $x$로 나누면 $1$이 된다.\n\n**Step 1.** 분자에서 각 제곱근을 근사한다.\n$\\sqrt{9x^2+1} = x\\sqrt{9+\\frac{1}{x^2}}$, $\\sqrt{4x^2+1} = x\\sqrt{4+\\frac{1}{x^2}}$\n\n**Step 2.** 분자·분모를 $x$로 나눕니다.\n$\\dfrac{\\sqrt{9+\\frac{1}{x^2}}-\\sqrt{4+\\frac{1}{x^2}}}{1} \\to \\sqrt{9}-\\sqrt{4} = 3-2 = 1$\n\n**∴ 답: ② $1$**\n\n① $0$: 두 제곱근이 상쇄된다고 착각한 경우이다.\n③ $\\dfrac{5}{2}$: $\\dfrac{9-4}{2} = \\dfrac{5}{2}$로 잘못 계산한 경우이다.\n④ $5$: $9-4=5$로만 계산한 경우이다.\n⑤ $\\dfrac{1}{5}$: 역수를 취한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\sqrt{ax^2+\\cdots}-\\sqrt{bx^2+\\cdots}}{x}$의 극한값은 $\\sqrt{a}-\\sqrt{b}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0109",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to -\\infty}(\\sqrt{x^2+2x}+x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$-1$",
      "$1$",
      "$-2$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x \\to -\\infty$에서는 $x < 0$이므로 $\\sqrt{x^2} = |x| = -x$이다. 따라서 $\\sqrt{x^2+2x} \\approx -x$이고, $\\sqrt{x^2+2x}+x \\approx -x+x = 0$으로 부정형이 된다. 유리화로 해결한다.\n\n**Step 1.** 유리화한다. ($\\sqrt{x^2+2x}-x$를 곱하고 나눕니다.)\n$\\sqrt{x^2+2x}+x = \\dfrac{(x^2+2x)-x^2}{\\sqrt{x^2+2x}-x} = \\dfrac{2x}{\\sqrt{x^2+2x}-x}$\n\n**Step 2.** $x < 0$이므로 $x = -|x|$로 놓으면, $\\sqrt{x^2+2x} = |x|\\sqrt{1+\\frac{2}{x}}$.\n분자·분모를 $|x| = -x$로 나누면:\n$= \\dfrac{\\frac{2x}{-x}}{\\frac{\\sqrt{x^2+2x}}{-x}-\\frac{x}{-x}} = \\dfrac{-2}{\\sqrt{1+\\frac{2}{x}}+1}$\n\n**Step 3.** $x \\to -\\infty$이면 $\\dfrac{2}{x} \\to 0$이므로\n$\\to \\dfrac{-2}{1+1} = -1$\n\n**∴ 답: ② $-1$**\n\n① $0$: 유리화하지 않고 대략적으로 계산한 경우이다.\n③ $1$: 부호를 잘못 처리한 경우이다.\n④ $-2$: 분모를 $1$로 잘못 계산한 경우이다.\n⑤ $2$: 부호와 분모 모두 잘못된 경우이다.\n\n**💡 포인트:** $x \\to -\\infty$에서 $\\sqrt{x^2} = -x$ (양수)임에 주의해야 한다. 부호 처리가 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0110",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{(2x+1)(3x-1)}{6x^2+5}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 1",
      "③ 4",
      "④ 5",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수의 극한에서 분자가 곱의 형태이면 먼저 전개하여 최고차항을 확인한다. 분자·분모의 차수가 같으면 최고차항 계수비가 극한값이다.\n\n**Step 1.** 분자를 전개한다.\n$(2x+1)(3x-1) = 6x^2-2x+3x-1 = 6x^2+x-1$\n\n**Step 2.** 분자·분모를 $x^2$으로 나눕니다.\n$\\dfrac{6+\\frac{1}{x}-\\frac{1}{x^2}}{6+\\frac{5}{x^2}} \\to \\dfrac{6}{6} = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 분자의 최고차항이 $6x^2$이고 분모도 $6x^2$이므로 계수비는 $\\dfrac{6}{6} = 1$이다.",
    "difficulty": "lv2",
    "_qid": "R-0111",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+ax}-x)=3$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{x^2+ax}-x$의 극한값이 $\\dfrac{a}{2}$라는 공식을 역으로 활용한다. 극한값이 주어졌을 때 미정계수 $a$를 구하는 문제이다.\n\n**Step 1.** 유리화 공식을 적용한다.\n$\\sqrt{x^2+ax}-x = \\dfrac{ax}{\\sqrt{x^2+ax}+x} \\to \\dfrac{a}{2}$\n\n**Step 2.** 극한값 조건에서 $a$를 구한다.\n$\\dfrac{a}{2} = 3 \\implies a = 6$\n\n**∴ 답: ③ $6$**\n\n① $2$: $\\dfrac{a}{2} = 3$에서 $a = 2$로 잘못 계산한 경우이다.\n② $4$: $\\dfrac{a}{2} = 2$로 착각한 경우이다.\n④ $8$: 계산 오류이다.\n⑤ $10$: 계산 오류이다.\n\n**💡 포인트:** $\\sqrt{x^2+ax}-x \\to \\dfrac{a}{2}$ 공식은 미정계수를 구하는 문제에서 자주 활용된다.",
    "difficulty": "lv2",
    "_qid": "R-0112",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{4x^2+ax+1}-2x)=1$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{Ax^2+Bx+C}-\\sqrt{A}\\cdot x$ 꼴에서 유리화하면 극한값은 $\\dfrac{B}{2\\sqrt{A}}$이다. 여기서 $A=4$, $B=a$이므로 극한값은 $\\dfrac{a}{2 \\cdot 2} = \\dfrac{a}{4}$이다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{4x^2+ax+1}-2x = \\dfrac{4x^2+ax+1-4x^2}{\\sqrt{4x^2+ax+1}+2x} = \\dfrac{ax+1}{\\sqrt{4x^2+ax+1}+2x}$\n\n**Step 2.** $x$로 나눕니다.\n$= \\dfrac{a+\\frac{1}{x}}{\\sqrt{4+\\frac{a}{x}+\\frac{1}{x^2}}+2} \\to \\dfrac{a}{2+2} = \\dfrac{a}{4}$\n\n**Step 3.** 조건에서 $a$를 구한다.\n$\\dfrac{a}{4} = 1 \\implies a = 4$\n\n**∴ 답: ④ $4$**\n\n① $1$: $\\dfrac{a}{4} = 1$에서 $a = 1$로 착각한 경우이다.\n② $2$: $\\dfrac{a}{2} = 1$로 잘못 적용한 경우이다.\n③ $3$: 계산 오류이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\sqrt{4x^2+ax+1}-2x$에서 분모의 $2x$는 $\\sqrt{4} \\cdot x = 2x$에서 온 것이므로, 분모는 $2 \\times 2 = 4$가 된다.",
    "difficulty": "lv3",
    "_qid": "R-0113",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\left(\\dfrac{x^2+2x}{x+1}-x\\right)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 0",
      "③ 1",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\infty - \\infty$ 부정형에서 분수와 다항식의 차는 통분하여 하나의 분수로 만든 후 극한을 구한다.\n\n**Step 1.** 통분한다.\n$\\dfrac{x^2+2x}{x+1}-x = \\dfrac{x^2+2x-x(x+1)}{x+1} = \\dfrac{x^2+2x-x^2-x}{x+1} = \\dfrac{x}{x+1}$\n\n**Step 2.** $x$로 나눕니다.\n$\\dfrac{x}{x+1} = \\dfrac{1}{1+\\frac{1}{x}} \\to 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 분수식에서 다항식을 빼는 문제는 통분이 핵심이다. 통분 후 약분하면 간단한 극한이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0114",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}x(\\sqrt{x^2+1}-x)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\infty \\cdot 0$ 부정형에서는 먼저 $0$에 수렴하는 부분을 유리화한 후 곱을 계산한다.\n\n**Step 1.** 먼저 $\\sqrt{x^2+1}-x$를 유리화한다.\n$\\sqrt{x^2+1}-x = \\dfrac{1}{\\sqrt{x^2+1}+x}$\n\n**Step 2.** $x$를 곱한다.\n$x \\cdot \\dfrac{1}{\\sqrt{x^2+1}+x} = \\dfrac{x}{\\sqrt{x^2+1}+x}$\n\n**Step 3.** $x$로 나눕니다.\n$= \\dfrac{1}{\\sqrt{1+\\frac{1}{x^2}}+1} \\to \\dfrac{1}{1+1} = \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $0$: $\\sqrt{x^2+1}-x \\to 0$만 고려한 경우이다.\n② $\\dfrac{1}{4}$: 분모를 $4$로 잘못 계산한 경우이다.\n④ $1$: 분모에서 $+1$을 빠뜨린 경우이다.\n⑤ $\\infty$: $x \\to \\infty$만 고려한 경우이다.\n\n**💡 포인트:** $\\infty \\cdot 0$ 부정형은 유리화를 통해 $\\dfrac{\\infty}{\\infty}$ 꼴로 바꾼 후 해결한다.",
    "difficulty": "lv3",
    "_qid": "R-0115",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{3^x+2^x}{3^x-2^x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 1",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 지수함수의 극한에서 밑이 가장 큰 항이 지배적이다. 분자·분모를 가장 큰 밑의 지수($3^x$)로 나누면 나머지 항은 $0$으로 수렴한다. $\\left(\\dfrac{2}{3}\\right)^x \\to 0$ ($x \\to \\infty$)이기 때문이다.\n\n**Step 1.** 분자·분모를 $3^x$으로 나눕니다.\n$\\dfrac{1+\\left(\\frac{2}{3}\\right)^x}{1-\\left(\\frac{2}{3}\\right)^x}$\n\n**Step 2.** $x \\to \\infty$이면 $\\left(\\frac{2}{3}\\right)^x \\to 0$이므로\n$\\to \\dfrac{1+0}{1-0} = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 지수함수가 섞인 극한에서는 가장 큰 밑의 지수로 나누는 것이 기본 전략이다.",
    "difficulty": "lv2",
    "_qid": "R-0116",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{2^{x+1}+3^{x+1}}{2^x+3^x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자의 $a^{x+1} = a \\cdot a^x$로 변환한 후, 가장 큰 밑의 지수로 나눕니다. $3 > 2$이므로 $3^x$이 지배적이다.\n\n**Step 1.** 분자를 변환한다.\n$2^{x+1}+3^{x+1} = 2 \\cdot 2^x + 3 \\cdot 3^x$\n\n**Step 2.** 분자·분모를 $3^x$으로 나눕니다.\n$\\dfrac{2\\left(\\frac{2}{3}\\right)^x+3}{\\left(\\frac{2}{3}\\right)^x+1}$\n\n**Step 3.** $x \\to \\infty$이면 $\\left(\\frac{2}{3}\\right)^x \\to 0$이므로\n$\\to \\dfrac{0+3}{0+1} = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: 모든 지수를 같은 밑으로 착각한 경우이다.\n② $2$: 분자에서 $2^{x+1}$만 고려한 경우이다.\n④ $5$: $2+3=5$로 계산한 경우이다.\n⑤ $6$: $2 \\times 3 = 6$으로 계산한 경우이다.\n\n**💡 포인트:** $a^{x+k} = a^k \\cdot a^x$로 분리한 후 가장 큰 밑으로 나누면, 지배적인 항의 계수만 남다.",
    "difficulty": "lv2",
    "_qid": "R-0117",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{n \\to \\infty}\\dfrac{1+2+\\cdots+n}{n^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 자연수의 합 공식 $1+2+\\cdots+n = \\dfrac{n(n+1)}{2}$을 이용한다. 이 공식은 등차수열의 합에서 유도되며, 수열의 극한에서 자주 활용된다.\n\n**Step 1.** 분자에 합 공식을 대입한다.\n$\\dfrac{1+2+\\cdots+n}{n^2} = \\dfrac{\\frac{n(n+1)}{2}}{n^2} = \\dfrac{n+1}{2n}$\n\n**Step 2.** $n$으로 나눕니다.\n$\\dfrac{n+1}{2n} = \\dfrac{1+\\frac{1}{n}}{2} \\to \\dfrac{1}{2}$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n① $0$: 분자가 분모보다 느리게 증가한다고 착각한 경우이다.\n② $\\dfrac{1}{4}$: $\\dfrac{n(n+1)}{4n^2}$로 잘못 계산한 경우이다.\n④ $1$: 분모의 $2$를 빠뜨린 경우이다.\n⑤ $\\infty$: 합 공식을 적용하지 않은 경우이다.\n\n**💡 포인트:** $\\sum_{k=1}^{n} k = \\dfrac{n(n+1)}{2}$ 공식을 기억하고, $n^2$으로 나누면 $\\dfrac{1}{2}$에 수렴한다.",
    "difficulty": "lv1",
    "_qid": "R-0118",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{n \\to \\infty}\\dfrac{1^2+2^2+\\cdots+n^2}{n^3}$의 값에 $6$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 1",
      "③ 2",
      "④ 5",
      "⑤ 12"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 자연수의 제곱의 합 공식 $1^2+2^2+\\cdots+n^2 = \\dfrac{n(n+1)(2n+1)}{6}$을 이용한다. 이 공식은 수학적 귀납법으로 증명할 수 있다.\n\n**Step 1.** 합 공식을 대입한다.\n$\\dfrac{\\frac{n(n+1)(2n+1)}{6}}{n^3} = \\dfrac{(n+1)(2n+1)}{6n^2}$\n\n**Step 2.** $n^2$으로 나눕니다.\n$= \\dfrac{(1+\\frac{1}{n})(2+\\frac{1}{n})}{6} \\to \\dfrac{1 \\times 2}{6} = \\dfrac{1}{3}$\n\n**Step 3.** $6$을 곱한다.\n$\\dfrac{1}{3} \\times 6 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{\\sum k^2}{n^3} \\to \\dfrac{1}{3}$이고, $\\dfrac{\\sum k}{n^2} \\to \\dfrac{1}{2}$, $\\dfrac{\\sum k^3}{n^4} \\to \\dfrac{1}{4}$로 일반화된다.",
    "difficulty": "lv2",
    "_qid": "R-0119",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\left(1+\\dfrac{1}{x}\\right)^x$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$e$",
      "$\\pi$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to \\infty}\\left(1+\\dfrac{1}{x}\\right)^x = e$는 자연상수 $e$의 정의이다. 이 극한은 $1^\\infty$ 부정형의 대표적인 예시로, $e \\approx 2.71828\\cdots$의 값을 갖다.\n\n**Step 1.** 이 극한은 자연상수 $e$의 정의 그 자체이다.\n$\\lim_{x \\to \\infty}\\left(1+\\dfrac{1}{x}\\right)^x = e$\n\n이 사실은 $x = 1, 2, 10, 100, \\ldots$을 대입하면 값이 $2, 2.25, 2.594, 2.705, \\ldots$로 $e$에 수렴하는 것을 확인된다.\n\n**∴ 답: ③ $e$**\n\n① $1$: $\\dfrac{1}{x} \\to 0$이므로 밑이 $1$이라고 착각한 경우이다.\n② $2$: $e$의 근삿값 $2.718$을 $2$로 반올림한 경우이다.\n④ $\\pi$: $e$와 $\\pi$를 혼동한 경우이다.\n⑤ $\\infty$: 밑이 $1$보다 크므로 발산한다고 착각한 경우이다.\n\n**💡 포인트:** $\\left(1+\\dfrac{1}{x}\\right)^x = e$는 반드시 암기해야 하는 공식이다. 변형: $\\left(1+\\dfrac{k}{x}\\right)^x = e^k$",
    "difficulty": "lv1",
    "_qid": "R-0120",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\left(1+\\dfrac{3}{x}\\right)^x$의 값은?",
    "answerType": "choice",
    "choices": [
      "$e$",
      "$e^2$",
      "$e^3$",
      "$3e$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to \\infty}\\left(1+\\dfrac{k}{x}\\right)^x = e^k$는 자연상수 정의의 일반화이다. $t = \\dfrac{x}{k}$로 치환하면 $\\left(1+\\dfrac{1}{t}\\right)^{kt} = \\left[\\left(1+\\dfrac{1}{t}\\right)^t\\right]^k \\to e^k$로 증명된다.\n\n**Step 1.** $k = 3$을 대입한다.\n$\\lim_{x \\to \\infty}\\left(1+\\dfrac{3}{x}\\right)^x = e^3$\n\n(증명) $t = \\dfrac{x}{3}$으로 치환하면 $x = 3t$이고\n$\\left(1+\\dfrac{3}{3t}\\right)^{3t} = \\left[\\left(1+\\dfrac{1}{t}\\right)^t\\right]^3 \\to e^3$\n\n**∴ 답: ③ $e^3$**\n\n① $e$: $\\dfrac{3}{x}$의 $3$을 무시한 경우이다.\n② $e^2$: 지수를 $2$로 잘못 계산한 경우이다.\n④ $3e$: 곱셈과 지수를 혼동한 경우이다.\n⑤ $3$: $e$를 무시한 경우이다.\n\n**💡 포인트:** $\\left(1+\\dfrac{k}{x}\\right)^x \\to e^k$ 공식에서 분자의 계수가 $e$의 지수가 된다.",
    "difficulty": "lv2",
    "_qid": "R-0121",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{4x^2+8x}-2x)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{Ax^2+Bx+C}-\\sqrt{A}\\cdot x$ 꼴에서 극한값은 $\\dfrac{B}{2\\sqrt{A}}$이다. 여기서 $A=4$, $B=8$이다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{4x^2+8x}-2x = \\dfrac{4x^2+8x-4x^2}{\\sqrt{4x^2+8x}+2x} = \\dfrac{8x}{\\sqrt{4x^2+8x}+2x}$\n\n**Step 2.** $x$로 나눕니다.\n$= \\dfrac{8}{\\sqrt{4+\\frac{8}{x}}+2} \\to \\dfrac{8}{2+2} = \\dfrac{8}{4} = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{B}{2\\sqrt{A}} = \\dfrac{8}{2 \\times 2} = 2$로 바로 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0122",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+2x+3}-\\sqrt{x^2-2x+3})$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{A}-\\sqrt{B}$ 꼴의 $\\infty - \\infty$ 부정형은 유리화하여 $\\dfrac{A-B}{\\sqrt{A}+\\sqrt{B}}$로 변환한다.\n\n**Step 1.** 유리화한다.\n$\\dfrac{(x^2+2x+3)-(x^2-2x+3)}{\\sqrt{x^2+2x+3}+\\sqrt{x^2-2x+3}} = \\dfrac{4x}{\\sqrt{x^2+2x+3}+\\sqrt{x^2-2x+3}}$\n\n**Step 2.** $x$로 나눕니다 ($x > 0$).\n$= \\dfrac{4}{\\sqrt{1+\\frac{2}{x}+\\frac{3}{x^2}}+\\sqrt{1-\\frac{2}{x}+\\frac{3}{x^2}}} \\to \\dfrac{4}{1+1} = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: 두 제곱근이 상쇄된다고 착각한 경우이다.\n② $1$: 분모를 $4$로 잘못 계산한 경우이다.\n④ $3$: 상수항을 포함하여 계산한 경우이다.\n⑤ $4$: 분모의 $+\\sqrt{\\cdots}$ 부분을 빠뜨린 경우이다.\n\n**💡 포인트:** 두 제곱근의 차에서는 유리화 후 분자에 일차항 차이($4x$)만 남고, 분모는 $2x$로 근사된다.",
    "difficulty": "lv3",
    "_qid": "R-0123",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{(x+1)^3-(x-1)^3}{x^2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 6",
      "③ 8",
      "④ 9",
      "⑤ 16"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세제곱의 차 공식 $a^3 - b^3 = (a-b)(a^2+ab+b^2)$를 사용하거나, 직접 전개하여 최고차항을 비교한다.\n\n**Step 1.** $a = x+1$, $b = x-1$로 놓으면 $a - b = 2$이므로\n$(x+1)^3-(x-1)^3 = 2[(x+1)^2+(x+1)(x-1)+(x-1)^2]$\n$= 2[(x^2+2x+1)+(x^2-1)+(x^2-2x+1)]$\n$= 2[3x^2+1] = 6x^2+2$\n\n**Step 2.** $x^2$으로 나눕니다.\n$\\dfrac{6x^2+2}{x^2} = 6+\\dfrac{2}{x^2} \\to 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $(x+1)^3 - (x-1)^3$에서 $x^3$ 항은 상쇄되고 $x^2$ 항이 최고차항이 된다. 직접 전개하거나 $a^3-b^3$ 공식을 활용한다.",
    "difficulty": "lv2",
    "_qid": "R-0124",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{\\sqrt{x+1}-\\sqrt{x}}{\\sqrt{x}}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\infty$",
      "$-1$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자에 $\\sqrt{x+1}-\\sqrt{x}$가 있으므로 유리화한다. 유리화 후 $\\dfrac{1}{\\sqrt{x}(\\sqrt{x+1}+\\sqrt{x})}$ 형태가 되어 $0$으로 수렴한다.\n\n**Step 1.** 분자를 유리화한다.\n$\\sqrt{x+1}-\\sqrt{x} = \\dfrac{(x+1)-x}{\\sqrt{x+1}+\\sqrt{x}} = \\dfrac{1}{\\sqrt{x+1}+\\sqrt{x}}$\n\n**Step 2.** 원래 식에 대입한다.\n$\\dfrac{1}{\\sqrt{x}(\\sqrt{x+1}+\\sqrt{x})}$\n\n**Step 3.** $x \\to \\infty$이면 분모 $\\to \\infty$이므로\n$\\to 0$\n\n**∴ 답: ① $0$**\n\n② $\\dfrac{1}{2}$: $\\dfrac{\\sqrt{x+1}-\\sqrt{x}}{1}$의 극한과 혼동한 경우이다.\n③ $1$: 유리화하지 않고 $\\dfrac{\\sqrt{x}}{\\sqrt{x}} = 1$로 착각한 경우이다.\n④ $\\infty$: 분모가 $0$이 된다고 착각한 경우이다.\n⑤ $-1$: 부호 오류이다.\n\n**💡 포인트:** 유리화 후 분모가 $x$보다 빠르게 증가하므로 전체 식은 $0$에 수렴한다.",
    "difficulty": "lv2",
    "_qid": "R-0126",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 5x}{3x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{5}{3}$",
      "$3$",
      "$5$",
      "$15$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\sin ax}{bx} = \\dfrac{a}{b}$이다. 이는 기본 공식 $\\lim_{t \\to 0}\\dfrac{\\sin t}{t} = 1$에서 $t = ax$로 치환하면 유도된다: $\\dfrac{\\sin ax}{bx} = \\dfrac{a}{b} \\cdot \\dfrac{\\sin ax}{ax}$.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{\\sin 5x}{3x} = \\dfrac{5}{3} \\cdot \\dfrac{\\sin 5x}{5x}$\n\n**Step 2.** $x \\to 0$이면 $5x \\to 0$이므로 $\\dfrac{\\sin 5x}{5x} \\to 1$\n$\\to \\dfrac{5}{3} \\cdot 1 = \\dfrac{5}{3}$\n\n**∴ 답: ② $\\dfrac{5}{3}$**\n\n① $\\dfrac{3}{5}$: 분자·분모의 계수를 뒤집어 놓은 경우이다.\n③ $3$: 분모의 계수만 고려한 경우이다.\n④ $5$: 분자의 계수만 고려한 경우이다.\n⑤ $15$: $5 \\times 3 = 15$로 곱한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\sin ax}{bx} \\to \\dfrac{a}{b}$에서 $\\sin$ 안의 계수가 분자, $x$ 앞의 계수가 분모이다.",
    "difficulty": "lv1",
    "_qid": "R-0127",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 7x}{\\sin 2x}$의 값에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 7",
      "③ 9",
      "④ 12",
      "⑤ 17"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\sin ax}{\\sin bx} = \\dfrac{a}{b}$이다. 이는 $\\dfrac{\\sin ax}{\\sin bx} = \\dfrac{\\sin ax}{ax} \\cdot \\dfrac{bx}{\\sin bx} \\cdot \\dfrac{a}{b}$에서 각각 $1$로 수렴하기 때문이다.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{\\sin 7x}{\\sin 2x} = \\dfrac{\\sin 7x}{7x} \\cdot \\dfrac{2x}{\\sin 2x} \\cdot \\dfrac{7}{2} \\to 1 \\cdot 1 \\cdot \\dfrac{7}{2} = \\dfrac{7}{2}$\n\n**Step 2.** $2$를 곱한다.\n$\\dfrac{7}{2} \\times 2 = 7$\n\n**∴ 답: $7$**\n\n**💡 포인트:** $\\dfrac{\\sin ax}{\\sin bx} \\to \\dfrac{a}{b}$는 $\\sin$ 안의 계수비이다.",
    "difficulty": "lv1",
    "_qid": "R-0128",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x\\cos x}{\\sin x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{x}{\\sin x} = 1$과 $\\lim_{x \\to 0}\\cos x = 1$을 조합한다. 극한의 곱 법칙에 의해 각 극한을 따로 구한 후 곱하면 된다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{x\\cos x}{\\sin x} = \\dfrac{x}{\\sin x} \\cdot \\cos x$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{x}{\\sin x} = 1$, $\\lim_{x \\to 0}\\cos x = 1$\n\n**Step 3.** 곱한다.\n$1 \\cdot 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $x \\to 0$이므로 $0$이라고 착각한 경우이다.\n② $\\dfrac{1}{2}$: $\\cos 0 = \\dfrac{1}{2}$로 잘못 알고 있는 경우이다.\n④ $2$: $\\dfrac{x}{\\sin x}$를 $2$로 잘못 계산한 경우이다.\n⑤ $\\sin x \\to 0$이라 극한이 없다고 착각한 경우이다.\n\n**💡 포인트:** $\\dfrac{x}{\\sin x} \\to 1$은 $\\dfrac{\\sin x}{x} \\to 1$의 역수이다.",
    "difficulty": "lv1",
    "_qid": "R-0129",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to \\pi}\\dfrac{\\sin x}{x-\\pi}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$-1$",
      "$\\pi$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x \\to \\pi$에서의 극한은 $t = x - \\pi$로 치환하면 $t \\to 0$의 문제로 변환된다. $\\sin(t+\\pi) = -\\sin t$인 삼각함수의 성질을 이용한다.\n\n**Step 1.** $t = x - \\pi$로 치환한다. ($x = t + \\pi$, $t \\to 0$)\n$\\dfrac{\\sin x}{x-\\pi} = \\dfrac{\\sin(t+\\pi)}{t} = \\dfrac{-\\sin t}{t}$\n\n**Step 2.** $t \\to 0$이면\n$\\dfrac{-\\sin t}{t} \\to -1$\n\n**∴ 답: ③ $-1$**\n\n① $0$: $\\sin \\pi = 0$이므로 극한도 $0$이라고 착각한 경우이다.\n② $1$: 부호를 빠뜨린 경우이다. $\\sin(\\pi + t) = -\\sin t$이다.\n④ $\\pi$: 치환 없이 분모를 $1$로 본 경우이다.\n⑤ 극한은 존재한다.\n\n**💡 포인트:** $x \\to a$에서의 삼각함수 극한은 $t = x - a$ 치환이 기본 전략이다. $\\sin(\\pi + t) = -\\sin t$를 기억한다.",
    "difficulty": "lv2",
    "_qid": "R-0130",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1-\\cos 2x}{x^2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -2",
      "③ -1",
      "④ 2",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 반각 공식 $1 - \\cos 2x = 2\\sin^2 x$를 이용한다. 또는 일반적으로 $\\lim_{x \\to 0}\\dfrac{1-\\cos ax}{x^2} = \\dfrac{a^2}{2}$이다.\n\n**Step 1.** 반각 공식을 적용한다.\n$\\dfrac{1-\\cos 2x}{x^2} = \\dfrac{2\\sin^2 x}{x^2} = 2\\left(\\dfrac{\\sin x}{x}\\right)^2$\n\n**Step 2.** $x \\to 0$이면 $\\dfrac{\\sin x}{x} \\to 1$이므로\n$2 \\cdot 1^2 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{1-\\cos ax}{x^2} \\to \\dfrac{a^2}{2}$ 공식을 기억하면 빠르게 풀 수 있다. $a = 2$이므로 $\\dfrac{4}{2} = 2$이다.",
    "difficulty": "lv2",
    "_qid": "R-0131",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(x^2)}{x\\sin x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 극한에서 $\\dfrac{\\sin f(x)}{f(x)} \\to 1$ ($f(x) \\to 0$일 때)을 이용한다. 분모를 적절히 분리하여 각각의 극한을 구한다.\n\n**Step 1.** 식을 변형한다.\n$\\dfrac{\\sin(x^2)}{x\\sin x} = \\dfrac{\\sin(x^2)}{x^2} \\cdot \\dfrac{x}{\\sin x}$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin(x^2)}{x^2} = 1$ ($t = x^2 \\to 0$으로 치환)\n$\\lim_{x \\to 0}\\dfrac{x}{\\sin x} = 1$\n\n**Step 3.** 곱한다.\n$1 \\cdot 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $\\sin(x^2) \\to 0$이므로 극한도 $0$이라고 착각한 경우이다.\n② $\\dfrac{1}{2}$: 분모를 $2x^2$으로 잘못 계산한 경우이다.\n④ $2$: $\\dfrac{x}{\\sin x}$를 $2$로 잘못 계산한 경우이다.\n⑤ 극한은 존재한다.\n\n**💡 포인트:** $\\dfrac{\\sin f(x)}{f(x)} \\to 1$을 활용하려면 분모를 $f(x)$와 같은 형태로 만드는 것이 핵심이다.",
    "difficulty": "lv2",
    "_qid": "R-0132",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan 2x}{\\sin 3x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\tan ax}{\\sin bx} = \\dfrac{a}{b}$이다. 이는 $\\tan x \\approx x$, $\\sin x \\approx x$ ($x \\to 0$)이므로 $\\dfrac{\\tan ax}{\\sin bx} \\approx \\dfrac{ax}{bx} = \\dfrac{a}{b}$로 이해할 수 있다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{\\tan 2x}{\\sin 3x} = \\dfrac{\\tan 2x}{2x} \\cdot \\dfrac{3x}{\\sin 3x} \\cdot \\dfrac{2}{3}$\n\n**Step 2.** 각 극한을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\tan 2x}{2x} = 1$, $\\lim_{x \\to 0}\\dfrac{3x}{\\sin 3x} = 1$\n\n**Step 3.** 곱한다.\n$1 \\cdot 1 \\cdot \\dfrac{2}{3} = \\dfrac{2}{3}$\n\n**∴ 답: ② $\\dfrac{2}{3}$**\n\n① $\\dfrac{1}{3}$: $\\tan$ 안의 계수를 $1$로 본 경우이다.\n③ $1$: $\\dfrac{\\tan}{\\sin}$이므로 $1$이라고 착각한 경우이다.\n④ $\\dfrac{3}{2}$: 분자·분모의 계수를 뒤집은 경우이다.\n⑤ $2$: $\\sin 3x$의 계수를 $1$로 본 경우이다.\n\n**💡 포인트:** $\\dfrac{\\tan ax}{\\sin bx} \\to \\dfrac{a}{b}$이고, $\\dfrac{\\sin ax}{\\tan bx} \\to \\dfrac{a}{b}$도 성립한다.",
    "difficulty": "lv2",
    "_qid": "R-0133",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 3x\\cos x}{2x}$의 값에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -7",
      "② 3",
      "③ 5",
      "④ 7",
      "⑤ 13"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\cos x \\to 1$ ($x \\to 0$)이므로 극한에 영향을 주지 않는다. $\\dfrac{\\sin 3x}{2x} = \\dfrac{3}{2} \\cdot \\dfrac{\\sin 3x}{3x} \\to \\dfrac{3}{2}$를 적용한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{\\sin 3x\\cos x}{2x} = \\dfrac{\\sin 3x}{2x} \\cdot \\cos x = \\dfrac{3}{2} \\cdot \\dfrac{\\sin 3x}{3x} \\cdot \\cos x$\n\n**Step 2.** $x \\to 0$이면\n$\\to \\dfrac{3}{2} \\cdot 1 \\cdot 1 = \\dfrac{3}{2}$\n\n**Step 3.** $2$를 곱한다.\n$\\dfrac{3}{2} \\times 2 = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** $\\cos x \\to 1$이므로 $\\dfrac{\\sin 3x \\cdot \\cos x}{2x}$는 $\\dfrac{\\sin 3x}{2x}$와 같은 극한값을 가진다.",
    "difficulty": "lv2",
    "_qid": "R-0134",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x^2}{1-\\cos x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$4$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x^2} = \\dfrac{1}{2}$이므로, 그 역수 $\\dfrac{x^2}{1-\\cos x} \\to 2$이다. 이 공식은 반각 공식 $1-\\cos x = 2\\sin^2\\dfrac{x}{2}$에서 유도된다.\n\n**Step 1.** 기본 공식의 역수를 취한다.\n$\\dfrac{x^2}{1-\\cos x} = \\dfrac{1}{\\dfrac{1-\\cos x}{x^2}}$\n\n**Step 2.** $\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x^2} = \\dfrac{1}{2}$이므로\n$\\to \\dfrac{1}{\\frac{1}{2}} = 2$\n\n**∴ 답: ③ $2$**\n\n① $\\dfrac{1}{2}$: 역수를 취하지 않은 경우이다.\n② $1$: 계산 오류이다.\n④ $4$: $\\dfrac{1-\\cos 2x}{x^2}$의 결과를 역수로 취한 경우이다.\n⑤ $\\infty$: 분모가 $0$이 되므로 발산한다고 착각한 경우이다.\n\n**💡 포인트:** $\\dfrac{1-\\cos x}{x^2} = \\dfrac{1}{2}$의 역수는 $\\dfrac{x^2}{1-\\cos x} = 2$이다.",
    "difficulty": "lv2",
    "_qid": "R-0135",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to \\frac{\\pi}{2}}\\dfrac{\\cos x}{x-\\frac{\\pi}{2}}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$-1$",
      "$\\dfrac{\\pi}{2}$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x \\to \\dfrac{\\pi}{2}$에서의 극한은 $t = x - \\dfrac{\\pi}{2}$ 치환으로 $t \\to 0$ 문제로 변환한다. $\\cos\\left(\\dfrac{\\pi}{2}+t\\right) = -\\sin t$를 이용한다.\n\n**Step 1.** $t = x - \\dfrac{\\pi}{2}$로 치환한다. ($t \\to 0$)\n$\\dfrac{\\cos x}{x-\\frac{\\pi}{2}} = \\dfrac{\\cos(\\frac{\\pi}{2}+t)}{t} = \\dfrac{-\\sin t}{t}$\n\n**Step 2.** $t \\to 0$이면\n$\\dfrac{-\\sin t}{t} \\to -1$\n\n**∴ 답: ③ $-1$**\n\n① $0$: $\\cos\\dfrac{\\pi}{2} = 0$이므로 극한도 $0$이라고 착각한 경우이다.\n② $1$: 부호를 빠뜨린 경우이다.\n④ $\\dfrac{\\pi}{2}$: 치환 없이 계산한 경우이다.\n⑤ 극한은 존재한다.\n\n**💡 포인트:** $\\cos\\left(\\dfrac{\\pi}{2}+t\\right) = -\\sin t$와 $\\sin(\\pi+t) = -\\sin t$ 등의 삼각함수 변환 공식을 암기한다.",
    "difficulty": "lv3",
    "_qid": "R-0136",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1-\\cos 3x}{x\\sin x}$의 값에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 8",
      "③ 9",
      "④ 14",
      "⑤ 19"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{1-\\cos 3x}{x\\sin x}$를 $\\dfrac{1-\\cos 3x}{x^2} \\cdot \\dfrac{x}{\\sin x}$로 분리한다. $\\dfrac{1-\\cos ax}{x^2} \\to \\dfrac{a^2}{2}$와 $\\dfrac{x}{\\sin x} \\to 1$을 이용한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{1-\\cos 3x}{x\\sin x} = \\dfrac{1-\\cos 3x}{x^2} \\cdot \\dfrac{x}{\\sin x}$\n\n**Step 2.** 각 극한을 구한다.\n$\\dfrac{1-\\cos 3x}{x^2} \\to \\dfrac{9}{2}$, $\\dfrac{x}{\\sin x} \\to 1$\n\n**Step 3.** 곱한다.\n$\\dfrac{9}{2} \\cdot 1 = \\dfrac{9}{2}$\n\n**Step 4.** $2$를 곱한다.\n$\\dfrac{9}{2} \\times 2 = 9$\n\n**∴ 답: $9$**\n\n**💡 포인트:** $\\dfrac{1-\\cos ax}{x^2} \\to \\dfrac{a^2}{2}$에서 $a=3$이면 $\\dfrac{9}{2}$이다. $x \\sin x \\approx x^2$ ($x \\to 0$)임을 기억한다.",
    "difficulty": "lv3",
    "_qid": "R-0137",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin x-\\tan x}{x^3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}$",
      "$0$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sin x - \\tan x = \\sin x - \\dfrac{\\sin x}{\\cos x} = \\sin x \\cdot \\dfrac{\\cos x - 1}{\\cos x}$로 변형한다. 이를 통해 기본 극한 공식들의 조합으로 풀 수 있다.\n\n**Step 1.** 식을 변형한다.\n$\\sin x - \\tan x = \\sin x\\left(1-\\dfrac{1}{\\cos x}\\right) = \\dfrac{\\sin x(\\cos x - 1)}{\\cos x} = -\\dfrac{\\sin x(1-\\cos x)}{\\cos x}$\n\n**Step 2.** $x^3$으로 나눕니다.\n$\\dfrac{-\\sin x(1-\\cos x)}{x^3 \\cos x} = -\\dfrac{\\sin x}{x} \\cdot \\dfrac{1-\\cos x}{x^2} \\cdot \\dfrac{1}{\\cos x}$\n\n**Step 3.** 각 극한을 구한다.\n$\\dfrac{\\sin x}{x} \\to 1$, $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$, $\\dfrac{1}{\\cos x} \\to 1$\n\n$\\to -1 \\cdot \\dfrac{1}{2} \\cdot 1 = -\\dfrac{1}{2}$\n\n**∴ 답: ① $-\\dfrac{1}{2}$**\n\n② $-\\dfrac{1}{3}$: 테일러 전개에서 계수를 잘못 구한 경우이다.\n③ $0$: 분자가 분모보다 빨리 $0$에 간다고 착각한 경우이다.\n④ $\\dfrac{1}{3}$: 부호와 계수 모두 오류이다.\n⑤ $\\dfrac{1}{2}$: 부호를 잘못 처리한 경우이다.\n\n**💡 포인트:** $\\sin x - \\tan x$를 $\\sin x$로 묶어낸 후, 기본 극한을 조합하는 것이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0138",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin^2 3x}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$3$",
      "$6$",
      "$9$",
      "$27$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\left(\\dfrac{\\sin ax}{x}\\right)^2 \\to a^2$이다. 이는 $\\dfrac{\\sin ax}{x} = a \\cdot \\dfrac{\\sin ax}{ax} \\to a$를 제곱한 것이다.\n\n**Step 1.** 식을 변형한다.\n$\\dfrac{\\sin^2 3x}{x^2} = \\left(\\dfrac{\\sin 3x}{x}\\right)^2 = \\left(3 \\cdot \\dfrac{\\sin 3x}{3x}\\right)^2$\n\n**Step 2.** $x \\to 0$이면 $\\dfrac{\\sin 3x}{3x} \\to 1$이므로\n$\\to (3 \\cdot 1)^2 = 9$\n\n**∴ 답: ④ $9$**\n\n① $1$: $\\dfrac{\\sin^2 x}{x^2} \\to 1$과 혼동한 경우이다.\n② $3$: 제곱을 하지 않은 경우이다.\n③ $6$: $3 \\times 2 = 6$으로 계산한 경우이다.\n⑤ $27$: $3^3$으로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\sin^2 ax}{x^2} = \\left(\\dfrac{\\sin ax}{x}\\right)^2 \\to a^2$이다.",
    "difficulty": "lv2",
    "_qid": "R-0139",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\cos 2x-\\cos 4x}{x^2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 3",
      "③ 4",
      "④ 6",
      "⑤ 11"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합차를 곱으로 변환하는 공식 $\\cos A - \\cos B = -2\\sin\\dfrac{A+B}{2}\\sin\\dfrac{A-B}{2}$를 이용한다.\n\n**Step 1.** 합차 공식을 적용한다. ($A = 2x$, $B = 4x$)\n$\\cos 2x - \\cos 4x = -2\\sin 3x \\cdot \\sin(-x) = 2\\sin 3x \\sin x$\n\n**Step 2.** $x^2$으로 나눕니다.\n$\\dfrac{2\\sin 3x \\sin x}{x^2} = 2 \\cdot \\dfrac{\\sin 3x}{x} \\cdot \\dfrac{\\sin x}{x} = 2 \\cdot 3 \\cdot 1 = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\cos A - \\cos B$는 합차->곱 공식으로 변환하면 $\\sin$의 곱 형태가 되어 기본 극한을 적용할 수 있다.",
    "difficulty": "lv3",
    "_qid": "R-0140",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan^2 x}{1-\\cos x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\tan^2 x = \\dfrac{\\sin^2 x}{\\cos^2 x}$로 변환하고, $1-\\cos x = \\dfrac{\\sin^2 x}{1+\\cos x}$ (유리화)를 이용한다.\n\n**Step 1.** $1-\\cos x$를 유리화한다.\n$1-\\cos x = \\dfrac{(1-\\cos x)(1+\\cos x)}{1+\\cos x} = \\dfrac{\\sin^2 x}{1+\\cos x}$\n\n**Step 2.** 원래 식에 대입한다.\n$\\dfrac{\\tan^2 x}{1-\\cos x} = \\dfrac{\\frac{\\sin^2 x}{\\cos^2 x}}{\\frac{\\sin^2 x}{1+\\cos x}} = \\dfrac{1+\\cos x}{\\cos^2 x}$\n\n**Step 3.** $x \\to 0$이면\n$\\to \\dfrac{1+1}{1} = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: 분자가 분모보다 빨리 $0$에 간다고 착각한 경우이다.\n② $1$: 계산 오류이다.\n④ $4$: 계산 오류이다.\n⑤ $\\infty$: 분모가 $0$이라 발산한다고 착각한 경우이다.\n\n**💡 포인트:** $\\sin^2 x$가 분자·분모 모두에 나타나면 약분할 수 있다.",
    "difficulty": "lv3",
    "_qid": "R-0141",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x(1+\\cos x)}{\\sin x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{x}{\\sin x} \\to 1$과 $\\cos x \\to 1$을 조합한다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{x(1+\\cos x)}{\\sin x} = \\dfrac{x}{\\sin x} \\cdot (1+\\cos x)$\n\n**Step 2.** 각 극한을 구한다.\n$\\dfrac{x}{\\sin x} \\to 1$, $1+\\cos 0 = 1+1 = 2$\n\n**Step 3.** 곱한다.\n$1 \\cdot 2 = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: $x \\to 0$이므로 $0$이라고 착각한 경우이다.\n② $1$: $1+\\cos 0 = 2$를 $1$로 계산한 경우이다.\n④ $3$: 계산 오류이다.\n⑤ $4$: $(1+\\cos x)$를 $(1+\\cos x)^2$로 착각한 경우이다.\n\n**💡 포인트:** $\\dfrac{x}{\\sin x} \\to 1$을 분리한 후, 나머지 부분은 직접 대입하면 된다.",
    "difficulty": "lv1",
    "_qid": "R-0142",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(\\pi x)}{x}$의 값에 $\\dfrac{1}{\\pi}$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -4",
      "③ -3",
      "④ 0",
      "⑤ 1"
    ],
    "answer": 4,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{\\sin(\\pi x)}{x} = \\pi \\cdot \\dfrac{\\sin(\\pi x)}{\\pi x}$로 변형한다. $t = \\pi x \\to 0$이면 $\\dfrac{\\sin t}{t} \\to 1$이다.\n\n**Step 1.** 공식을 적용한다.\n$\\dfrac{\\sin(\\pi x)}{x} = \\pi \\cdot \\dfrac{\\sin(\\pi x)}{\\pi x} \\to \\pi \\cdot 1 = \\pi$\n\n**Step 2.** $\\dfrac{1}{\\pi}$를 곱한다.\n$\\pi \\cdot \\dfrac{1}{\\pi} = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\dfrac{\\sin(ax)}{x} \\to a$에서 $a = \\pi$이므로 극한값은 $\\pi$이고, $\\dfrac{1}{\\pi}$를 곱하면 $1$이다.",
    "difficulty": "lv2",
    "_qid": "R-0143",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(x^3)}{x^3}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{3}$",
      "$1$",
      "$3$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{t \\to 0}\\dfrac{\\sin t}{t} = 1$에서 $t = x^3$으로 치환한다. $x \\to 0$이면 $t = x^3 \\to 0$이므로 조건이 만족된다.\n\n**Step 1.** $t = x^3$으로 치환한다.\n$x \\to 0$이면 $t \\to 0$이므로\n$\\dfrac{\\sin(x^3)}{x^3} = \\dfrac{\\sin t}{t} \\to 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $\\sin(x^3) \\to 0$이므로 극한도 $0$이라고 착각한 경우이다.\n② $\\dfrac{1}{3}$: 지수 $3$이 계수처럼 작용한다고 착각한 경우이다.\n④ $3$: 계수와 지수를 혼동한 경우이다.\n⑤ 극한은 존재한다.\n\n**💡 포인트:** $\\dfrac{\\sin f(x)}{f(x)} \\to 1$은 $f(x) \\to 0$이기만 하면 성립한다.",
    "difficulty": "lv1",
    "_qid": "R-0144",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{1-\\cos x}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{1-\\cos x}{x}$는 $\\dfrac{1-\\cos x}{x^2} \\cdot x$로 변형할 수 있다. $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$이고 $x \\to 0$이므로 전체 극한은 $0$이다.\n\n**Step 1.** 식을 변형한다.\n$\\dfrac{1-\\cos x}{x} = \\dfrac{1-\\cos x}{x^2} \\cdot x$\n\n**Step 2.** 각 극한을 구한다.\n$\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$, $x \\to 0$\n\n**Step 3.** 곱한다.\n$\\dfrac{1}{2} \\cdot 0 = 0$\n\n**∴ 답: ③ $0$**\n\n① $-1$: 부호와 값을 잘못 구한 경우이다.\n② $-\\dfrac{1}{2}$: $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$를 답으로 쓴 경우이다.\n④ $\\dfrac{1}{2}$: $x \\to 0$을 곱하지 않은 경우이다.\n⑤ $1$: $\\dfrac{\\sin x}{x} \\to 1$과 혼동한 경우이다.\n\n**💡 포인트:** $\\dfrac{1-\\cos x}{x}$는 $\\dfrac{0}{0}$ 부정형이지만, 분자가 $x^2$에 비례하므로 $x$로 나누면 $0$에 수렴한다.",
    "difficulty": "lv2",
    "_qid": "R-0145",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(\\sin x)}{\\sin x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\sin 1$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $t = \\sin x$로 치환하면 $x \\to 0$일 때 $t \\to 0$이므로 $\\dfrac{\\sin t}{t} \\to 1$을 적용할 수 있다.\n\n**Step 1.** $t = \\sin x$로 치환한다.\n$x \\to 0$이면 $t = \\sin x \\to 0$\n\n**Step 2.** 식을 변환한다.\n$\\dfrac{\\sin(\\sin x)}{\\sin x} = \\dfrac{\\sin t}{t} \\to 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 분자가 $0$에 수렴하므로 극한도 $0$이라고 착각한 경우이다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $\\sin 1$: $x = 1$을 대입한 경우이다.\n⑤ 극한은 존재한다.\n\n**💡 포인트:** $\\dfrac{\\sin f(x)}{f(x)} \\to 1$에서 $f(x) = \\sin x$를 대입한 경우이다. $f(x) \\to 0$이면 항상 성립한다.",
    "difficulty": "lv2",
    "_qid": "R-0146",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\cos x-\\cos 3x}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\cos A - \\cos B = -2\\sin\\dfrac{A+B}{2}\\sin\\dfrac{A-B}{2}$ 공식을 이용한다.\n\n**Step 1.** 합차 공식을 적용한다. ($A = x$, $B = 3x$)\n$\\cos x - \\cos 3x = -2\\sin 2x \\cdot \\sin(-x) = 2\\sin 2x \\sin x$\n\n**Step 2.** $x^2$으로 나눕니다.\n$\\dfrac{2\\sin 2x \\sin x}{x^2} = 2 \\cdot \\dfrac{\\sin 2x}{x} \\cdot \\dfrac{\\sin x}{x} = 2 \\cdot 2 \\cdot 1 = 4$\n\n**∴ 답: ② $4$**\n\n① $2$: $\\dfrac{\\sin 2x}{x} \\to 2$에서 계수 $2$를 빠뜨린 경우이다.\n③ $6$: $\\dfrac{\\sin 3x}{x}$를 사용한 경우이다.\n④ $8$: 계산 오류이다.\n⑤ $10$: 계산 오류이다.\n\n**💡 포인트:** $\\cos x - \\cos 3x$에서 $A = x$, $B = 3x$이므로 $\\dfrac{A+B}{2} = 2x$, $\\dfrac{A-B}{2} = -x$이다.",
    "difficulty": "lv3",
    "_qid": "R-0147",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x\\sin x}{1-\\cos x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$\\infty$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $1 - \\cos x = \\dfrac{\\sin^2 x}{1+\\cos x}$를 이용하거나, $\\dfrac{x\\sin x}{1-\\cos x} = \\dfrac{x}{\\sin x} \\cdot \\dfrac{\\sin^2 x}{1-\\cos x}$로 변형한다.\n\n**Step 1.** $1-\\cos x$를 유리화한다.\n$1-\\cos x = \\dfrac{\\sin^2 x}{1+\\cos x}$\n\n**Step 2.** 대입한다.\n$\\dfrac{x\\sin x}{\\frac{\\sin^2 x}{1+\\cos x}} = \\dfrac{x(1+\\cos x)}{\\sin x} = \\dfrac{x}{\\sin x} \\cdot (1+\\cos x)$\n\n**Step 3.** $x \\to 0$이면\n$1 \\cdot (1+1) = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: 분자가 $0$에 수렴하므로 극한도 $0$이라고 착각한 경우이다.\n② $1$: $1+\\cos 0 = 2$를 $1$로 잘못 계산한 경우이다.\n④ $4$: 계산 오류이다.\n⑤ $\\infty$: 분모가 $0$이라 발산한다고 착각한 경우이다.\n\n**💡 포인트:** $1-\\cos x = \\dfrac{\\sin^2 x}{1+\\cos x}$를 이용하면 $\\sin$으로 통일하여 약분할 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0148",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{2\\sin x+\\sin 2x}{\\sin 3x}$의 값에 $3$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 2",
      "③ 4",
      "④ 7",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sin 2x = 2\\sin x\\cos x$를 이용하여 분자를 인수분해한다. 분자에서 $\\sin x$를 공통인수로 묶어내면 간단해진다.\n\n**Step 1.** 분자를 변형한다.\n$2\\sin x + \\sin 2x = 2\\sin x + 2\\sin x\\cos x = 2\\sin x(1+\\cos x)$\n\n**Step 2.** 원래 식에 대입한다.\n$\\dfrac{2\\sin x(1+\\cos x)}{\\sin 3x} = \\dfrac{2\\sin x}{\\sin 3x} \\cdot (1+\\cos x)$\n\n**Step 3.** $\\dfrac{\\sin x}{\\sin 3x} = \\dfrac{\\frac{\\sin x}{x}}{\\frac{\\sin 3x}{x}} \\to \\dfrac{1}{3}$이므로\n$\\dfrac{2}{3} \\cdot (1+1) = \\dfrac{2}{3} \\cdot 2 = \\dfrac{4}{3}$\n\n**Step 4.** $3$을 곱한다.\n$\\dfrac{4}{3} \\times 3 = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** $\\sin 2x = 2\\sin x\\cos x$를 이용해 분자에서 $\\sin x$를 묶어내는 것이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0149",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 2x+\\sin 4x}{\\sin x+\\sin 3x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x \\to 0$에서 $\\sin ax \\approx ax$이므로, $\\dfrac{\\sin a_1 x + \\sin a_2 x + \\cdots}{\\sin b_1 x + \\sin b_2 x + \\cdots} \\to \\dfrac{a_1 + a_2 + \\cdots}{b_1 + b_2 + \\cdots}$이다.\n\n**Step 1.** 각 항을 $x$로 나눕니다.\n$\\dfrac{\\frac{\\sin 2x}{x}+\\frac{\\sin 4x}{x}}{\\frac{\\sin x}{x}+\\frac{\\sin 3x}{x}} \\to \\dfrac{2+4}{1+3} = \\dfrac{6}{4} = \\dfrac{3}{2}$\n\n**∴ 답: ③ $\\dfrac{3}{2}$**\n\n① $\\dfrac{1}{2}$: 분자·분모를 뒤집은 경우이다.\n② $1$: 분자·분모의 항 수가 같으므로 $1$이라고 착각한 경우이다.\n④ $2$: 분자만 계산한 경우이다.\n⑤ $3$: 분모를 $2$로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\sin ax \\approx ax$ ($x \\to 0$)이므로 계수의 합의 비가 극한값이다.",
    "difficulty": "lv2",
    "_qid": "R-0150",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}x\\cot x$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\cot x = \\dfrac{\\cos x}{\\sin x}$이므로 $x\\cot x = \\dfrac{x\\cos x}{\\sin x} = \\dfrac{x}{\\sin x} \\cdot \\cos x$이다.\n\n**Step 1.** 식을 변형한다.\n$x\\cot x = x \\cdot \\dfrac{\\cos x}{\\sin x} = \\dfrac{x}{\\sin x} \\cdot \\cos x$\n\n**Step 2.** $x \\to 0$이면\n$1 \\cdot 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $x \\to 0$이므로 $0$이라고 착각한 경우이다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $2$: $\\dfrac{x}{\\sin x}$를 $2$로 잘못 계산한 경우이다.\n⑤ $\\cot 0$이 정의되지 않으므로 극한도 없다고 착각한 경우이다.\n\n**💡 포인트:** $x\\cot x = \\dfrac{x}{\\sin x} \\cdot \\cos x \\to 1$이다. $\\cot x$가 발산하지만 $x$와 곱하면 유한한 값이 된다.",
    "difficulty": "lv1",
    "_qid": "R-0151",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin^3 x}{x^2\\tan x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\tan x = \\dfrac{\\sin x}{\\cos x}$이므로 $\\dfrac{\\sin^3 x}{x^2\\tan x} = \\dfrac{\\sin^3 x \\cos x}{x^2 \\sin x} = \\dfrac{\\sin^2 x \\cos x}{x^2}$로 약분된다.\n\n**Step 1.** $\\tan x$를 변환하여 약분한다.\n$\\dfrac{\\sin^3 x}{x^2 \\cdot \\frac{\\sin x}{\\cos x}} = \\dfrac{\\sin^3 x \\cdot \\cos x}{x^2 \\cdot \\sin x} = \\dfrac{\\sin^2 x \\cdot \\cos x}{x^2}$\n\n**Step 2.** 각 극한을 구한다.\n$\\left(\\dfrac{\\sin x}{x}\\right)^2 \\cdot \\cos x \\to 1 \\cdot 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 분자가 분모보다 빨리 $0$에 간다고 착각한 경우이다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $2$: $\\cos x$를 $2$로 잘못 계산한 경우이다.\n⑤ 극한은 존재한다.\n\n**💡 포인트:** $\\sin x$와 $\\tan x$가 함께 나오면 $\\tan x = \\dfrac{\\sin x}{\\cos x}$로 치환하여 약분한다.",
    "difficulty": "lv2",
    "_qid": "R-0152",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan 4x-\\sin 4x}{x^3}$의 값에 $\\dfrac{1}{32}$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 5",
      "⑤ 6"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\tan A - \\sin A = \\sin A\\left(\\dfrac{1}{\\cos A} - 1\\right) = \\dfrac{\\sin A(1-\\cos A)}{\\cos A}$이다. 이를 통해 기본 극한 공식을 적용한다.\n\n**Step 1.** $A = 4x$로 변형한다.\n$\\tan 4x - \\sin 4x = \\dfrac{\\sin 4x(1-\\cos 4x)}{\\cos 4x}$\n\n**Step 2.** $x^3$으로 나눕니다.\n$\\dfrac{\\sin 4x}{x} \\cdot \\dfrac{1-\\cos 4x}{x^2} \\cdot \\dfrac{1}{\\cos 4x}$\n\n**Step 3.** 각 극한을 구한다.\n$\\dfrac{\\sin 4x}{x} \\to 4$, $\\dfrac{1-\\cos 4x}{x^2} \\to \\dfrac{16}{2} = 8$, $\\dfrac{1}{\\cos 4x} \\to 1$\n\n$\\to 4 \\cdot 8 \\cdot 1 = 32$\n\n**Step 4.** $\\dfrac{1}{32}$를 곱한다.\n$32 \\times \\dfrac{1}{32} = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\tan a - \\sin a$는 $\\sin a \\cdot \\dfrac{1-\\cos a}{\\cos a}$로 변형하면 기본 극한 공식을 적용할 수 있다.",
    "difficulty": "lv4",
    "_qid": "R-0153",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{3x-\\sin 3x}{x^3}$의 값에 $\\dfrac{2}{9}$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -3",
      "③ 1",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 테일러 전개 $\\sin u = u - \\dfrac{u^3}{6} + \\cdots$를 이용한다. $u - \\sin u \\approx \\dfrac{u^3}{6}$ ($u \\to 0$)이므로 $\\dfrac{u-\\sin u}{u^3} \\to \\dfrac{1}{6}$이다.\n\n**Step 1.** $u = 3x$로 치환한다.\n$\\dfrac{3x - \\sin 3x}{x^3}$에서 $u = 3x$이면 $x = \\dfrac{u}{3}$, $x^3 = \\dfrac{u^3}{27}$\n$= \\dfrac{u - \\sin u}{\\frac{u^3}{27}} = 27 \\cdot \\dfrac{u - \\sin u}{u^3} \\to 27 \\cdot \\dfrac{1}{6} = \\dfrac{9}{2}$\n\n**Step 2.** $\\dfrac{2}{9}$를 곱한다.\n$\\dfrac{9}{2} \\times \\dfrac{2}{9} = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\dfrac{u - \\sin u}{u^3} \\to \\dfrac{1}{6}$ (테일러 전개)은 고난도 삼각함수 극한에서 자주 사용된다.",
    "difficulty": "lv4",
    "_qid": "R-0154",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin ax}{\\sin bx}$ ($b \\neq 0$)의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$\\dfrac{a}{b}$",
      "$\\dfrac{b}{a}$",
      "$ab$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\sin ax}{\\sin bx} = \\dfrac{a}{b}$는 삼각함수 극한의 핵심 공식이다. $\\sin ax \\approx ax$, $\\sin bx \\approx bx$ ($x \\to 0$)이므로 $\\dfrac{ax}{bx} = \\dfrac{a}{b}$로 이해할 수 있다.\n\n**Step 1.** 식을 분리한다.\n$\\dfrac{\\sin ax}{\\sin bx} = \\dfrac{\\sin ax}{ax} \\cdot \\dfrac{bx}{\\sin bx} \\cdot \\dfrac{a}{b}$\n\n**Step 2.** $x \\to 0$이면\n$1 \\cdot 1 \\cdot \\dfrac{a}{b} = \\dfrac{a}{b}$\n\n**∴ 답: ② $\\dfrac{a}{b}$**\n\n① $1$: $\\sin$ 안의 계수가 다르다는 것을 무시한 경우이다.\n③ $\\dfrac{b}{a}$: 분자·분모의 계수를 뒤집은 경우이다.\n④ $ab$: 계수를 곱한 경우이다.\n⑤ $0$: 극한값이 존재한다.\n\n**💡 포인트:** $\\dfrac{\\sin ax}{\\sin bx} \\to \\dfrac{a}{b}$는 가장 기본적인 삼각함수 극한 공식이다. 반드시 암기한다.\n\n**참고:** $a=0$이면 분자가 $\\sin 0 = 0$이므로 극한은 $0 = a/b$이다. $a \\neq 0$이면 $\\frac{\\sin(ax)}{ax} \\cdot \\frac{bx}{\\sin(bx)} \\cdot \\frac{a}{b} \\to 1 \\cdot 1 \\cdot \\frac{a}{b}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0155",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$x \\neq 1$에서 $f(x) = \\dfrac{x^2-1}{x-1}$이다. 이 함수를 $x=1$까지 연속으로 확장할 때, $f(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "정의할 수 없다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 함수가 $x=a$에서 연속이려면 세 조건을 만족해야 한다: (1) $f(a)$가 정의됨, (2) $\\lim_{x \\to a}f(x)$가 존재, (3) $\\lim_{x \\to a}f(x) = f(a)$. 따라서 $f(1)$의 값은 $\\lim_{x \\to 1}f(x)$와 같아야 한다.\n\n**Step 1.** 극한값을 구한다. ($x \\neq 1$에서 약분)\n$\\lim_{x \\to 1}\\dfrac{x^2-1}{x-1} = \\lim_{x \\to 1}\\dfrac{(x-1)(x+1)}{x-1} = \\lim_{x \\to 1}(x+1) = 2$\n\n**Step 2.** 연속 조건에서 $f(1) = \\lim_{x \\to 1}f(x) = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: $f(1) = 1^2 - 1 = 0$으로 잘못 대입한 경우이다.\n② $1$: $x-1$의 분모를 무시하고 $x=1$만 대입한 경우이다.\n④ $3$: 계산 오류이다.\n⑤ 연속이 되도록 $f(1)$을 정의할 수 있다.\n\n**💡 포인트:** 함수가 정의되지 않는 점에서 연속이 되려면, 그 점에서의 극한값을 함수값으로 정의하면 된다.",
    "difficulty": "lv1",
    "_qid": "R-0156",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} x+1 & (x \\neq 2) \\\\ k & (x=2) \\end{cases}$이 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 조각함수가 $x=a$에서 연속이면 $\\lim_{x \\to a}f(x) = f(a)$이다. $x \\neq 2$에서 $f(x) = x+1$이므로 $\\lim_{x \\to 2}f(x) = 2+1 = 3$이고, $f(2) = k$이므로 $k = 3$이어야 한다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to 2}f(x) = \\lim_{x \\to 2}(x+1) = 3$\n\n**Step 2.** 연속 조건: $f(2) = k = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $k = 2-1$로 잘못 계산한 경우이다.\n② $2$: $x = 2$를 대입했지만 $+1$을 빠뜨린 경우이다.\n④ $4$: $2+2 = 4$로 잘못 계산한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $x \\neq a$에서의 함수식으로 극한을 구하고, $x = a$에서의 함수값과 같다고 놓으면 된다.",
    "difficulty": "lv1",
    "_qid": "R-0157",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2-4}{x-2} & (x \\neq 2) \\\\ a & (x=2) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 5",
      "③ 6",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{x^2-4}{x-2}$는 $x=2$에서 $\\dfrac{0}{0}$ 부정형이므로 인수분해하여 약분한다. 극한값이 $f(2) = a$와 같아야 연속이다.\n\n**Step 1.** 분자를 인수분해한다.\n$\\dfrac{x^2-4}{x-2} = \\dfrac{(x-2)(x+2)}{x-2} = x+2$ ($x \\neq 2$)\n\n**Step 2.** 극한값을 구한다.\n$\\lim_{x \\to 2}(x+2) = 4$\n\n**Step 3.** 연속 조건: $a = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** $\\dfrac{x^2-a^2}{x-a} = x+a$ ($x \\neq a$)이므로 극한값은 $2a$이다.",
    "difficulty": "lv1",
    "_qid": "R-0158",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} 2x+a & (x<1) \\\\ x^2+1 & (x \\geq 1) \\end{cases}$이 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 조각함수가 경계점 $x=1$에서 연속이면 좌극한 = 우극한 = $f(1)$이어야 한다. 우극한(또는 $f(1)$)은 $x \\geq 1$ 식에서, 좌극한은 $x < 1$ 식에서 구한다.\n\n**Step 1.** $f(1) = 1^2 + 1 = 2$ (우극한 = 함수값)\n\n**Step 2.** 좌극한을 구한다.\n$\\lim_{x \\to 1^-}(2x+a) = 2+a$\n\n**Step 3.** 연속 조건: $2+a = 2 \\implies a = 0$\n\n**∴ 답: ③ $0$**\n\n① $-2$: $2+a = 0$으로 잘못 계산한 경우이다.\n② $-1$: $2+a = 1$로 잘못 계산한 경우이다.\n④ $1$: $2+a = 3$으로 우극한을 $3$으로 잘못 구한 경우이다.\n⑤ $2$: $a = f(1) = 2$로 착각한 경우이다.\n\n**💡 포인트:** 조각함수 연속 문제에서는 경계점에서 좌극한 = 우극한 = 함수값 조건을 세웁니다.",
    "difficulty": "lv1",
    "_qid": "R-0159",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} ax+3 & (x<2) \\\\ x^2-1 & (x \\geq 2) \\end{cases}$이 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 경계점 $x=2$에서 좌극한 = $f(2)$이어야 한다.\n\n**Step 1.** $f(2) = 2^2-1 = 3$\n\n**Step 2.** 좌극한: $\\lim_{x \\to 2^-}(ax+3) = 2a+3$\n\n**Step 3.** 연속 조건: $2a+3 = 3 \\implies 2a = 0 \\implies a = 0$\n\n**∴ 답: ③ $0$**\n\n① $-2$: $2a+3 = -1$로 잘못 계산한 경우이다.\n② $-1$: $2a+3 = 1$로 잘못 계산한 경우이다.\n④ $1$: $2a+3 = 5$로 $f(2)$를 잘못 구한 경우이다.\n⑤ $2$: 계산 오류이다.\n\n**💡 포인트:** $f(2) = 3$이고 좌극한도 $3$이어야 하므로 $2a+3 = 3$에서 $a = 0$이다.",
    "difficulty": "lv1",
    "_qid": "R-0160",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\sin 2x}{x} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 0",
      "③ 2",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 삼각함수가 포함된 조각함수의 연속 문제에서는 $\\lim_{x \\to 0}\\dfrac{\\sin ax}{x} = a$를 이용한다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin 2x}{x} = 2 \\cdot \\lim_{x \\to 0}\\dfrac{\\sin 2x}{2x} = 2 \\cdot 1 = 2$\n\n**Step 2.** 연속 조건: $a = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{\\sin ax}{x} \\to a$이므로 $a = 2$이다. 삼각함수 극한과 연속의 복합 문제이다.",
    "difficulty": "lv2",
    "_qid": "R-0161",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2-9}{x-3} & (x \\neq 3) \\\\ k & (x=3) \\end{cases}$이 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{x^2-9}{x-3} = \\dfrac{(x-3)(x+3)}{x-3} = x+3$ ($x \\neq 3$)이므로 극한값은 $3+3 = 6$이다.\n\n**Step 1.** 인수분해하여 극한을 구한다.\n$\\lim_{x \\to 3}\\dfrac{x^2-9}{x-3} = \\lim_{x \\to 3}(x+3) = 6$\n\n**Step 2.** 연속 조건: $k = 6$\n\n**∴ 답: ④ $6$**\n\n① $3$: $x = 3$만 대입한 경우이다.\n② $4$: 계산 오류이다.\n③ $5$: $3+2 = 5$로 잘못 계산한 경우이다.\n⑤ $7$: $3+4 = 7$로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\dfrac{x^2-a^2}{x-a} = x+a$이므로 $x = a$에서의 극한값은 $2a$이다.",
    "difficulty": "lv1",
    "_qid": "R-0162",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x) = \\dfrac{x^2-x}{x}$에서 $x=0$에서의 함수값의 존재 여부와 극한을 설명하시오.",
    "answerType": "choice",
    "choices": [
      "연속이다",
      "불연속 (정의 안됨)",
      "불연속 (극한 없음)",
      "불연속 (값 불일치)",
      "판단 불가"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 연속의 세 조건 중 첫 번째는 '$f(a)$가 정의되어야 한다'이다. $f(x) = \\dfrac{x^2-x}{x}$에서 $x = 0$을 대입하면 분모가 $0$이므로 $f(0)$이 정의되지 않는다.\n\n**Step 1.** $f(0)$이 정의되는지 확인한다.\n$f(0) = \\dfrac{0-0}{0} = \\dfrac{0}{0}$ -> 정의되지 않음\n\n**Step 2.** 연속의 첫 번째 조건 '$f(0)$이 정의됨'을 만족하지 않으므로 불연속이다.\n\n참고: $x \\neq 0$에서 $f(x) = x-1$이므로 $\\lim_{x \\to 0}f(x) = -1$은 존재하지만, $f(0)$이 정의되지 않으므로 연속이 아닙니다.\n\n**∴ 답: ② 불연속 (정의 안됨)**\n\n① 연속이 아닙니다. $f(0)$이 정의되지 않는다.\n③ 극한은 $-1$로 존재한다.\n④ 값 불일치 이전에 함수값 자체가 정의되지 않는다.\n⑤ 판단이 가능한다.\n\n**💡 포인트:** $f(a)$가 정의되지 않으면 나머지 조건을 확인할 필요 없이 불연속이다.",
    "difficulty": "lv1",
    "_qid": "R-0163",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} x^2+ax+b & (x<1) \\\\ 3 & (x=1) \\\\ 2x+1 & (x>1) \\end{cases}$이 연속일 때, $a+b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -1",
      "③ 2",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세 구간으로 나뉜 조각함수에서 경계점 $x=1$에서의 연속은 좌극한 = $f(1)$ = 우극한이 모두 성립해야 한다.\n\n**Step 1.** 우극한을 확인한다.\n$\\lim_{x \\to 1^+}(2x+1) = 3 = f(1)$ ✓\n\n**Step 2.** 좌극한 = $f(1)$ 조건을 세웁니다.\n$\\lim_{x \\to 1^-}(x^2+ax+b) = 1+a+b = 3$\n\n**Step 3.** $a+b = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** 우극한이 $f(1)$과 이미 일치하므로, 좌극한 = $f(1)$ 조건만으로 $a+b$를 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0164",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=[x]$ (가우스 함수)의 불연속점의 집합은?",
    "answerType": "choice",
    "choices": [
      "모든 실수",
      "모든 정수",
      "모든 유리수",
      "모든 무리수",
      "없다"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 가우스 함수(바닥함수) $[x]$는 $x$ 이하의 최대 정수를 나타냅니다. 정수점에서 좌극한과 우극한이 다르므로 불연속이고, 정수가 아닌 점에서는 연속이다.\n\n**Step 1.** 정수 $n$에서의 극한을 확인한다.\n좌극한: $\\lim_{x \\to n^-}[x] = n-1$ (정수 $n$ 바로 왼쪽에서는 $[x] = n-1$)\n우극한: $\\lim_{x \\to n^+}[x] = n$\n좌극한 $\\neq$ 우극한 -> 정수에서 불연속\n\n**Step 2.** 정수가 아닌 점 $c$에서는\n$c$ 주변의 작은 구간에서 $[x]$가 일정하므로 연속\n\n**∴ 답: ② 모든 정수**\n\n① 모든 실수가 아닌 정수에서만 불연속이다.\n③ 무리수인 점에서는 연속이다.\n④ 무리수에서는 연속이다.\n⑤ 정수에서 불연속이므로 불연속점이 있다.\n\n**💡 포인트:** 가우스 함수는 정수에서 '계단'처럼 값이 뛰므로 좌극한 $\\neq$ 우극한이다.",
    "difficulty": "lv2",
    "_qid": "R-0165",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2+x-6}{x-2} & (x \\neq 2) \\\\ a & (x=2) \\end{cases}$이 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자를 인수분해하여 $(x-2)$를 약분한 후 극한을 구한다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^2+x-6 = (x-2)(x+3)$\n\n**Step 2.** 약분 후 극한을 구한다.\n$\\lim_{x \\to 2}\\dfrac{(x-2)(x+3)}{x-2} = \\lim_{x \\to 2}(x+3) = 5$\n\n**Step 3.** 연속 조건: $a = 5$\n\n**∴ 답: ③ $5$**\n\n① $3$: $x+3$에 $x = 0$을 대입한 경우이다.\n② $4$: $x+2 = 4$로 잘못 인수분해한 경우이다.\n④ $6$: $x+4 = 6$으로 계산한 경우이다.\n⑤ $7$: 계산 오류이다.\n\n**💡 포인트:** $x^2+x-6 = (x-2)(x+3)$의 인수분해를 정확히 하는 것이 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0166",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\sin ax}{x} & (x \\neq 0) \\\\ 3 & (x=0) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 8"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\sin ax}{x} = a$이고, 연속 조건에서 이 극한값이 $f(0) = 3$과 같아야 한다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\sin ax}{x} = a$\n\n**Step 2.** 연속 조건: $a = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** $\\dfrac{\\sin ax}{x} \\to a$이므로 연속 조건에서 $a = f(0)$이다. 삼각함수 극한과 연속이 결합된 전형적인 문제이다.",
    "difficulty": "lv2",
    "_qid": "R-0167",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} ax+b & (x<0) \\\\ 1 & (x=0) \\\\ x^2+1 & (x>0) \\end{cases}$이 연속이면 $b$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x=0$에서 연속이면 좌극한 = $f(0)$ = 우극한이어야 한다.\n\n**Step 1.** $f(0) = 1$\n\n**Step 2.** 우극한: $\\lim_{x \\to 0^+}(x^2+1) = 1$ ✓\n\n**Step 3.** 좌극한: $\\lim_{x \\to 0^-}(ax+b) = b$\n연속 조건: $b = 1$\n\n**∴ 답: ③ $1$**\n\n① $-1$: $b = -f(0)$으로 잘못 계산한 경우이다.\n② $0$: $b = 0$으로 착각한 경우이다.\n④ $2$: $f(0) = 2$로 잘못 구한 경우이다.\n⑤ $3$: 계산 오류이다.\n\n**💡 포인트:** 좌극한은 $x \\to 0^-$에서 $ax + b \\to b$이므로 $b = f(0) = 1$이다. $a$의 값은 이 조건만으로는 결정되지 않는다.",
    "difficulty": "lv2",
    "_qid": "R-0169",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^3-8}{x-2} & (x \\neq 2) \\\\ a & (x=2) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 7",
      "② 8",
      "③ 10",
      "④ 11",
      "⑤ 12"
    ],
    "answer": 4,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세제곱의 차 인수분해 $x^3-8 = (x-2)(x^2+2x+4)$를 이용한다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^3-8 = x^3-2^3 = (x-2)(x^2+2x+4)$\n\n**Step 2.** 약분 후 극한을 구한다.\n$\\lim_{x \\to 2}\\dfrac{(x-2)(x^2+2x+4)}{x-2} = \\lim_{x \\to 2}(x^2+2x+4) = 4+4+4 = 12$\n\n**Step 3.** 연속 조건: $a = 12$\n\n**∴ 답: $12$**\n\n**💡 포인트:** $a^3-b^3 = (a-b)(a^2+ab+b^2)$ 인수분해를 정확히 적용한다. $x=2$를 대입하면 $4+4+4=12$이다.",
    "difficulty": "lv2",
    "_qid": "R-0170",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} ax^2+1 & (x<1) \\\\ 2x+b & (x \\geq 1) \\end{cases}$이 연속이고 $a=2$일 때, $b$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x=1$에서 연속이면 좌극한 = $f(1)$이어야 한다. $a=2$가 주어져 있으므로 좌극한을 바로 구한다.\n\n**Step 1.** 좌극한을 구한다.\n$\\lim_{x \\to 1^-}(2x^2+1) = 2+1 = 3$\n\n**Step 2.** $f(1) = 2(1)+b = 2+b$\n\n**Step 3.** 연속 조건: $2+b = 3 \\implies b = 1$\n\n**∴ 답: ③ $1$**\n\n① $-1$: $2+b = 1$로 좌극한을 $1$로 잘못 구한 경우이다.\n② $0$: $2+b = 2$로 잘못 계산한 경우이다.\n④ $2$: $b = a = 2$로 착각한 경우이다.\n⑤ $3$: $b = 3$으로 잘못 계산한 경우이다.\n\n**💡 포인트:** $a=2$를 대입하면 좌극한이 $3$, $f(1) = 2+b$이므로 $b = 1$이다.",
    "difficulty": "lv2",
    "_qid": "R-0171",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "함수의 연속의 세 조건이 아닌 것은?",
    "answerType": "choice",
    "choices": [
      "$f(a)$가 정의되어 있다",
      "$\\lim_{x \\to a}f(x)$가 존재한다",
      "$\\lim_{x \\to a}f(x) = f(a)$이다",
      "$f'(a)$가 존재한다"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 함수 $f(x)$가 $x=a$에서 연속이기 위한 세 조건은: (1) $f(a)$가 정의됨, (2) $\\lim_{x \\to a}f(x)$가 존재, (3) $\\lim_{x \\to a}f(x) = f(a)$이다. 미분가능성 $f'(a)$의 존재는 연속의 조건이 아니다.\n\n**Step 1.** 연속의 세 조건을 확인한다.\n① $f(a)$ 정의 → 조건 1 ✓\n② $\\lim_{x \\to a}f(x)$ 존재 → 조건 2 ✓\n③ 극한값 = 함수값 → 조건 3 ✓\n\n**Step 2.** ④ $f'(a)$ 존재는 미분가능성의 조건이다.\n예: $f(x) = |x|$는 $x=0$에서 연속이지만 미분불가능하다.\n\n**Step 3.** ⑤ 위의 세 조건은 함수의 연속 정의와 무관하다 → ①②③이 바로 연속의 정의이므로 거짓이다. 하지만 이것은 연속의 조건 자체가 아니라 거짓 진술이다.\n\n**∴ 답: ④ $f'(a)$ 존재**\n\n⑤는 거짓 진술이지만, 문제는 \"연속의 세 조건이 아닌 것\"을 묻고 있으므로, ④가 정답이다. ④는 미분가능성의 조건이지 연속의 조건이 아니다.\n\n**💡 포인트:** 미분가능 → 연속 (참), 연속 → 미분가능 (거짓). 연속이 미분가능의 필요조건이지 충분조건은 아니다.",
    "difficulty": "lv1",
    "_qid": "R-0172",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} x+a & (x<2) \\\\ x^2-x+b & (x \\geq 2) \\end{cases}$이 연속이고 $a=1$일 때, $b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 1",
      "④ 3",
      "⑤ 11"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $a=1$이 주어져 있으므로 좌극한을 바로 구한 후 $f(2)$와 같다고 놓는다.\n\n**Step 1.** 좌극한: $\\lim_{x \\to 2^-}(x+1) = 3$\n\n**Step 2.** $f(2) = 4-2+b = 2+b$\n\n**Step 3.** 연속 조건: $2+b = 3 \\implies b = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $a=1$을 대입하면 좌극한이 $3$, $f(2) = 2+b$이므로 $b = 1$이다.",
    "difficulty": "lv2",
    "_qid": "R-0173",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2-4x+3}{x-3} & (x \\neq 3) \\\\ k & (x=3) \\end{cases}$이 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 4,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자를 인수분해하여 $(x-3)$을 약분한다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^2-4x+3 = (x-1)(x-3)$\n\n**Step 2.** 약분 후 극한을 구한다.\n$\\lim_{x \\to 3}\\dfrac{(x-1)(x-3)}{x-3} = \\lim_{x \\to 3}(x-1) = 2$\n\n**Step 3.** 연속 조건: $k = 2$\n\n**∴ 답: ⑤ $2$**\n\n① $-2$: $x-1$에 $x = 1$을 대입한 경우이다.\n② $-1$: 부호 오류이다.\n③ $0$: $x-3$에 $x = 3$을 대입한 경우이다.\n④ $1$: $3-2 = 1$로 잘못 계산한 경우이다.\n\n**💡 포인트:** $x^2-4x+3 = (x-1)(x-3)$으로 인수분해하면 $(x-3)$이 약분되어 $x-1$만 남다.",
    "difficulty": "lv1",
    "_qid": "R-0174",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{e^{2x}-1}{x} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$e$",
      "$e^2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{e^{kx}-1}{x} = k$이다. 이는 $\\lim_{t \\to 0}\\dfrac{e^t-1}{t} = 1$에서 $t = kx$로 치환하면 유도된다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to 0}\\dfrac{e^{2x}-1}{x} = 2 \\cdot \\lim_{x \\to 0}\\dfrac{e^{2x}-1}{2x} = 2 \\cdot 1 = 2$\n\n**Step 2.** 연속 조건: $a = 2$\n\n**∴ 답: ③ $2$**\n\n① $0$: $e^0 - 1 = 0$이므로 극한도 $0$이라고 착각한 경우이다.\n② $1$: $\\dfrac{e^x-1}{x} \\to 1$과 혼동한 경우이다.\n④ $e$: $e^{2 \\cdot 0} = e$로 잘못 계산한 경우이다.\n⑤ $e^2$: $e^{2x}$에 $x = 1$을 대입한 경우이다.\n\n**💡 포인트:** $\\dfrac{e^{kx}-1}{x} \\to k$에서 지수의 계수가 극한값이 된다. $k = 2$이므로 답은 $2$이다.",
    "difficulty": "lv2",
    "_qid": "R-0175",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} ax+b & (x<1) \\\\ 3 & (x=1) \\\\ x^2+c & (x>1) \\end{cases}$이 연속이고 $a=1$일 때, $b+c$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② 0",
      "③ 4",
      "④ 5",
      "⑤ 14"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 세 구간 조각함수에서 $x=1$에서 연속이면 좌극한 = $f(1)$ = 우극한이다.\n\n**Step 1.** 좌극한 = $f(1)$\n$\\lim_{x \\to 1^-}(x+b) = 1+b = 3 \\implies b = 2$\n\n**Step 2.** 우극한 = $f(1)$\n$\\lim_{x \\to 1^+}(x^2+c) = 1+c = 3 \\implies c = 2$\n\n**Step 3.** $b+c = 2+2 = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** 좌극한과 우극한 각각에서 방정식을 세워 $b$와 $c$를 독립적으로 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0176",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "유리식 $f(x) = \\dfrac{x^2-x-2}{x-2}$가 정의되지 않는 실수의 개수는?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "무한히 많다"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수 $\\dfrac{P(x)}{Q(x)}$의 불연속점은 분모 $Q(x) = 0$인 점이다. 약분 가능 여부와 관계없이, 원래 함수에서 분모가 $0$이면 정의되지 않으므로 불연속이다.\n\n**Step 1.** 분모가 $0$인 점을 찾는다.\n$x - 2 = 0 \\implies x = 2$\n\n**Step 2.** $x = 2$에서 $f(2)$가 정의되지 않으므로 불연속이다.\n(참고: $\\dfrac{(x-2)(x+1)}{x-2} = x+1$로 약분 가능하지만, $x = 2$에서 정의되지 않음)\n\n**∴ 답: ② $1$**\n\n① $0$: 약분이 되므로 불연속점이 없다고 착각한 경우이다.\n③ $2$: $x = -1$도 불연속이라고 착각한 경우이다.\n④ $3$: 계산 오류이다.\n⑤ 유한한 개수의 불연속점만 있다.\n\n**💡 포인트:** 약분 가능한 인수가 있어도, 원래 분모 $= 0$인 점은 불연속이다.",
    "difficulty": "lv1",
    "_qid": "R-0177",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "다항함수 $f(x)=x^3-2x+1$의 불연속점의 개수는?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "무한히 많다"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항함수는 모든 실수에서 연속이다. 이는 다항함수의 극한이 대입으로 구해지기 때문이다: $\\lim_{x \\to a}P(x) = P(a)$.\n\n**Step 1.** $f(x) = x^3 - 2x + 1$은 다항함수이다.\n\n**Step 2.** 다항함수는 정의역이 모든 실수이고, 모든 점에서 $\\lim_{x \\to a}f(x) = f(a)$가 성립한다.\n\n따라서 불연속점이 없다.\n\n**∴ 답: ① $0$**\n\n② 다항함수에 불연속점은 없다.\n③ 불연속점이 없으므로 $2$가 아닙니다.\n④ 불연속점이 없으므로 $3$이 아닙니다.\n⑤ 불연속점이 없다.\n\n**💡 포인트:** 다항함수, 삼각함수($\\sin x, \\cos x$), 지수함수($e^x$)는 모든 실수에서 연속이다.",
    "difficulty": "lv1",
    "_qid": "R-0178",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\tan 3x}{x} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 $x=0$에서 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 1",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\tan ax}{x} = a$이다. 이는 $\\dfrac{\\tan ax}{x} = a \\cdot \\dfrac{\\tan ax}{ax} \\to a \\cdot 1$에서 유도된다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\tan 3x}{x} = 3 \\cdot \\lim_{x \\to 0}\\dfrac{\\tan 3x}{3x} = 3 \\cdot 1 = 3$\n\n**Step 2.** 연속 조건: $a = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** $\\dfrac{\\tan ax}{x} \\to a$와 $\\dfrac{\\sin ax}{x} \\to a$ 모두 같은 값이다.",
    "difficulty": "lv2",
    "_qid": "R-0179",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} x^2+2x & (x<0) \\\\ a & (x=0) \\\\ \\sin x+b & (x>0) \\end{cases}$이 연속일 때, $a+b$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x=0$에서 연속이면 좌극한 = $f(0) = a$ = 우극한이어야 한다.\n\n**Step 1.** 좌극한: $\\lim_{x \\to 0^-}(x^2+2x) = 0$\n\n**Step 2.** 우극한: $\\lim_{x \\to 0^+}(\\sin x+b) = 0+b = b$\n\n**Step 3.** 연속 조건: 좌극한 = $a$ = 우극한\n$0 = a = b$\n따라서 $a = 0$, $b = 0$\n\n**Step 4.** $a+b = 0+0 = 0$\n\n**∴ 답: ③ $0$**\n\n① $-2$: 좌극한을 $-2$로 잘못 계산한 경우이다.\n② $-1$: 계산 오류이다.\n④ $1$: $\\sin 0 = 1$로 착각한 경우이다.\n⑤ $2$: $1+1 = 2$로 계산한 경우이다.\n\n**💡 포인트:** 좌극한 = $0$이므로 $a = 0$, 우극한 = $b = 0$이다. $\\sin 0 = 0$을 기억한다.",
    "difficulty": "lv2",
    "_qid": "R-0180",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2+2x-3}{x-1} & (x \\neq 1) \\\\ k & (x=1) \\end{cases}$이 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자를 인수분해하여 $(x-1)$을 약분한다.\n\n**Step 1.** 분자를 인수분해한다.\n$x^2+2x-3 = (x-1)(x+3)$\n\n**Step 2.** 약분 후 극한을 구한다.\n$\\lim_{x \\to 1}\\dfrac{(x-1)(x+3)}{x-1} = \\lim_{x \\to 1}(x+3) = 4$\n\n**Step 3.** 연속 조건: $k = 4$\n\n**∴ 답: ③ $4$**\n\n① $2$: $1+1 = 2$로 잘못 계산한 경우이다.\n② $3$: $x+3$에 $x = 0$을 대입한 경우이다.\n④ $5$: $1+4 = 5$로 잘못 계산한 경우이다.\n⑤ $6$: 잘못 인수분해한 경우이다.\n\n**💡 포인트:** $x^2+2x-3 = (x-1)(x+3)$의 인수분해를 정확히 한다. 곱이 $-3$, 합이 $2$인 두 수는 $-1$과 $3$이다.",
    "difficulty": "lv2",
    "_qid": "R-0181",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} ax^2+bx+1 & (x \\leq 1) \\\\ 3x-1 & (x>1) \\end{cases}$이 연속이고 미분가능할 때, $a+b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 연속 조건(함수값 일치)과 미분가능 조건(좌미분 = 우미분)을 동시에 적용하여 연립방정식을 세웁니다.\n\n**Step 1.** 연속 조건: $f(1^-) = f(1^+)$\n$a+b+1 = 3(1)-1 = 2$\n$\\therefore a+b = 1$ ... ①\n\n**Step 2.** 미분가능 조건: 좌미분 = 우미분\n좌미분: $f'(x) = 2ax+b$이므로 $f'(1^-) = 2a+b$\n우미분: $f'(x) = 3$이므로 $f'(1^+) = 3$\n$\\therefore 2a+b = 3$ ... ②\n\n**Step 3.** ①, ②를 연립한다.\n②-①: $a = 2$\n①에서: $b = 1-2 = -1$\n$a+b = 2+(-1) = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 연속 조건만으로도 $a+b = 1$이 바로 구해진다. 미분가능 조건은 $a$와 $b$를 개별적으로 구할 때 필요하다.",
    "difficulty": "lv3",
    "_qid": "R-0182",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\sqrt{x+4}-2}{x} & (x \\neq 0) \\\\ k & (x=0) \\end{cases}$이 $x=0$에서 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{\\sqrt{x+a}-\\sqrt{a}}{x}$ 꼴은 분자를 유리화하여 극한을 구한다.\n\n**Step 1.** 분자를 유리화한다.\n$\\dfrac{\\sqrt{x+4}-2}{x} = \\dfrac{(x+4)-4}{x(\\sqrt{x+4}+2)} = \\dfrac{x}{x(\\sqrt{x+4}+2)} = \\dfrac{1}{\\sqrt{x+4}+2}$\n\n**Step 2.** $x \\to 0$이면\n$\\dfrac{1}{\\sqrt{4}+2} = \\dfrac{1}{4}$\n\n**Step 3.** 연속 조건: $k = \\dfrac{1}{4}$\n\n**∴ 답: ② $\\dfrac{1}{4}$**\n\n① $\\dfrac{1}{8}$: 분모를 $8$로 잘못 계산한 경우이다.\n③ $\\dfrac{1}{2}$: $\\sqrt{4} = 2$만 고려한 경우이다.\n④ $1$: 유리화를 하지 않은 경우이다.\n⑤ $2$: 계산 오류이다.\n\n**💡 포인트:** $\\dfrac{\\sqrt{x+a}-\\sqrt{a}}{x} \\to \\dfrac{1}{2\\sqrt{a}}$이다. $a = 4$이면 $\\dfrac{1}{4}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0184",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2-a^2}{x-a} & (x \\neq a) \\\\ 8 & (x=a) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 5",
      "③ 6",
      "④ 7",
      "⑤ 14"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{x^2-a^2}{x-a} = \\dfrac{(x-a)(x+a)}{x-a} = x+a$ ($x \\neq a$)이므로 극한값은 $2a$이다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to a}\\dfrac{x^2-a^2}{x-a} = \\lim_{x \\to a}(x+a) = 2a$\n\n**Step 2.** 연속 조건: $2a = 8 \\implies a = 4$\n\n**∴ 답: $4$**\n\n**💡 포인트:** $\\dfrac{x^2-a^2}{x-a} \\to 2a$이므로 $2a = 8$에서 $a = 4$이다.",
    "difficulty": "lv2",
    "_qid": "R-0185",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "유리식 $f(x) = \\dfrac{1}{x^2-4}$가 정의되지 않는 실수의 개수는?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수의 불연속점은 분모가 $0$인 점이다. $x^2-4 = 0$의 근을 구한다.\n\n**Step 1.** 분모가 $0$인 점을 찾는다.\n$x^2-4 = (x-2)(x+2) = 0$\n$x = 2$ 또는 $x = -2$\n\n**Step 2.** $x = 2$와 $x = -2$에서 함수가 정의되지 않으므로 불연속점은 $2$개이다.\n\n**∴ 답: ③ $2$**\n\n① $0$: 불연속점이 없다고 착각한 경우이다.\n② $1$: $x = 2$만 고려한 경우이다.\n④ $3$: $x = 0$도 불연속이라고 착각한 경우이다.\n⑤ $4$: 계산 오류이다.\n\n**💡 포인트:** $x^2-4 = (x-2)(x+2)$이므로 불연속점은 $x = \\pm 2$의 $2$개이다.",
    "difficulty": "lv1",
    "_qid": "R-0186",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\ln(1+3x)}{x} & (x \\neq 0) \\\\ k & (x=0) \\end{cases}$이 $x=0$에서 연속일 때, $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$e$",
      "$\\ln 3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{\\ln(1+ax)}{x} = a$이다. 이는 $\\lim_{t \\to 0}\\dfrac{\\ln(1+t)}{t} = 1$에서 $t = ax$로 치환하면 유도된다.\n\n**Step 1.** 극한값을 구한다.\n$\\lim_{x \\to 0}\\dfrac{\\ln(1+3x)}{x} = 3 \\cdot \\lim_{x \\to 0}\\dfrac{\\ln(1+3x)}{3x} = 3 \\cdot 1 = 3$\n\n**Step 2.** 연속 조건: $k = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $\\dfrac{\\ln(1+x)}{x} \\to 1$과 혼동한 경우이다.\n② $2$: 계수를 $2$로 잘못 본 경우이다.\n④ $e$: $\\ln$과 $e$를 혼동한 경우이다.\n⑤ $\\ln 3$: $\\ln(1+3 \\cdot 0) = \\ln 1 = 0$이므로 $\\ln 3$이 아닙니다.\n\n**💡 포인트:** $\\dfrac{\\ln(1+ax)}{x} \\to a$에서 $\\ln$ 안의 계수가 극한값이다.",
    "difficulty": "lv2",
    "_qid": "R-0187",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{1-\\cos 2x}{x^2} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② -1",
      "③ 0",
      "④ 2",
      "⑤ 5"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0}\\dfrac{1-\\cos kx}{x^2} = \\dfrac{k^2}{2}$이다. $k = 2$이면 $\\dfrac{4}{2} = 2$이다.\n\n**Step 1.** 반각 공식을 적용한다.\n$\\dfrac{1-\\cos 2x}{x^2} = \\dfrac{2\\sin^2 x}{x^2} = 2\\left(\\dfrac{\\sin x}{x}\\right)^2 \\to 2 \\cdot 1 = 2$\n\n**Step 2.** 연속 조건: $a = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{1-\\cos kx}{x^2} \\to \\dfrac{k^2}{2}$를 기억하면 된다. $k = 2$이면 $\\dfrac{4}{2} = 2$이다.",
    "difficulty": "lv2",
    "_qid": "R-0188",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $[0,2]$에서 연속, $f(0)=-1$, $f(2)=3$일 때, $f(c)=0$인 $c$가 존재하는 구간은?",
    "answerType": "choice",
    "choices": [
      "$(-1,0)$",
      "$(0,2)$",
      "$(2,3)$",
      "$(3,4)$",
      "$(0,1)$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리(중간값의 정리): $f$가 $[a,b]$에서 연속이고 $f(a) \\neq f(b)$이면, $f(a)$와 $f(b)$ 사이의 모든 값 $k$에 대해 $f(c) = k$인 $c \\in (a,b)$가 존재한다.\n\n**Step 1.** $f(0) = -1 < 0$, $f(2) = 3 > 0$이므로\n$f(0) < 0 < f(2)$\n\n**Step 2.** 사잇값의 정리에 의해 $f(c) = 0$인 $c \\in (0, 2)$가 존재한다.\n\n**∴ 답: ② $(0,2)$**\n\n① $(-1,0)$: 이 구간은 $f$의 정의역 $[0,2]$ 밖이다.\n③ $(2,3)$: 이 구간도 정의역 밖이다.\n④ $(-1,3)$: 값의 범위이지 $x$의 범위가 아닙니다.\n⑤ $(0,1)$: 사잇값의 정리로는 $(0,2)$까지만 보장된다.\n\n**💡 포인트:** 사잇값의 정리는 '연속함수'에서 '양 끝 함수값의 부호가 다르면' 그 사이에 근이 존재한다는 것이다.",
    "difficulty": "lv1",
    "_qid": "R-0189",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x^3-3x+1$에서 $f(x)=0$이 $(0,1)$에서 근을 가지는가?",
    "answerType": "choice",
    "choices": [
      "근이 있다",
      "근이 없다",
      "판별 불가",
      "두 근",
      "세 근"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항함수는 연속이므로 사잇값의 정리를 적용할 수 있다. 양 끝점에서의 함수값의 부호가 다르면 그 구간에 근이 존재한다.\n\n**Step 1.** 양 끝점의 함수값을 계산한다.\n$f(0) = 0-0+1 = 1 > 0$\n$f(1) = 1-3+1 = -1 < 0$\n\n**Step 2.** $f(0) > 0$, $f(1) < 0$이므로 부호가 다릅니다.\n사잇값의 정리에 의해 $(0,1)$에 $f(c) = 0$인 $c$가 존재한다.\n\n**∴ 답: ① 근이 있다**\n\n② $f(0)f(1) = 1 \\times (-1) < 0$이므로 근이 있다.\n③ 사잇값의 정리로 판별 가능한다.\n④ 사잇값의 정리로는 '최소 1개'만 보장된다.\n⑤ 이 구간에서 세 근은 불가능한다.\n\n**💡 포인트:** $f(a) \\cdot f(b) < 0$이면 $(a,b)$에 근이 최소 하나 존재한다.",
    "difficulty": "lv2",
    "_qid": "R-0190",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x^2-2$에서 양수 정수 $a$로 $(a,a+1)$에서 $f(x)=0$의 근이 있을 때, $a$를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 1",
      "③ 3",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $f(x) = x^2 - 2 = 0$의 근은 $x = \\pm\\sqrt{2}$이다. $\\sqrt{2} \\approx 1.414$이므로 양수 근은 $(1, 2)$ 구간에 있다.\n\n**Step 1.** 양수 정수 $a$에 대해 $f(a)$와 $f(a+1)$의 부호를 확인한다.\n$a = 1$: $f(1) = 1-2 = -1 < 0$, $f(2) = 4-2 = 2 > 0$\n\n**Step 2.** $f(1) < 0$, $f(2) > 0$이므로 부호가 다릅니다.\n사잇값의 정리에 의해 $(1, 2)$에 근이 존재한다.\n따라서 $a = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\sqrt{2} \\approx 1.414$이므로 $a = 1$이면 $(1, 2)$ 구간에 근이 있다.",
    "difficulty": "lv1",
    "_qid": "R-0191",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$, $g$가 $x=a$에서 연속이면 항상 연속인 것은?",
    "answerType": "choice",
    "choices": [
      "$f+g$만",
      "$fg$만",
      "$f/g$만",
      "$f+g$와 $fg$",
      "모두"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 연속함수의 사칙연산에서 합($f+g$)과 곱($fg$)은 항상 연속이지만, 몫($f/g$)은 $g(a) = 0$이면 정의되지 않으므로 연속이 아닐 수 있다.\n\n**Step 1.** 각 연산의 연속성을 확인한다.\n- $f+g$: 연속함수의 합 -> 항상 연속 ✓\n- $fg$: 연속함수의 곱 -> 항상 연속 ✓\n- $f/g$: $g(a) = 0$이면 정의 안 됨 -> 항상 연속은 아님 ✗\n\n**∴ 답: ④ $f+g$와 $fg$**\n\n① $fg$도 연속이다.\n② $f+g$도 연속이다.\n③ $f/g$는 $g(a) \\neq 0$일 때만 연속이다.\n⑤ $f/g$가 항상 연속은 아닙니다.\n\n**💡 포인트:** 연속함수의 합, 차, 곱은 항상 연속이지만, 몫은 분모가 $0$이 아닐 때만 연속이다.",
    "difficulty": "lv2",
    "_qid": "R-0192",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $[a,b]$에서 연속이면 반드시 성립하는 것은?",
    "answerType": "choice",
    "choices": [
      "미분가능",
      "최대·최소 존재",
      "단조증가",
      "$f(a)=f(b)$",
      "유계 아닐 수 있음"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 최대·최소 정리(극값 정리): 닫힌 구간 $[a,b]$에서 연속인 함수는 반드시 최댓값과 최솟값을 가진다. 이는 연속함수의 가장 중요한 성질 중 하나이다.\n\n**Step 1.** 각 선택지를 확인한다.\n① 미분가능: $f(x) = |x|$는 $x=0$에서 연속이지만 미분불가능 -> ✗\n② 최대·최소 존재: 최대·최소 정리에 의해 항상 성립 -> ✓\n③ 단조증가: $f(x) = x^2$은 단조증가가 아님 -> ✗\n④ $f(a)=f(b)$: 일반적으로 성립하지 않음 -> ✗\n⑤ 유계 아닐 수 있음: 닫힌 구간 연속이면 유계 -> ✗\n\n**∴ 답: ② 최대·최소 존재**\n\n**💡 포인트:** 닫힌 구간 $[a,b]$에서의 연속 -> 최대·최소 존재, 사잇값의 정리 성립, 유계.",
    "difficulty": "lv2",
    "_qid": "R-0193",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $[1,3]$에서 연속, $f(1)=2$, $f(3)=8$일 때, 반드시 성립하는 것은?",
    "answerType": "choice",
    "choices": [
      "$f(2)=5$",
      "$f(c)=5$인 $c$ 존재",
      "$f$는 증가",
      "$f(c)=10$ 존재",
      "미분가능"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리에 의해 $f(1) = 2$와 $f(3) = 8$ 사이의 모든 값에 대해 해당 함수값을 갖는 $c$가 $(1,3)$에 존재한다.\n\n**Step 1.** $f(1) = 2 < 5 < 8 = f(3)$이므로\n사잇값의 정리에 의해 $f(c) = 5$인 $c \\in (1,3)$이 존재한다.\n\n**Step 2.** 다른 선택지 검토:\n① $f(2) = 5$: 반드시는 아닙니다 (경로에 따라 다를 수 있음)\n③ 단조증가일 필요 없다\n④ $10 > 8 = f(3)$이므로 보장되지 않는다\n⑤ 연속이 미분가능을 보장하지 않는다\n\n**∴ 답: ② $f(c)=5$인 $c$ 존재**\n\n**💡 포인트:** 사잇값의 정리는 '$f(c) = k$인 $c$가 존재'를 보장하지, '$f(x_0) = k$' (특정 점)를 보장하지 않는다.",
    "difficulty": "lv2",
    "_qid": "R-0195",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $[a,b]$에서 연속이고 $f(a)f(b)<0$이면?",
    "answerType": "choice",
    "choices": [
      "상수함수",
      "$f(c)=0$ 존재",
      "증가함수",
      "미분가능",
      "$f(a)=f(b)$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $f(a)f(b) < 0$은 $f(a)$와 $f(b)$의 부호가 다르다는 뜻이다. 연속함수에서 부호가 바뀌면 사잇값의 정리에 의해 $0$을 지나는 점이 반드시 존재한다.\n\n**Step 1.** $f(a)f(b) < 0$이면\n$f(a) > 0$이고 $f(b) < 0$이거나, $f(a) < 0$이고 $f(b) > 0$이다.\n\n**Step 2.** 어느 경우든 $f(a)$와 $f(b)$ 사이에 $0$이 있으므로\n사잇값의 정리에 의해 $f(c) = 0$인 $c \\in (a,b)$가 존재한다.\n\n**∴ 답: ② $f(c)=0$ 존재**\n\n① 부호가 다르므로 상수함수가 아닙니다.\n③ 단조증가일 필요 없다.\n④ 연속이 미분가능을 보장하지 않는다.\n⑤ $f(a) \\neq f(b)$이다 (부호가 다르므로).\n\n**💡 포인트:** $f(a)f(b) < 0$ = 부호가 다름 = 사잇값의 정리로 근 존재. 이것이 수치해석에서 이분법의 원리이다.",
    "difficulty": "lv1",
    "_qid": "R-0196",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x^5+x-1$에서 $(0,1)$에서 $f(x)=0$의 근의 최소 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 0",
      "③ 1",
      "④ 3",
      "⑤ 6"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리로 근의 존재를 확인한다. 다항함수는 연속이므로 양 끝점의 부호만 확인하면 된다.\n\n**Step 1.** 양 끝점의 함수값을 계산한다.\n$f(0) = 0+0-1 = -1 < 0$\n$f(1) = 1+1-1 = 1 > 0$\n\n**Step 2.** $f(0) < 0$, $f(1) > 0$이므로 부호가 다릅니다.\n사잇값의 정리에 의해 $(0,1)$에 근이 최소 $1$개 존재한다.\n\n**∴ 답: $1$**\n\n**💡 포인트:** 사잇값의 정리는 '최소 1개'의 근 존재만 보장한다. 정확한 근의 개수는 추가 분석이 필요하다.",
    "difficulty": "lv1",
    "_qid": "R-0197",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$: $[0,1] \\to [0,1]$ 연속일 때, $f(c)=c$인 $c$ 존재를 보이려면 보조함수는?",
    "answerType": "choice",
    "choices": [
      "$f(x)+x$",
      "$f(x)-x$",
      "$f(x)\\cdot x$",
      "$f(x)/x$",
      "$f(x)^2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 고정점(부동점) 정리: $f: [0,1] \\to [0,1]$이 연속이면 $f(c) = c$인 고정점 $c$가 존재한다. 이를 증명하기 위해 보조함수 $g(x) = f(x) - x$를 정의한다.\n\n**Step 1.** $g(x) = f(x) - x$로 정의한다.\n\n**Step 2.** 양 끝점의 부호를 확인한다.\n$g(0) = f(0) - 0 = f(0) \\geq 0$ ($f: [0,1] \\to [0,1]$이므로 $f(0) \\geq 0$)\n$g(1) = f(1) - 1 \\leq 0$ ($f(1) \\leq 1$이므로)\n\n**Step 3.** $g(0) \\geq 0$이고 $g(1) \\leq 0$이므로\n사잇값의 정리에 의해 $g(c) = 0$, 즉 $f(c) = c$인 $c \\in [0,1]$이 존재한다.\n\n**∴ 답: ② $f(x)-x$**\n\n① $f(x)+x$: 이 함수의 영점은 $f(c) = -c$이므로 고정점이 아닙니다.\n③ $f(x) \\cdot x$: 영점이 $f(c) = 0$ 또는 $c = 0$이므로 고정점과 무관한다.\n④ $f(x)/x$: $x = 0$에서 정의되지 않는다.\n⑤ $f(x)^2$: 고정점과 무관한다.\n\n**💡 포인트:** $f(c) = c$ iff $f(c) - c = 0$ iff $g(c) = 0$이므로 $g(x) = f(x) - x$를 보조함수로 사용한다.",
    "difficulty": "lv3",
    "_qid": "R-0198",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "연속함수 $f$에서 $f(-1)=3$, $f(2)=-2$일 때, $f(c)=1$ 근이 $(-1,2)$에 있는가?",
    "answerType": "choice",
    "choices": [
      "반드시 있다",
      "없다",
      "알 수 없다",
      "두 개",
      "세 개"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $f(-1) = 3$, $f(2) = -2$이고 $-2 < 1 < 3$이므로, 사잇값의 정리에 의해 $f(c) = 1$인 $c \\in (-1, 2)$가 반드시 존재한다.\n\n**Step 1.** $f(-1) = 3$과 $f(2) = -2$ 사이에 $1$이 있는지 확인한다.\n$f(2) = -2 < 1 < 3 = f(-1)$\n\n**Step 2.** $f$가 $[-1, 2]$에서 연속이고, $1$은 $f(-1)$과 $f(2)$ 사이의 값이므로\n사잇값의 정리에 의해 $f(c) = 1$인 $c \\in (-1, 2)$가 반드시 존재한다.\n\n**∴ 답: ① 반드시 있다**\n\n② $-2 < 1 < 3$이므로 반드시 존재한다.\n③ 사잇값의 정리로 확실히 알 수 있다.\n④ '최소 하나'만 보장되며 정확한 개수는 알 수 없다.\n⑤ 위와 같은 이유이다.\n\n**💡 포인트:** 사잇값의 정리의 핵심은 '연속함수'에서 '두 함수값 사이의 값'은 반드시 달성된다는 것이다.",
    "difficulty": "lv2",
    "_qid": "R-0199",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "연속함수 $f$: $[0,4]$에서 최댓값 $7$, 최솟값 $-3$일 때, 치역에 포함되는 정수의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 11",
      "③ 12",
      "④ 13",
      "⑤ 21"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 닫힌 구간에서 연속인 함수가 최댓값 $M$과 최솟값 $m$을 가지면, 사잇값의 정리에 의해 $m$과 $M$ 사이의 모든 값이 치역에 포함된다. 즉 치역 $\\supseteq [m, M]$이다.\n\n**Step 1.** 최솟값 $-3$, 최댓값 $7$이므로\n사잇값의 정리에 의해 $[-3, 7]$의 모든 값이 치역에 포함된다.\n\n**Step 2.** $[-3, 7]$에 포함되는 정수를 셉니다.\n$-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7$\n총 $11$개\n\n**∴ 답: $11$**\n\n**💡 포인트:** $-3$부터 $7$까지 정수의 개수는 $7-(-3)+1 = 11$개이다.",
    "difficulty": "lv2",
    "_qid": "R-0200",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=2x-1$, $g(x)=x^2$일 때, $g(f(x))$는 모든 실수에서 연속인가?",
    "answerType": "choice",
    "choices": [
      "연속",
      "$x=0$ 불연속",
      "$x=1$ 불연속",
      "$x=1/2$ 불연속",
      "판단 불가"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 연속성 — 두 함수 $f$와 $g$가 모두 연속함수이면, 합성함수 $g(f(x))$도 연속함수이다. 특히 다항함수는 모든 실수에서 연속이므로, 다항함수끼리의 합성도 모든 실수에서 연속이다.\n\n**Step 1.** 합성함수를 구한다.\n$g(f(x)) = g(2x-1) = (2x-1)^2 = 4x^2 - 4x + 1$\n\n**Step 2.** $(2x-1)^2$은 다항함수이므로 모든 실수에서 연속이다.\n\n**∴ 답: ① 연속**\n\n② $x=0$ 불연속: $g(f(0)) = (-1)^2 = 1$로 정상적으로 정의되어 불연속점이 아닙니다.\n③ $x=1$ 불연속: $g(f(1)) = 1$로 문제가 없다.\n④ $x=1/2$ 불연속: $f(1/2)=0$이지만 $g(0)=0$으로 정의되어 연속이다.\n⑤ 판단 불가: 두 함수가 모두 다항함수로 주어졌으므로 판단 가능한다.\n\n**💡 포인트:** 다항함수의 합성은 항상 다항함수이므로, 모든 실수에서 연속이다.",
    "difficulty": "lv1",
    "_qid": "R-0201",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $x=a$에서 연속, $g$가 $f(a)$에서 연속이면, $g(f(x))$는 $x=a$에서?",
    "answerType": "choice",
    "choices": [
      "항상 연속",
      "항상 불연속",
      "알 수 없음",
      "단조일 때만",
      "다항일 때만"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 연속 정리 — $f$가 $x=a$에서 연속이고, $g$가 $f(a)$에서 연속이면, 합성함수 $g \\circ f$는 $x=a$에서 연속이다. 이는 $x \\to a$일 때 $f(x) \\to f(a)$이고, $f(x) \\to f(a)$일 때 $g(f(x)) \\to g(f(a))$이므로 $\\lim_{x \\to a} g(f(x)) = g(f(a))$가 성립하기 때문이다.\n\n**Step 1.** $f$가 $x=a$에서 연속이므로 $\\lim_{x \\to a} f(x) = f(a)$\n\n**Step 2.** $g$가 $f(a)$에서 연속이므로 $\\lim_{t \\to f(a)} g(t) = g(f(a))$\n\n**Step 3.** 따라서 $\\lim_{x \\to a} g(f(x)) = g(f(a))$, 즉 $g \\circ f$는 $x=a$에서 연속이다.\n\n**∴ 답: ① 항상 연속**\n\n② 항상 불연속: 합성함수 연속 정리에 의해 연속이 보장된다.\n③ 알 수 없음: 두 조건이 모두 주어졌으므로 결론을 내릴 수 있다.\n④ 단조일 때만: 단조성은 연속성과 무관한 조건이다.\n⑤ 다항일 때만: 다항함수가 아니어도 연속이면 합성의 연속성이 보장된다.\n\n**💡 포인트:** 합성함수의 연속 정리는 '안쪽 함수가 연속 → 바깥 함수의 정의역으로 극한이 보존 → 바깥 함수가 연속'이라는 논리 흐름이다.",
    "difficulty": "lv2",
    "_qid": "R-0202",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x^2-5x+4$에서 $(3,5)$에 속하는 $f(x)=0$의 근을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 4",
      "③ 6",
      "④ 7",
      "⑤ 14"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 이차방정식의 근과 구간 — $f(x) = x^2 - 5x + 4$를 인수분해하여 근을 구한 뒤, 주어진 구간 $(3,5)$에 속하는 근을 찾는다. 다항함수는 연속이므로 사잇값의 정리도 적용할 수 있지만, 직접 근을 구하는 것이 더 빠릅니다.\n\n**Step 1.** $f(x)$를 인수분해한다.\n$f(x) = x^2 - 5x + 4 = (x-1)(x-4) = 0$\n\n**Step 2.** 근은 $x = 1$ 또는 $x = 4$이다.\n\n**Step 3.** $(3, 5)$에 속하는 근은 $x = 4$이다.\n($x = 1$은 구간 $(3, 5)$ 밖에 있다.)\n\n**∴ 답: $4$**\n\n**💡 포인트:** 이차방정식의 근을 구간에서 찾을 때는 인수분해로 모든 근을 구한 뒤 구간 내의 근을 선택한다.",
    "difficulty": "lv2",
    "_qid": "R-0203",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $\\mathbb{R}$에서 연속이면 항상 성립하는 것은?",
    "answerType": "choice",
    "choices": [
      "최댓값 존재",
      "최솟값 존재",
      "유계",
      "임의의 폐구간에서 최대·최소",
      "$f(c)=0$ 존재"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 최대·최소 정리(극값 정리) — 함수 $f$가 폐구간 $[a,b]$에서 연속이면, $f$는 $[a,b]$에서 반드시 최댓값과 최솟값을 가진다. 이 정리는 폐구간에서의 연속함수에만 적용된다. 전체 실수에서 연속인 함수라도, 임의의 폐구간을 잡으면 그 폐구간에서 최대·최소가 보장된다.\n\n**Step 1.** ①②③ 검토: $f(x) = x$는 $\\mathbb{R}$에서 연속이지만, 전체 $\\mathbb{R}$에서 최댓값·최솟값이 없고 유계가 아닙니다.\n\n**Step 2.** ⑤ 검토: $f(x) = 1$(상수)은 연속이지만 $f(c) = 0$인 $c$가 존재하지 않는다.\n\n**Step 3.** ④ 검토: $f$가 $\\mathbb{R}$에서 연속이면 임의의 폐구간 $[a,b]$에서도 연속이므로, 최대·최소 정리에 의해 반드시 최대·최소를 가진다.\n\n**∴ 답: ④ 임의의 폐구간에서 최대·최소**\n\n① 최댓값 존재: $f(x) = x$처럼 $\\mathbb{R}$ 전체에서는 최댓값이 없을 수 있다.\n② 최솟값 존재: 마찬가지로 전체 $\\mathbb{R}$에서 최솟값이 없을 수 있다.\n③ 유계: $f(x) = x$는 유계가 아닙니다.\n⑤ $f(c) = 0$ 존재: $f(x) = 1$은 영점이 없다.\n\n**💡 포인트:** 최대·최소 정리의 핵심 조건은 '폐구간'과 '연속'이다. 개구간이나 전체 실수에서는 최대·최소가 보장되지 않는다.",
    "difficulty": "lv3",
    "_qid": "R-0204",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=1/x$가 $(0,1)$에서 최댓값을 갖지 않는 이유는?",
    "answerType": "choice",
    "choices": [
      "연속이 아니기 때문",
      "개구간이고 위로 유계가 아니기 때문",
      "$f>0$이기 때문",
      "정의역이 유한하기 때문",
      "함수값이 모두 정수이기 때문"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 최대·최소 정리의 조건 — 최대·최소 정리는 **폐구간** $[a,b]$에서 연속인 함수에 대해 최대·최소의 존재를 보장한다. $f(x) = 1/x$는 $(0,1)$에서 연속이지만, 개구간이고 $x \\to 0^+$일 때 $f(x) \\to +\\infty$이므로 위로 유계가 아니다.\n\n**Step 1.** $f(x) = 1/x$는 $(0,1)$에서 연속이다. (①은 거짓)\n\n**Step 2.** $x \\to 0^+$이면 $f(x) = 1/x \\to +\\infty$이므로 위로 유계가 아니다. 개구간이기 때문에 끝점 $x=0$이 포함되지 않아 함수값이 한없이 커진다.\n\n**Step 3.** 따라서 최댓값이 존재하지 않는 근본적 이유는 개구간이면서 위로 유계가 아니기 때문이다.\n\n**∴ 답: ② 개구간이고 위로 유계가 아니기 때문**\n\n① 연속이 아니기 때문: $f(x) = 1/x$는 $(0,1)$에서 연속이다.\n③ $f > 0$이기 때문: 양수인 것은 최댓값 존재와 무관하다.\n④ 정의역이 유한하기 때문: 정의역의 유한성은 핵심 이유가 아니다.\n⑤ 함수가 단조감소이기 때문: 단조감소이더라도 폐구간이면 최댓값이 존재한다.\n\n**💡 포인트:** 최대·최소 정리는 반드시 '폐구간 + 연속' 조건이 필요하다. 개구간에서는 연속이어도 유계가 아닐 수 있어 최대·최소가 보장되지 않는다.",
    "difficulty": "lv2",
    "_qid": "R-0205",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x^3-x$에 대하여, 구간 $(0,2)$에 방정식 $x^3-x=2$의 실근이 적어도 하나 존재함을 보이시오. (사잇값의 정리 이용)",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 2",
      "③ 5",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리 — $f$가 $[a,b]$에서 연속이고 $f(a) \\neq f(b)$이면, $f(a)$와 $f(b)$ 사이의 임의의 값 $k$에 대해 $f(c) = k$인 $c \\in (a,b)$가 존재한다.\n\n**Step 1.** $f(0) = 0$, $f(2) = 6$이고, $f(x) = x^3 - x$는 다항함수이므로 $[0,2]$에서 연속이다.\n\n**Step 2.** $k = 2$로 놓으면 $0 < 2 < 6$, 즉 $f(0) < 2 < f(2)$이므로 사잇값의 정리에 의해 $f(c) = 2$인 $c \\in (0, 2)$가 존재한다.\n\n**Step 3.** 문제에서 구하는 값은 $0 + 2 = 2$이다.\n\n**∴ 답: $2$**\n\n**💡 포인트:** 사잇값의 정리는 '근의 존재성'을 보이는 데 핵심적인 정리이다. $f(a)$와 $f(b)$ 사이의 값이면 반드시 그 값을 가지는 점이 구간 내에 존재한다.",
    "difficulty": "lv2",
    "_qid": "R-0206",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "연속함수 $f$에서 $f(a)>0$이면 $x=a$ 근방에서 $f(x)>0$인 구간이 존재하는가?",
    "answerType": "choice",
    "choices": [
      "항상 존재",
      "존재 안함",
      "미분가능해야",
      "$f(a)>1$이어야",
      "단조함수여야"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 연속함수의 부호 보존 성질 — $f$가 $x = a$에서 연속이고 $f(a) > 0$이면, $a$를 포함하는 어떤 열린구간 $(a-\\delta, a+\\delta)$가 존재하여 이 구간의 모든 $x$에서 $f(x) > 0$이다. 이는 연속의 $\\epsilon$-$\\delta$ 정의에서 $\\epsilon = f(a) > 0$으로 놓으면 바로 증명된다.\n\n**Step 1.** $f$가 $x = a$에서 연속이므로, 임의의 $\\epsilon > 0$에 대해 $|x-a| < \\delta$이면 $|f(x) - f(a)| < \\epsilon$인 $\\delta > 0$이 존재한다.\n\n**Step 2.** $\\epsilon = f(a) > 0$으로 놓으면, $|f(x) - f(a)| < f(a)$이므로 $0 < f(x) < 2f(a)$이다.\n\n**Step 3.** 따라서 $(a - \\delta, a + \\delta)$에서 $f(x) > 0$이다.\n\n**∴ 답: ① 항상 존재**\n\n② 존재 안함: 연속함수의 부호 보존 성질에 의해 항상 존재한다.\n③ 미분가능해야: 미분가능성은 불필요하고, 연속이면 충분한다.\n④ $f(a) > 1$이어야: $f(a) > 0$이기만 하면 된다.\n⑤ 단조함수여야: 단조성은 불필요하다.\n\n**💡 포인트:** 연속함수의 부호 보존 성질은 연속의 정의로부터 직접 유도된다. $f(a) \\neq 0$이면 $a$ 근방에서 부호가 보존된다.",
    "difficulty": "lv2",
    "_qid": "R-0207",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$[0,1]$에서 연속이 아닌 함수는?",
    "answerType": "choice",
    "choices": [
      "$x^2$",
      "$\\sin(\\pi x)$",
      "$|x-1/2|$",
      "$1/x$",
      "$\\sqrt{x}$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 함수의 연속성을 판단하려면 해당 구간에서 함수가 정의되고 극한값과 함수값이 일치하는지 확인한다. 특히 분모가 $0$이 되는 점에서는 함수가 정의되지 않으므로 연속이 될 수 없다.\n\n**Step 1.** 각 함수를 $[0, 1]$에서 확인한다.\n- ① $x^2$: 다항함수 → 모든 곳에서 연속 ✓\n- ② $\\sin(\\pi x)$: 삼각함수의 합성 → 연속 ✓\n- ③ $|x - 1/2|$: 절댓값 함수 → 연속 ✓\n- ⑤ $\\sqrt{x}$: $x \\geq 0$에서 연속 → $[0,1]$에서 연속 ✓\n\n**Step 2.** ④ $1/x$: $x = 0$에서 정의되지 않는다. $[0, 1]$은 $x = 0$을 포함하므로 이 구간에서 연속이 아닙니다.\n\n**∴ 답: ④ $1/x$**\n\n① $x^2$: 다항함수는 모든 실수에서 연속이다.\n② $\\sin(\\pi x)$: 연속함수의 합성이므로 연속이다.\n③ $|x-1/2|$: 절댓값 함수는 연속이다 (꼭짓점에서도 연속).\n⑤ $\\sqrt{x}$: $[0, 1]$에서 정의되고 연속이다.\n\n**💡 포인트:** 연속성 판단 시, 함수가 해당 구간의 모든 점에서 '정의되는지'를 먼저 확인한다. 정의되지 않으면 연속일 수 없다.",
    "difficulty": "lv1",
    "_qid": "R-0208",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f$가 $[1,5]$에서 연속, $f(1)=-2$, $f(5)=6$일 때, $-2<k<6$인 정수의 개수를 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 4",
      "③ 7",
      "④ 8",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리 — $f$가 $[a,b]$에서 연속이고 $f(a) \\neq f(b)$이면, $f(a)$와 $f(b)$ 사이의 모든 값을 $f$가 가진다. 따라서 $-2$와 $6$ 사이(열린구간)의 모든 정수 $k$에 대해 $f(c) = k$인 $c$가 존재한다.\n\n**Step 1.** $-2 < k < 6$을 만족하는 정수를 나열한다.\n$k = -1, 0, 1, 2, 3, 4, 5$\n\n**Step 2.** 개수를 셉니다.\n$-1, 0, 1, 2, 3, 4, 5$ → 총 $7$개\n\n**∴ 답: $7$**\n\n**💡 포인트:** 사잇값의 정리에 의해 $f(1) = -2$와 $f(5) = 6$ 사이의 모든 값을 함수가 가지므로, 열린구간 $(-2, 6)$에 속하는 정수를 모두 세면 된다.",
    "difficulty": "lv2",
    "_qid": "R-0209",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=e^{-x^2}$은 폐구간 $[-1,1]$에서 최대·최소를 모두 가지는가?",
    "answerType": "choice",
    "choices": [
      "최댓값만",
      "최솟값만",
      "둘 다",
      "최대 또는 최소 하나",
      "둘 다 아닐 수 있음"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 폐구간에서 연속인 함수는 최대·최소 정리에 의해 최댓값과 최솟값을 모두 가진다.\n\n**Step 1.** $f(x) = e^{-x^2}$은 모든 실수에서 연속이므로 $[-1,1]$에서도 연속이다.\n\n**Step 2.** 최대·최소 정리에 의해 폐구간 $[-1,1]$에서 최댓값과 최솟값이 모두 존재한다.\n\n**Step 3.** 확인: $f'(x) = -2xe^{-x^2} = 0$에서 $x = 0$. $f(0) = 1$ (최댓값), $f(-1) = f(1) = e^{-1} \\approx 0.368$ (최솟값).\n\n**∴ 답: ③ 둘 다**\n\n① 최댓값만: 최솟값도 존재한다 ($f(\\pm1) = e^{-1}$).\n② 최솟값만: 최댓값도 존재한다 ($f(0) = 1$).\n④ 최대 또는 최소 하나: 폐구간에서 연속이면 둘 다 보장된다.\n⑤ 둘 다 아닐 수 있음: 폐구간 + 연속 조건이 충족되므로 둘 다 존재한다.\n\n**💡 포인트:** 최대·최소 정리의 핵심 조건은 (1) 폐구간, (2) 연속이다. 두 조건이 모두 만족되면 최댓값과 최솟값이 반드시 존재한다.",
    "difficulty": "lv4",
    "_qid": "R-0210",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x-\\cos x$에서 $f(0)=-1$, $f(\\pi)=\\pi+1$이면, $x=\\cos x$의 근이 있는 구간은?",
    "answerType": "choice",
    "choices": [
      "$(-\\pi,0)$",
      "$(0,\\pi)$",
      "$(\\pi,2\\pi)$",
      "$(-1,0)$",
      "$(1,2)$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리를 이용한 근의 존재 증명 — 방정식 $x = \\cos x$를 $f(x) = x - \\cos x = 0$으로 변환한다. $f$가 연속이고 $f(a) < 0 < f(b)$이면, $(a, b)$에서 $f(c) = 0$인 $c$가 존재한다.\n\n**Step 1.** $f(x) = x - \\cos x$로 놓으면, $x = \\cos x$의 근은 $f(x) = 0$의 근과 같다.\n\n**Step 2.** $f(0) = 0 - \\cos 0 = 0 - 1 = -1 < 0$\n$f(\\pi) = \\pi - \\cos \\pi = \\pi - (-1) = \\pi + 1 > 0$\n\n**Step 3.** $f(0) < 0 < f(\\pi)$이고 $f$는 연속이므로, 사잇값의 정리에 의해 $(0, \\pi)$에서 $f(c) = 0$인 $c$가 존재한다.\n\n**∴ 답: ② $(0,\\pi)$**\n\n① $(-\\pi, 0)$: $f(-\\pi) = -\\pi + 1 < 0$, $f(0) = -1 < 0$이므로 부호 변화가 없다.\n③ $(\\pi, 2\\pi)$: 이 구간에서도 근이 있을 수 있지만, 주어진 정보로 직접 확인되는 것은 $(0, \\pi)$이다.\n④ $(-1, 0)$, ⑤ $(0, 1)$: 더 좁은 구간이지만 주어진 정보로는 확인하기 어렵다.\n\n**💡 포인트:** 방정식의 근의 존재를 보이려면 $g(x) = 0$ 형태로 변환한 뒤, 부호가 바뀌는 구간을 찾아 사잇값의 정리를 적용한다.",
    "difficulty": "lv2",
    "_qid": "R-0211",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=x^4-x-1$에서 $f(1)=-1<0$, $f(2)=13>0$이므로 $(1,2)$에서 근이 존재한다. 이 논리에 사용된 정리는?",
    "answerType": "choice",
    "choices": [
      "평균값 정리",
      "사잇값의 정리",
      "롤의 정리",
      "최대·최소 정리",
      "로피탈 정리"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리(중간값의 정리) — 연속함수 $f$가 $[a,b]$에서 $f(a)$와 $f(b)$의 부호가 다르면, $(a,b)$에서 $f(c) = 0$인 $c$가 존재한다. 이는 연속함수의 그래프가 '끊어지지 않고' 이어져 있어, $x$축을 반드시 지나기 때문이다.\n\n**Step 1.** $f(1) = 1 - 1 - 1 = -1 < 0$\n\n**Step 2.** $f(2) = 16 - 2 - 1 = 13 > 0$\n\n**Step 3.** $f(1) < 0 < f(2)$이고 $f$는 다항함수(연속)이므로, **사잇값의 정리**에 의해 $(1, 2)$에서 $f(c) = 0$인 $c$가 존재한다.\n\n**∴ 답: ② 사잇값의 정리**\n\n① 평균값 정리: 미분값과 평균변화율의 관계에 대한 정리이다.\n③ 롤의 정리: $f(a) = f(b)$일 때 $f'(c) = 0$인 점의 존재에 대한 정리이다.\n④ 최대·최소 정리: 폐구간에서 최대·최소의 존재에 대한 정리이다.\n⑤ 로피탈 정리: 부정형 극한을 계산하는 정리이다.\n\n**💡 포인트:** 부호 변화 → 근의 존재를 보이는 데 사용되는 정리는 사잇값의 정리이다.",
    "difficulty": "lv1",
    "_qid": "R-0212",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity_prop",
    "type": "연속함수 성질",
    "problem": "$f(x)=2x-3$이 $[0,3]$에서 연속이고 $f(0)=-3$, $f(3)=3$입니다. $f(c)=0$인 $c$에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 3",
      "③ 6",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 사잇값의 정리와 일차방정식의 근 — 사잇값의 정리에 의해 $f(0) = -3 < 0 < 3 = f(3)$이므로 $(0, 3)$에서 $f(c) = 0$인 $c$가 존재한다. 일차함수는 근을 직접 구한다.\n\n**Step 1.** $f(c) = 0$에서 $2c - 3 = 0$\n\n**Step 2.** $c = \\dfrac{3}{2}$\n\n**Step 3.** $c \\times 2 = \\dfrac{3}{2} \\times 2 = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** 일차함수는 근을 직접 구할 수 있지만, 사잇값의 정리를 통해 근의 존재를 먼저 보장할 수 있다.",
    "difficulty": "lv1",
    "_qid": "R-0213",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^2+ax-2}{x-1}$이 존재할 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미정계수 결정 (분수함수의 극한) — $\\lim_{x \\to c} \\dfrac{f(x)}{g(x)}$에서 $g(c) = 0$이면, 극한이 존재하려면 반드시 $f(c) = 0$이어야 한다 (그렇지 않으면 $\\pm\\infty$로 발산). 이 조건으로 미지수를 결정한다.\n\n**Step 1.** $x \\to 1$일 때 분모 $x - 1 \\to 0$이므로, 극한이 존재하려면 분자도 $0$이어야 한다.\n$f(1) = 1 + a - 2 = a - 1 = 0$\n\n**Step 2.** $a = 1$\n\n**Step 3.** 검증: $a = 1$이면 $\\dfrac{x^2 + x - 2}{x - 1} = \\dfrac{(x-1)(x+2)}{x-1} = x + 2 \\to 3$ (극한 존재 확인)\n\n**∴ 답: ③ $1$**\n\n① $a = -1$: $f(1) = 1 - 1 - 2 = -2 \\neq 0$이므로 극한이 발산한다.\n② $a = 0$: $f(1) = 1 + 0 - 2 = -1 \\neq 0$이므로 극한이 발산한다.\n④ $a = 2$: $f(1) = 1 + 2 - 2 = 1 \\neq 0$이므로 극한이 발산한다.\n⑤ $a = 3$: $f(1) = 1 + 3 - 2 = 2 \\neq 0$이므로 극한이 발산한다.\n\n**💡 포인트:** 분모 → 0이면 극한이 존재하기 위해 분자 → 0 (필요조건). 이것이 미정계수 결정의 기본 원리이다.",
    "difficulty": "lv2",
    "_qid": "R-0214",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 2}\\dfrac{x^2+ax+b}{x-2}=7$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -2",
      "② 3",
      "③ 5",
      "④ 8",
      "⑤ 13"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 극한값이 유한한 경우의 미정계수 — 분모가 $0$으로 가는데 극한이 유한한 값($7$)이면, 분자도 반드시 $0$이어야 한다. 이후 인수분해하여 약분한 뒤 극한값 조건을 적용한다.\n\n**Step 1.** 분모 $x - 2 \\to 0$이므로 분자도 $0$이어야 한다.\n$f(2) = 4 + 2a + b = 0$ ... ①\n\n**Step 2.** 분자 $x^2 + ax + b = (x - 2)(x + c)$ 형태로 인수분해된다.\n약분하면 $\\lim_{x \\to 2}(x + c) = 2 + c = 7$이므로 $c = 5$\n즉 $x^2 + ax + b = (x - 2)(x + 5) = x^2 + 3x - 10$\n\n**Step 3.** 따라서 $a = 3$, $b = -10$\n(검증: ①에서 $4 + 6 - 10 = 0$ ✓)\n\n**∴ 답: $3$**\n\n**💡 포인트:** 분모가 $(x - c)$이고 극한이 유한하면, ① 분자에 $x = c$를 대입하여 $0$이 되게 하고, ② 약분 후 극한값 조건을 사용하여 미지수를 결정한다.",
    "difficulty": "lv2",
    "_qid": "R-0215",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to -1}\\dfrac{x^2+ax+b}{x+1}=4$일 때, $a-b$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미정계수 결정의 2단계 — (1) 분모 → 0 조건에서 분자 → 0으로 관계식 도출, (2) 약분 후 극한값 조건으로 나머지 미지수 결정.\n\n**Step 1.** 분모 $x + 1 \\to 0$이므로 분자도 $x = -1$에서 $0$이어야 한다.\n$(-1)^2 + a(-1) + b = 1 - a + b = 0$ ... ①\n\n**Step 2.** 분자가 $(x + 1)$을 인수로 가지므로\n$x^2 + ax + b = (x + 1)(x + c)$\n전개: $x^2 + (1+c)x + c$\n$a = 1 + c$, $b = c$\n\n**Step 3.** 약분 후 극한: $\\lim_{x \\to -1}(x + c) = -1 + c = 4$이므로 $c = 5$\n따라서 $a = 6$, $b = 5$\n$a - b = 6 - 5 = 1$\n\n**∴ 답: ① $1$**\n\n② $2$: $a$나 $b$를 잘못 계산한 경우이다.\n③ $3$: 극한값 조건을 잘못 적용한 경우이다.\n④ $4$: 극한값 $4$를 $a - b$로 착각한 경우이다.\n⑤ $5$: $b = 5$만 구한 경우이다.\n\n**💡 포인트:** 미지수가 2개일 때는 '분자 = 0' 조건과 '극한값' 조건 두 개의 방정식으로 연립한다.",
    "difficulty": "lv2",
    "_qid": "R-0216",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin ax}{\\sin 3x}=2$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 6",
      "③ 8",
      "④ 11",
      "⑤ 16"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 삼각함수 극한의 기본 공식 — $\\lim_{x \\to 0} \\dfrac{\\sin kx}{kx} = 1$을 이용하면, $\\lim_{x \\to 0} \\dfrac{\\sin ax}{\\sin bx} = \\dfrac{a}{b}$가 성립한다. 이는 $\\dfrac{\\sin ax}{\\sin bx} = \\dfrac{\\sin ax}{ax} \\cdot \\dfrac{bx}{\\sin bx} \\cdot \\dfrac{a}{b}$로 분해하면 증명된다.\n\n**Step 1.** $\\lim_{x \\to 0} \\dfrac{\\sin ax}{\\sin 3x} = \\dfrac{a}{3}$\n\n**Step 2.** $\\dfrac{a}{3} = 2$이므로 $a = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{\\sin ax}{\\sin bx} = \\dfrac{a}{b}$는 수능에서 자주 출제되는 핵심 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0217",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan ax}{5x}=3$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$5$",
      "$10$",
      "$15$",
      "$20$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0} \\dfrac{\\tan kx}{kx} = 1$이므로 $\\lim_{x \\to 0} \\dfrac{\\tan ax}{x} = a$이다. 이는 $\\tan x \\approx x$ ($x \\to 0$)이라는 근사에서 비롯된다.\n\n**Step 1.** $\\lim_{x \\to 0} \\dfrac{\\tan ax}{5x} = \\dfrac{a}{5}$\n\n($\\dfrac{\\tan ax}{5x} = \\dfrac{\\tan ax}{ax} \\cdot \\dfrac{a}{5}$이고, $\\lim_{x \\to 0}\\dfrac{\\tan ax}{ax} = 1$)\n\n**Step 2.** $\\dfrac{a}{5} = 3$이므로 $a = 15$\n\n**∴ 답: ④ $15$**\n\n① $a = 3$: $\\dfrac{3}{5} \\neq 3$이다.\n② $a = 5$: $\\dfrac{5}{5} = 1 \\neq 3$이다.\n③ $a = 10$: $\\dfrac{10}{5} = 2 \\neq 3$이다.\n⑤ $a = 20$: $\\dfrac{20}{5} = 4 \\neq 3$이다.\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{\\tan ax}{bx} = \\dfrac{a}{b}$ 공식을 기억하면 빠르게 풀 수 있다.",
    "difficulty": "lv2",
    "_qid": "R-0218",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{ax}-1}{3x}=2$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 6",
      "③ 8",
      "④ 9",
      "⑤ 16"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 지수함수 극한의 기본 공식 — $\\lim_{x \\to 0} \\dfrac{e^{kx} - 1}{kx} = 1$이므로 $\\lim_{x \\to 0} \\dfrac{e^{ax} - 1}{x} = a$이다. 이는 $e^t - 1 \\approx t$ ($t \\to 0$)이라는 근사에서 비롯된다.\n\n**Step 1.** $\\lim_{x \\to 0} \\dfrac{e^{ax} - 1}{3x} = \\dfrac{a}{3}$\n\n($\\dfrac{e^{ax}-1}{3x} = \\dfrac{e^{ax}-1}{ax} \\cdot \\dfrac{a}{3}$이고, $\\lim_{x \\to 0}\\dfrac{e^{ax}-1}{ax} = 1$)\n\n**Step 2.** $\\dfrac{a}{3} = 2$이므로 $a = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{e^{ax} - 1}{bx} = \\dfrac{a}{b}$는 수능 단골 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0219",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{ax+4}-2}{x}=3$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$24$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식의 극한과 유리화 — $\\dfrac{\\sqrt{ax+4}-2}{x}$는 $0/0$ 부정형이므로, 분자를 유리화하여 계산한다. $\\sqrt{f(x)} - c$ 형태는 $(\\sqrt{f(x)} - c)(\\sqrt{f(x)} + c) = f(x) - c^2$를 이용한다.\n\n**Step 1.** 분자·분모에 $\\sqrt{ax+4}+2$를 곱한다.\n$\\dfrac{\\sqrt{ax+4}-2}{x} \\cdot \\dfrac{\\sqrt{ax+4}+2}{\\sqrt{ax+4}+2} = \\dfrac{(ax+4)-4}{x(\\sqrt{ax+4}+2)} = \\dfrac{ax}{x(\\sqrt{ax+4}+2)}$\n\n**Step 2.** 약분한다.\n$= \\dfrac{a}{\\sqrt{ax+4}+2}$\n\n**Step 3.** $x \\to 0$을 대입한다.\n$\\dfrac{a}{\\sqrt{4}+2} = \\dfrac{a}{4} = 3$\n\n**Step 4.** $a = 12$\n\n**∴ 답: ④ $12$**\n\n① $a = 6$: $\\dfrac{6}{4} = \\dfrac{3}{2} \\neq 3$이다.\n② $a = 8$: $\\dfrac{8}{4} = 2 \\neq 3$이다.\n③ $a = 10$: $\\dfrac{10}{4} = \\dfrac{5}{2} \\neq 3$이다.\n⑤ $a = 24$: $\\dfrac{24}{4} = 6 \\neq 3$이다.\n\n**💡 포인트:** 무리식이 포함된 극한에서는 유리화가 핵심 테크닉이다. $\\dfrac{\\sqrt{ax+b}-c}{x}$의 극한은 $\\dfrac{a}{2c}$이다 ($b = c^2$일 때).",
    "difficulty": "lv2",
    "_qid": "R-0220",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+ax}-x)=5$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 5",
      "③ 7",
      "④ 10",
      "⑤ 12"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\infty - \\infty$ 부정형의 유리화 — $\\sqrt{x^2 + ax} - x$ 형태는 분자·분모에 $\\sqrt{x^2+ax}+x$를 곱하여 유리화한다. 일반적으로 $\\lim_{x \\to \\infty}(\\sqrt{x^2+px+q}-x) = \\dfrac{p}{2}$가 성립한다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{x^2+ax}-x = \\dfrac{(x^2+ax)-x^2}{\\sqrt{x^2+ax}+x} = \\dfrac{ax}{\\sqrt{x^2+ax}+x}$\n\n**Step 2.** 분자·분모를 $x$로 나눕니다.\n$= \\dfrac{a}{\\sqrt{1+a/x}+1}$\n\n**Step 3.** $x \\to \\infty$이면 $a/x \\to 0$이므로\n$\\to \\dfrac{a}{1+1} = \\dfrac{a}{2} = 5$\n\n**Step 4.** $a = 10$\n\n**∴ 답: $10$**\n\n**💡 포인트:** $\\lim_{x \\to \\infty}(\\sqrt{x^2+px+q}-x) = \\dfrac{p}{2}$는 수능 필수 공식이다. 유리화 후 최고차항으로 나누는 것이 핵심이다.",
    "difficulty": "lv2",
    "_qid": "R-0221",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\ln(1+ax)}{\\sin 2x}=3$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 로그·삼각함수 극한의 결합 — $\\lim_{x \\to 0} \\dfrac{\\ln(1+kx)}{kx} = 1$이므로 $\\lim_{x \\to 0} \\dfrac{\\ln(1+ax)}{x} = a$이고, $\\lim_{x \\to 0} \\dfrac{\\sin bx}{bx} = 1$이므로 $\\lim_{x \\to 0} \\dfrac{\\sin 2x}{x} = 2$이다.\n\n**Step 1.** 극한을 분리한다.\n$\\dfrac{\\ln(1+ax)}{\\sin 2x} = \\dfrac{\\ln(1+ax)}{ax} \\cdot \\dfrac{2x}{\\sin 2x} \\cdot \\dfrac{a}{2}$\n\n**Step 2.** $x \\to 0$이면 각 부분의 극한이 $1$이므로\n$\\to 1 \\cdot 1 \\cdot \\dfrac{a}{2} = \\dfrac{a}{2}$\n\n**Step 3.** $\\dfrac{a}{2} = 3$이므로 $a = 6$\n\n**∴ 답: ④ $6$**\n\n① $a = 2$: $\\dfrac{2}{2} = 1 \\neq 3$이다.\n② $a = 3$: $\\dfrac{3}{2} \\neq 3$이다.\n③ $a = 4$: $\\dfrac{4}{2} = 2 \\neq 3$이다.\n⑤ $a = 8$: $\\dfrac{8}{2} = 4 \\neq 3$이다.\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{\\ln(1+ax)}{\\sin bx} = \\dfrac{a}{b}$는 세 가지 기본 극한($\\sin$, $e^x$, $\\ln$)을 결합한 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0222",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{4x^2+ax+1}-2x)=3$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{Ax^2+Bx+C}-\\sqrt{A}\\,x$ 형태의 극한 — 유리화 후 $\\lim_{x \\to \\infty}(\\sqrt{Ax^2+Bx+C}-\\sqrt{A}\\,x) = \\dfrac{B}{2\\sqrt{A}}$가 성립한다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{4x^2+ax+1}-2x = \\dfrac{4x^2+ax+1-4x^2}{\\sqrt{4x^2+ax+1}+2x} = \\dfrac{ax+1}{\\sqrt{4x^2+ax+1}+2x}$\n\n**Step 2.** 분자·분모를 $x$로 나눕니다.\n$= \\dfrac{a + 1/x}{\\sqrt{4+a/x+1/x^2}+2}$\n\n**Step 3.** $x \\to \\infty$이면\n$\\to \\dfrac{a}{\\sqrt{4}+2} = \\dfrac{a}{4} = 3$\n\n**Step 4.** $a = 12$\n\n**∴ 답: ④ $12$**\n\n① $a = 6$: $\\dfrac{6}{4} = \\dfrac{3}{2} \\neq 3$이다.\n② $a = 8$: $\\dfrac{8}{4} = 2 \\neq 3$이다.\n③ $a = 10$: $\\dfrac{10}{4} = \\dfrac{5}{2} \\neq 3$이다.\n⑤ $a = 14$: $\\dfrac{14}{4} = \\dfrac{7}{2} \\neq 3$이다.\n\n**💡 포인트:** $\\sqrt{Ax^2+Bx+C}-\\sqrt{A}\\,x$의 극한은 $\\dfrac{B}{2\\sqrt{A}}$이다. 여기서 $A = 4$이므로 $\\dfrac{a}{2 \\times 2} = \\dfrac{a}{4}$이다.",
    "difficulty": "lv3",
    "_qid": "R-0223",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 5x+\\sin ax}{x}=8$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 3",
      "③ 5",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 삼각함수 극한의 선형성 — $\\lim_{x \\to 0} \\dfrac{\\sin kx}{x} = k$이므로, 합의 극한은 $\\lim_{x \\to 0} \\dfrac{\\sin 5x + \\sin ax}{x} = 5 + a$이다.\n\n**Step 1.** 극한을 분리한다.\n$\\lim_{x \\to 0} \\dfrac{\\sin 5x}{x} + \\lim_{x \\to 0} \\dfrac{\\sin ax}{x} = 5 + a$\n\n**Step 2.** $5 + a = 8$이므로 $a = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** 극한의 합은 각 극한의 합과 같다. $\\lim_{x \\to 0} \\dfrac{\\sin kx}{x} = k$를 각각 적용하면 된다.",
    "difficulty": "lv2",
    "_qid": "R-0224",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to -1}\\dfrac{x^2-(a+1)x+a}{x^2-1}$이 존재할 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분모가 $0$이 되는 점에서 극한이 존재하려면 분자도 $0$이어야 한다. 분모 $x^2 - 1 = (x+1)(x-1)$이므로 $x = -1$에서 분모 → $0$이다.\n\n**Step 1.** $x = -1$에서 분모: $(-1)^2 - 1 = 0$ ✓\n분자도 $0$이어야 한다: $1 - (a+1)(-1) + a = 1 + a + 1 + a = 2 + 2a = 0$\n\n**Step 2.** $2 + 2a = 0$이므로 $a = -1$\n\n**Step 3.** 검증: $a = -1$이면\n$\\dfrac{x^2 - 0 \\cdot x + (-1)}{x^2 - 1} = \\dfrac{x^2 - 1}{x^2 - 1} = 1$ ($x \\neq \\pm 1$)\n극한값 = $1$ (존재 ✓)\n\n**∴ 답: ② $-1$**\n\n① $a = -2$: 분자$= 1 + 2 + 1 - 2 = 2 \\neq 0$이므로 극한이 발산한다.\n③ $a = 0$: 분자$= 1 + 1 + 0 = 2 \\neq 0$이다.\n④ $a = 1$: 분자$= 1 + 2 + 1 = 4 \\neq 0$이다.\n⑤ $a = 2$: 분자$= 1 + 3 + 2 = 6 \\neq 0$이다.\n\n**💡 포인트:** 분모 → $0$일 때 극한 존재 조건은 분자 → $0$이다. $x = c$를 분자에 대입하여 $0$이 되게 하는 미지수를 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0225",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to \\infty}\\dfrac{ax^2+3x-1}{2x^2-x+4}=3$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 유리함수의 무한대 극한 — 분자·분모가 같은 차수의 다항식이면, 극한값은 최고차항의 계수의 비이다. 즉 $\\lim_{x \\to \\infty} \\dfrac{ax^n + \\cdots}{bx^n + \\cdots} = \\dfrac{a}{b}$.\n\n**Step 1.** 분자·분모 모두 $x^2$의 최고차항을 가진다.\n$\\lim_{x \\to \\infty} \\dfrac{ax^2+3x-1}{2x^2-x+4} = \\dfrac{a}{2}$\n\n**Step 2.** $\\dfrac{a}{2} = 3$이므로 $a = 6$\n\n**∴ 답: ④ $6$**\n\n① $a = 2$: $\\dfrac{2}{2} = 1 \\neq 3$이다.\n② $a = 3$: $\\dfrac{3}{2} \\neq 3$이다.\n③ $a = 4$: $\\dfrac{4}{2} = 2 \\neq 3$이다.\n⑤ $a = 8$: $\\dfrac{8}{2} = 4 \\neq 3$이다.\n\n**💡 포인트:** 분자·분모가 같은 차수일 때 무한대 극한은 최고차항의 계수의 비이다.",
    "difficulty": "lv1",
    "_qid": "R-0226",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{ax+b\\sin x}{x}=5$일 때, $a+b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 0",
      "② 4",
      "③ 5",
      "④ 9",
      "⑤ 15"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $x \\to 0$에서 $\\sin x \\approx x$이므로, $\\dfrac{ax + b\\sin x}{x}$의 극한은 $a + b$가 된다. 정확히는 $\\dfrac{\\sin x}{x} \\to 1$을 이용한다.\n\n**Step 1.** 극한을 분리한다.\n$\\lim_{x \\to 0} \\dfrac{ax + b\\sin x}{x} = \\lim_{x \\to 0} \\left(a + b \\cdot \\dfrac{\\sin x}{x}\\right)$\n\n**Step 2.** $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$이므로\n$= a + b \\cdot 1 = a + b$\n\n**Step 3.** $a + b = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** $a$와 $b$의 개별 값은 이 조건만으로 결정할 수 없지만, $a + b$는 유일하게 결정된다. 추가 조건이 있으면 각각 구한다.",
    "difficulty": "lv2",
    "_qid": "R-0227",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "다항함수 $f(x)$가 $\\lim_{x \\to 1}\\dfrac{f(x)}{x-1}=2$이면 $f(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 극한의 존재 조건 — $\\lim_{x \\to 1} \\dfrac{f(x)}{x-1}$이 유한한 값으로 존재하려면, 분모 $x - 1 \\to 0$이므로 분자 $f(x) \\to 0$이어야 한다. 즉, $f(1) = 0$이 필요하다. $f(1) \\neq 0$이면 극한이 $\\pm\\infty$로 발산한다.\n\n**Step 1.** $x \\to 1$일 때 분모 $x - 1 \\to 0$이고, 극한값이 $2$(유한)로 존재한다.\n\n**Step 2.** 극한이 유한하려면 분자도 $0$이어야 하므로\n$\\lim_{x \\to 1} f(x) = f(1) = 0$\n\n(다항함수는 연속이므로 $\\lim_{x \\to 1} f(x) = f(1)$)\n\n**∴ 답: ③ $0$**\n\n① $f(1) = -2$: 분자 → $-2$, 분모 → $0$이면 극한이 $\\pm\\infty$로 발산한다.\n② $f(1) = -1$: 마찬가지로 발산한다.\n④ $f(1) = 1$: 마찬가지로 발산한다.\n⑤ $f(1) = 2$: 극한값 $2$와 혼동하지 말아야 한다. $f(1)$은 $0$이어야 한다.\n\n**💡 포인트:** '$\\dfrac{0}{0}$ 부정형이어야 유한한 극한이 존재한다'는 것이 핵심이다. 극한값 $2$는 약분 후 대입하여 나오는 값이다.",
    "difficulty": "lv2",
    "_qid": "R-0228",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$f(x)$가 $x=1$에서 연속일 때, $\\lim_{x \\to 1}\\dfrac{f(x)-2}{x-1}=3$이면 $f(1)$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수 형태의 극한 — $\\lim_{x \\to a} \\dfrac{f(x) - L}{x - a}$이 유한하면, $f(a) = L$이어야 한다. 이 극한은 사실 $f$가 $x = a$에서 미분가능할 때의 미분계수를 나타내며, $f(a) - L = 0$, 즉 $f(a) = L$이 전제된다.\n\n**Step 1.** 분모 $x - 1 \\to 0$이므로 극한이 유한($= 3$)하려면 분자도 $0$이어야 한다.\n$f(1) - 2 = 0$\n\n**Step 2.** $f(1) = 2$\n\n**∴ 답: ③ $2$**\n\n① $f(1) = 0$: 분자 $= 0 - 2 = -2 \\neq 0$이므로 발산한다.\n② $f(1) = 1$: 분자 $= 1 - 2 = -1 \\neq 0$이므로 발산한다.\n④ $f(1) = 3$: 극한값 $3$과 혼동한 경우이다. 분자 $= 3 - 2 = 1 \\neq 0$이다.\n⑤ $f(1) = 5$: $f(1) = 2 + 3 = 5$로 잘못 더한 경우이다.\n\n**💡 포인트:** $\\lim_{x \\to a} \\dfrac{f(x) - L}{x - a}$이 유한하면 $f(a) = L$이다. 극한값 $3$은 $f'(a)$에 해당한다.",
    "difficulty": "lv2",
    "_qid": "R-0229",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$f(x)$가 $x=2$에서 연속일 때, $\\lim_{x \\to 2}\\dfrac{f(x)-3}{(x-2)^2}=1$이면 $f(2)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 6",
      "④ 7",
      "⑤ 13"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 고차 부정형에서의 함수값 조건 — $\\lim_{x \\to 2} \\dfrac{f(x) - 3}{(x-2)^2}$이 유한하려면, 분모 $(x-2)^2 \\to 0$이므로 분자 $f(x) - 3 \\to 0$이어야 한다. 분모가 $0$으로 가는 속도가 더 빠르므로(2차), 분자도 반드시 $0$이어야 한다.\n\n**Step 1.** 분모 $(x - 2)^2 \\to 0$이고 극한이 유한($= 1$)이므로\n$\\lim_{x \\to 2}(f(x) - 3) = 0$\n\n**Step 2.** $f(2) - 3 = 0$이므로 $f(2) = 3$\n\n**∴ 답: $3$**\n\n**💡 포인트:** 분모가 $(x-a)^n$($n \\geq 1$) 형태이고 극한이 유한하면, 분자는 반드시 $x = a$에서 $0$이어야 한다.",
    "difficulty": "lv2",
    "_qid": "R-0230",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{ax^2+bx+1}-3x)=2$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$15$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\sqrt{ax^2 + bx + c} - dx$ 형태의 극한 — 이 극한이 유한한 값으로 존재하려면 $\\sqrt{a} = d$이어야 한다. 그렇지 않으면 $\\pm\\infty$로 발산한다. $\\sqrt{a} = d$일 때 극한값은 $\\dfrac{b}{2d}$이다.\n\n**Step 1.** $\\sqrt{ax^2 + bx + 1} - 3x$에서 극한이 유한하려면\n$\\sqrt{a} = 3$, 즉 $a = 9$\n\n(만약 $\\sqrt{a} > 3$이면 $+\\infty$, $\\sqrt{a} < 3$이면 $-\\infty$로 발산)\n\n**Step 2.** 검증: $a = 9$일 때\n$\\sqrt{9x^2 + bx + 1} - 3x = \\dfrac{bx + 1}{\\sqrt{9x^2+bx+1}+3x} \\to \\dfrac{b}{6}$\n\n$\\dfrac{b}{6} = 2$이면 $b = 12$ (추가 조건이 있으면 $b$도 결정)\n\n**∴ 답: ③ $9$**\n\n① $a = 3$: $\\sqrt{3} \\neq 3$이므로 극한이 발산한다.\n② $a = 6$: $\\sqrt{6} \\neq 3$이므로 극한이 발산한다.\n④ $a = 12$: $\\sqrt{12} \\neq 3$이므로 극한이 발산한다.\n⑤ $a = 15$: $\\sqrt{15} \\neq 3$이므로 극한이 발산한다.\n\n**💡 포인트:** $\\sqrt{ax^2 + \\cdots} - cx$가 유한 극한을 가지려면 반드시 $\\sqrt{a} = c$이다. 이 조건이 $a$를 결정하는 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0231",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{9x^2+bx}-3x)=4$일 때, $b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 19",
      "② 20",
      "③ 22",
      "④ 24",
      "⑤ 27"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to \\infty}(\\sqrt{Ax^2+Bx+C}-\\sqrt{A}\\,x) = \\dfrac{B}{2\\sqrt{A}}$ 공식 — 여기서 $A = 9$이므로 $\\sqrt{A} = 3$이고, 극한값은 $\\dfrac{B}{2 \\times 3} = \\dfrac{B}{6}$이다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{9x^2+bx}-3x = \\dfrac{9x^2+bx-9x^2}{\\sqrt{9x^2+bx}+3x} = \\dfrac{bx}{\\sqrt{9x^2+bx}+3x}$\n\n**Step 2.** $x$로 나눕니다.\n$= \\dfrac{b}{\\sqrt{9+b/x}+3} \\to \\dfrac{b}{3+3} = \\dfrac{b}{6}$\n\n**Step 3.** $\\dfrac{b}{6} = 4$이므로 $b = 24$\n\n**∴ 답: $24$**\n\n**💡 포인트:** $\\sqrt{9x^2 + bx} - 3x$에서 $\\sqrt{9} = 3$이 이미 맞으므로 유한 극한이 보장된다. 극한값 = $\\dfrac{b}{6}$이다.",
    "difficulty": "lv3",
    "_qid": "R-0232",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+ax}-\\sqrt{1-bx}}{x}=5$일 때, $a+b$의 값은?",
    "answerType": "choice",
    "choices": [
      "$5$",
      "$8$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식 차의 극한 — $\\sqrt{1 + u} \\approx 1 + \\dfrac{u}{2}$ ($u \\to 0$)를 이용하면, $\\sqrt{1+ax} - \\sqrt{1-bx} \\approx \\dfrac{ax}{2} + \\dfrac{bx}{2} = \\dfrac{(a+b)x}{2}$이다.\n\n**Step 1.** $x \\to 0$에서 선형 근사를 적용한다.\n$\\sqrt{1+ax} \\approx 1 + \\dfrac{ax}{2}$\n$\\sqrt{1-bx} \\approx 1 - \\dfrac{bx}{2}$\n\n**Step 2.** 차이를 구한다.\n$\\sqrt{1+ax} - \\sqrt{1-bx} \\approx \\dfrac{ax}{2} + \\dfrac{bx}{2} = \\dfrac{(a+b)x}{2}$\n\n**Step 3.** $x$로 나누면\n$\\dfrac{\\sqrt{1+ax}-\\sqrt{1-bx}}{x} \\to \\dfrac{a+b}{2} = 5$\n\n**Step 4.** $a + b = 10$\n\n**∴ 답: ③ $10$**\n\n① $5$: $\\dfrac{a+b}{2} = 5$에서 $2$로 나누지 않은 경우이다.\n② $8$: 계산 오류이다.\n④ $12$: 계산 오류이다.\n⑤ $15$: 계산 오류이다.\n\n**💡 포인트:** $\\sqrt{1+u} \\approx 1 + \\dfrac{u}{2}$ 근사(테일러 전개)는 $x \\to 0$ 극한에서 매우 유용한다.",
    "difficulty": "lv3",
    "_qid": "R-0233",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{ax}-1}{\\tan 5x}=2$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 6",
      "③ 10",
      "④ 11",
      "⑤ 13"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 지수함수와 삼각함수의 결합 극한 — $\\lim_{x \\to 0} \\dfrac{e^{kx}-1}{kx} = 1$과 $\\lim_{x \\to 0} \\dfrac{\\tan kx}{kx} = 1$을 결합하면 $\\lim_{x \\to 0} \\dfrac{e^{ax}-1}{\\tan bx} = \\dfrac{a}{b}$이다.\n\n**Step 1.** $\\dfrac{e^{ax}-1}{\\tan 5x} = \\dfrac{e^{ax}-1}{ax} \\cdot \\dfrac{5x}{\\tan 5x} \\cdot \\dfrac{a}{5}$\n\n**Step 2.** $x \\to 0$이면 $\\dfrac{e^{ax}-1}{ax} \\to 1$, $\\dfrac{5x}{\\tan 5x} \\to 1$이므로\n$\\to 1 \\cdot 1 \\cdot \\dfrac{a}{5} = \\dfrac{a}{5}$\n\n**Step 3.** $\\dfrac{a}{5} = 2$이므로 $a = 10$\n\n**∴ 답: $10$**\n\n**💡 포인트:** $\\dfrac{e^{ax}-1}{\\tan bx} \\to \\dfrac{a}{b}$는 $\\sin$, $\\tan$, $e^x-1$, $\\ln(1+x)$ 조합의 일반 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0234",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$a(e^x-1)+b\\sin x$에서 $\\lim_{x \\to 0}\\dfrac{a(e^x-1)+b\\sin x}{x}=7$, $a-b=1$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 연립방정식을 이용한 미정계수 결정 — $\\lim_{x \\to 0} \\dfrac{e^x - 1}{x} = 1$, $\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1$을 이용하면 극한 조건에서 하나의 방정식을 얻고, 추가 조건과 연립한다.\n\n**Step 1.** 극한을 계산한다.\n$\\lim_{x \\to 0} \\dfrac{a(e^x-1)+b\\sin x}{x} = a \\cdot \\lim_{x \\to 0}\\dfrac{e^x-1}{x} + b \\cdot \\lim_{x \\to 0}\\dfrac{\\sin x}{x} = a + b$\n\n**Step 2.** 연립방정식을 세웁니다.\n$a + b = 7$ ... ①\n$a - b = 1$ ... ②\n\n**Step 3.** ① + ②: $2a = 8$이므로 $a = 4$\n(검증: $b = 3$, $a - b = 1$ ✓)\n\n**∴ 답: ③ $4$**\n\n① $a = 2$: $b = 5$이면 $a - b = -3 \\neq 1$이다.\n② $a = 3$: $b = 4$이면 $a - b = -1 \\neq 1$이다.\n④ $a = 5$: $b = 2$이면 $a - b = 3 \\neq 1$이다.\n⑤ $a = 6$: $b = 1$이면 $a - b = 5 \\neq 1$이다.\n\n**💡 포인트:** 극한 조건에서 $a + b$, 추가 조건에서 $a - b$를 얻어 연립방정식으로 풉니다.",
    "difficulty": "lv3",
    "_qid": "R-0235",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(a+x)-\\sin a}{x}=\\dfrac{1}{2}$, $0<a<\\pi$일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2\\pi}{3}$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수로서의 극한 — $\\lim_{x \\to 0} \\dfrac{\\sin(a+x) - \\sin a}{x}$는 $f(t) = \\sin t$에서 $t = a$에서의 미분계수 $f'(a) = \\cos a$이다. 미분의 정의 $f'(a) = \\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h}$를 적용한 것이다.\n\n**Step 1.** 이 극한은 $\\sin x$의 $x = a$에서의 미분계수이다.\n$\\lim_{x \\to 0} \\dfrac{\\sin(a+x) - \\sin a}{x} = (\\sin a)' = \\cos a$\n\n**Step 2.** $\\cos a = \\dfrac{1}{2}$, $0 < a < \\pi$\n\n**Step 3.** $a = \\dfrac{\\pi}{3}$\n\n**∴ 답: ③ $\\dfrac{\\pi}{3}$**\n\n① $a = \\dfrac{\\pi}{6}$: $\\cos \\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2} \\neq \\dfrac{1}{2}$이다.\n② $a = \\dfrac{\\pi}{4}$: $\\cos \\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2} \\neq \\dfrac{1}{2}$이다.\n④ $a = \\dfrac{\\pi}{2}$: $\\cos \\dfrac{\\pi}{2} = 0 \\neq \\dfrac{1}{2}$이다.\n⑤ $a = \\dfrac{2\\pi}{3}$: $\\cos \\dfrac{2\\pi}{3} = -\\dfrac{1}{2} \\neq \\dfrac{1}{2}$이다.\n\n**💡 포인트:** $\\lim_{h \\to 0} \\dfrac{f(a+h) - f(a)}{h} = f'(a)$를 인식하면 바로 풀 수 있다.",
    "difficulty": "lv3",
    "_qid": "R-0236",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\cos(a+x)-\\cos a}{x}=-\\dfrac{\\sqrt{3}}{2}$일 때, $0<a<\\dfrac{\\pi}{2}$에서 $a \\cdot \\dfrac{3}{\\pi}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② 1",
      "③ 5",
      "④ 6",
      "⑤ 11"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수로서의 극한 — $\\lim_{x \\to 0} \\dfrac{\\cos(a+x) - \\cos a}{x}$는 $f(t) = \\cos t$에서 $t = a$에서의 미분계수 $f'(a) = -\\sin a$이다.\n\n**Step 1.** 이 극한은 $\\cos x$의 $x = a$에서의 미분계수이다.\n$\\lim_{x \\to 0} \\dfrac{\\cos(a+x) - \\cos a}{x} = (\\cos a)' = -\\sin a$\n\n**Step 2.** $-\\sin a = -\\dfrac{\\sqrt{3}}{2}$이므로 $\\sin a = \\dfrac{\\sqrt{3}}{2}$\n\n**Step 3.** $0 < a < \\pi$에서 $\\sin a = \\dfrac{\\sqrt{3}}{2}$이면 $a = \\dfrac{\\pi}{3}$ 또는 $a = \\dfrac{2\\pi}{3}$\n\n**Step 4.** $a \\cdot \\dfrac{3}{\\pi}$를 계산한다.\n$a = \\dfrac{\\pi}{3}$이면: $\\dfrac{\\pi}{3} \\cdot \\dfrac{3}{\\pi} = 1$\n$a = \\dfrac{2\\pi}{3}$이면: $\\dfrac{2\\pi}{3} \\cdot \\dfrac{3}{\\pi} = 2$\n\n답이 정수 $1$이 되는 $a = \\dfrac{\\pi}{3}$이 정답이다.\n\n**∴ 답: $1$**\n\n**💡 포인트:** 극한을 미분계수로 인식하면 $-\\sin a$를 바로 얻고, 삼각방정식을 풀면 된다.",
    "difficulty": "lv3",
    "_qid": "R-0237",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^3+ax^2+bx+2}{x-1}=6$일 때, $a+b$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항식의 미정계수 결정 — 분모가 $(x-1)$이고 극한이 유한하므로, 분자 $f(x) = x^3 + ax^2 + bx + 2$는 $f(1) = 0$이어야 한다. 또한 $f(x) = (x-1) \\cdot q(x)$로 인수분해한 후 $q(1) = 6$을 적용한다.\n\n**Step 1.** $f(1) = 0$ 조건:\n$1 + a + b + 2 = 0$\n$a + b = -3$ ... ①\n\n**Step 2.** 검증을 위해 극한값 조건을 확인한다.\n$f(x) = (x-1)(x^2 + cx + d)$ 형태에서 $\\lim_{x \\to 1}(x^2 + cx + d) = 1 + c + d = 6$\n전개하면 $x^3 + (c-1)x^2 + (d-c)x - d = x^3 + ax^2 + bx + 2$\n$-d = 2$이므로 $d = -2$\n$c - 1 = a$, $d - c = b$이므로 $-2 - c = b$\n$a + b = (c-1) + (-2-c) = -3$ ✓\n\n**∴ 답: ② $-3$**\n\n① $-5$: $f(1)$ 조건 계산을 잘못한 경우이다.\n③ $-1$: 상수항 $2$를 포함하지 않은 경우이다.\n④ $1$: 부호를 잘못 처리한 경우이다.\n⑤ $3$: $a + b + 3 = 0$이 아닌 $a + b - 3 = 0$으로 잘못 세운 경우이다.\n\n**💡 포인트:** $f(1) = 0$ 조건 하나로 $a + b$를 바로 구한다. 극한값 $6$은 $a, b$ 각각의 값을 결정하는 데 필요하다.",
    "difficulty": "lv3",
    "_qid": "R-0238",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{af(x)+bg(x)}{x}=5$이고 $\\lim_{x \\to 0}\\dfrac{f(x)}{x}=1$, $\\lim_{x \\to 0}\\dfrac{g(x)}{x}=2$일 때 성립하는 것은?",
    "answerType": "choice",
    "choices": [
      "$a+2b=5$",
      "$2a+b=5$",
      "$a=5$",
      "$b=5$",
      "조건 부족"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 극한의 선형성 — $\\lim_{x \\to 0} \\dfrac{af(x) + bg(x)}{x} = a \\cdot \\lim_{x \\to 0}\\dfrac{f(x)}{x} + b \\cdot \\lim_{x \\to 0}\\dfrac{g(x)}{x}$가 성립한다. 극한의 합과 상수배 법칙을 적용한다.\n\n**Step 1.** 극한의 선형성을 적용한다.\n$\\lim_{x \\to 0} \\dfrac{af(x)+bg(x)}{x} = a \\cdot \\lim_{x \\to 0} \\dfrac{f(x)}{x} + b \\cdot \\lim_{x \\to 0} \\dfrac{g(x)}{x}$\n\n**Step 2.** 주어진 값을 대입한다.\n$= a \\cdot 1 + b \\cdot 2 = a + 2b$\n\n**Step 3.** $a + 2b = 5$\n\n**∴ 답: ① $a+2b=5$**\n\n② $2a + b = 5$: $f$와 $g$의 극한값을 바꿔 적용한 경우이다.\n③ $a = 5$: $b$를 무시한 경우이다.\n④ $b = 5$: $a$를 무시한 경우이다.\n⑤ 조건 부족: 세 가지 조건으로 관계식을 구한다.\n\n**💡 포인트:** 극한의 선형성에 의해 각 함수의 극한에 해당 계수를 곱한 것의 합이 전체 극한값이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0239",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 3}\\dfrac{x^2+ax+b}{x-3}=5$일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -4",
      "③ -1",
      "④ 2",
      "⑤ 9"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분모 → 0에서의 미정계수 — $x \\to 3$일 때 분모 $x - 3 \\to 0$이므로, 극한이 유한하려면 분자도 $0$이어야 한다. 이후 인수분해하여 약분한 뒤 극한값 조건을 사용한다.\n\n**Step 1.** 분자에 $x = 3$을 대입하면 $0$이어야 한다.\n$9 + 3a + b = 0$ ... ①\n\n**Step 2.** $x^2 + ax + b = (x - 3)(x + c)$로 인수분해하면\n약분 후: $\\lim_{x \\to 3}(x + c) = 3 + c = 5$이므로 $c = 2$\n\n**Step 3.** $x^2 + ax + b = (x-3)(x+2) = x^2 - x - 6$\n따라서 $a = -1$, $b = -6$\n(검증: ①에서 $9 - 3 - 6 = 0$ ✓)\n\n**∴ 답: $-1$**\n\n**💡 포인트:** 2단계 풀이: ① 분자 = 0으로 관계식, ② 약분 후 극한 = 5로 미지수 결정.",
    "difficulty": "lv2",
    "_qid": "R-0240",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 0}\\dfrac{a\\sin 3x+b\\tan 2x}{x}=13$이고 $a=3$일 때, $b$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 5",
      "④ 7",
      "⑤ 12"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0} \\dfrac{\\sin kx}{x} = k$, $\\lim_{x \\to 0} \\dfrac{\\tan kx}{x} = k$를 이용하여 극한을 계산한다.\n\n**Step 1.** 극한을 분리한다.\n$\\lim_{x \\to 0} \\dfrac{a\\sin 3x + b\\tan 2x}{x} = a \\cdot 3 + b \\cdot 2 = 3a + 2b$\n\n**Step 2.** $a = 3$을 대입한다.\n$3(3) + 2b = 9 + 2b = 13$\n\n**Step 3.** $2b = 4$이므로 $b = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{\\sin kx}{x} \\to k$, $\\dfrac{\\tan kx}{x} \\to k$를 각각 적용한 뒤 대수 방정식을 풉니다.",
    "difficulty": "lv2",
    "_qid": "R-0242",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "coeff_determine",
    "type": "미정계수 결정",
    "problem": "$\\lim_{x \\to 1}\\dfrac{f(x)-5}{(x-1)^2}=2$일 때, $\\lim_{x \\to 1}\\dfrac{f(x)-5}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$5$",
      "존재하지 않는다"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 극한의 곱 분해 — $\\dfrac{f(x)-5}{x-1} = \\dfrac{f(x)-5}{(x-1)^2} \\cdot (x-1)$로 분해할 수 있다. 두 인수의 극한이 각각 존재하면, 곱의 극한은 극한의 곱이다.\n\n**Step 1.** 극한을 곱으로 분해한다.\n$\\dfrac{f(x)-5}{x-1} = \\dfrac{f(x)-5}{(x-1)^2} \\cdot (x-1)$\n\n**Step 2.** 각 인수의 극한을 구한다.\n$\\lim_{x \\to 1} \\dfrac{f(x)-5}{(x-1)^2} = 2$ (주어진 조건)\n$\\lim_{x \\to 1} (x-1) = 0$\n\n**Step 3.** 곱의 극한:\n$\\lim_{x \\to 1} \\dfrac{f(x)-5}{x-1} = 2 \\times 0 = 0$\n\n**∴ 답: ① $0$**\n\n② $1$: 곱의 극한에서 $0$을 곱하는 것을 놓친 경우이다.\n③ $2$: 주어진 극한값 $2$를 그대로 답한 경우이다.\n④ $5$: $f(1) = 5$와 혼동한 경우이다.\n⑤ 존재하지 않는다: 극한은 존재하며 $0$이다.\n\n**💡 포인트:** $\\dfrac{f(x)-5}{(x-1)^2}$이 유한하면 $\\dfrac{f(x)-5}{x-1} = \\dfrac{f(x)-5}{(x-1)^2} \\cdot (x-1) \\to L \\cdot 0 = 0$이다. 분모의 차수가 높을수록 더 '잘 나누어진' 것이므로, 분모 차수를 낮추면 극한이 $0$이 된다.",
    "difficulty": "lv3",
    "_qid": "R-0243",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^2$일 때, $\\lim_{h \\to 0}\\dfrac{f(1+h)-f(1)}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의 — $\\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h} = f'(a)$는 함수 $f$의 $x = a$에서의 미분계수이다. 이는 $x = a$에서의 접선의 기울기를 의미한다.\n\n**Step 1.** 이 극한은 $f(x) = x^2$의 $x = 1$에서의 미분계수이다.\n$f'(x) = 2x$\n\n**Step 2.** $f'(1) = 2(1) = 2$\n\n**∴ 답: ② $2$**\n\n① $1$: $f(1) = 1$과 혼동한 경우이다.\n③ $3$: $f'(1)$을 잘못 계산한 경우이다.\n④ $4$: $f'(2) = 4$와 혼동한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h} = f'(a)$를 인식하면 미분만 하면 된다.",
    "difficulty": "lv1",
    "_qid": "R-0244",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^3$일 때, $\\lim_{h \\to 0}\\dfrac{f(2+h)-f(2)}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 9",
      "② 12",
      "③ 13",
      "④ 17",
      "⑤ 22"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의 — $\\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h} = f'(a)$. $f(x) = x^3$이면 $f'(x) = 3x^2$이다.\n\n**Step 1.** 이 극한은 $f(x) = x^3$의 $x = 2$에서의 미분계수이다.\n$f'(x) = 3x^2$\n\n**Step 2.** $f'(2) = 3(2)^2 = 3 \\times 4 = 12$\n\n**∴ 답: $12$**\n\n**💡 포인트:** $x^n$의 미분은 $nx^{n-1}$이다. 미분계수 정의를 인식하면 직접 전개할 필요가 없다.",
    "difficulty": "lv2",
    "_qid": "R-0245",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$\\lim_{x \\to 2}\\dfrac{f(x)-f(2)}{x-2}=5$의 좌변은 어떤 미분계수를 나타내는가?",
    "answerType": "choice",
    "choices": [
      "$f(2)$",
      "$f'(2)$",
      "$f(5)$",
      "$f'(5)$",
      "적분값"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 동치 정의 — $\\lim_{x \\to a} \\dfrac{f(x) - f(a)}{x - a} = f'(a)$는 미분계수의 정의이다. 이는 $h = x - a$로 치환하면 $\\lim_{h \\to 0} \\dfrac{f(a+h) - f(a)}{h}$와 동일한다.\n\n**Step 1.** $\\lim_{x \\to 2} \\dfrac{f(x) - f(2)}{x - 2}$는 미분계수의 정의 형태이다.\n\n**Step 2.** 이 극한값 $5$는 $f'(2) = 5$를 의미한다.\n\n**∴ 답: ② $f'(2)$**\n\n① $f(2)$: 함수값이 아니라 미분계수이다.\n③ $f(5)$: $5$는 극한값이지 함수의 입력이 아닙니다.\n④ $f'(5)$: $x = 2$에서의 미분계수이지 $x = 5$에서의 미분계수가 아닙니다.\n⑤ 적분값: 이 극한은 적분과 무관한다.\n\n**💡 포인트:** $\\dfrac{f(x)-f(a)}{x-a}$의 $x \\to a$ 극한은 항상 $f'(a)$ (미분계수의 정의)이다.",
    "difficulty": "lv1",
    "_qid": "R-0246",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^2+3x$일 때, $\\lim_{x \\to 1}\\dfrac{xf(1)-f(x)}{x-1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -6",
      "② -1",
      "③ 0",
      "④ 1",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 함수값을 대입하여 부정형을 풀기 — $f(1)$을 먼저 구한 뒤, 분자를 정리하여 인수분해한다. 분모가 $(x-1)$이므로 분자에서 $(x-1)$을 인수로 뽑아내야 한다.\n\n**Step 1.** $f(1) = 1 + 3 = 4$\n\n**Step 2.** 분자를 정리한다.\n$xf(1) - f(x) = 4x - (x^2 + 3x) = 4x - x^2 - 3x = x - x^2 = -x(x - 1)$\n\n**Step 3.** 약분한다.\n$\\dfrac{-x(x-1)}{x-1} = -x$\n\n**Step 4.** $\\lim_{x \\to 1}(-x) = -1$\n\n**∴ 답: $-1$**\n\n**💡 포인트:** $xf(a) - f(x)$ 형태는 $f(a)$를 대입한 뒤 분자를 $(x - a)$로 인수분해하는 것이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0247",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^2$일 때, $\\lim_{h \\to 0}\\dfrac{f(a+2h)-f(a)}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2a$",
      "$4a$",
      "$a^2$",
      "$2a^2$",
      "$a$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 변형 — $\\dfrac{f(a+2h)-f(a)}{h}$는 표준 미분계수 형태가 아닙니다. 직접 전개하거나, $\\dfrac{f(a+2h)-f(a)}{2h} \\cdot 2 = 2f'(a)$로 변환할 수 있다.\n\n**Step 1.** 직접 전개한다.\n$f(a+2h) = (a+2h)^2 = a^2 + 4ah + 4h^2$\n$f(a) = a^2$\n\n**Step 2.** 차이를 구한다.\n$f(a+2h) - f(a) = 4ah + 4h^2$\n\n**Step 3.** $h$로 나눕니다.\n$\\dfrac{4ah + 4h^2}{h} = 4a + 4h$\n\n**Step 4.** $h \\to 0$이면 $4a + 0 = 4a$\n\n**∴ 답: ② $4a$**\n\n① $2a$: $\\dfrac{f(a+h)-f(a)}{h} = 2a$와 혼동한 경우이다. 여기서는 $2h$이므로 $2$배이다.\n③ $a^2$: $f(a) = a^2$과 혼동한 경우이다.\n④ $2a^2$: 잘못된 계산이다.\n⑤ $a$: 미분 결과를 잘못 적용한 경우이다.\n\n**💡 포인트:** $\\dfrac{f(a+kh)-f(a)}{h} = k \\cdot \\dfrac{f(a+kh)-f(a)}{kh} \\to k \\cdot f'(a)$이다. $k = 2$이면 $2f'(a) = 4a$.",
    "difficulty": "lv2",
    "_qid": "R-0248",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$S(r)=\\pi r^2$일 때, $\\lim_{h \\to 0}\\dfrac{S(3+h)-S(3)}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$3\\pi$",
      "$6\\pi$",
      "$9\\pi$",
      "$12\\pi$",
      "$\\pi$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 넓이 함수의 미분계수 — $S(r) = \\pi r^2$는 반지름 $r$인 원의 넓이이다. $S'(r) = 2\\pi r$이고, 이 극한은 $S'(3)$을 나타냅니다. 기하학적으로, 이는 반지름이 $3$인 원의 둘레($2\\pi \\times 3 = 6\\pi$)와 같다.\n\n**Step 1.** 이 극한은 $S(r) = \\pi r^2$의 $r = 3$에서의 미분계수이다.\n$S'(r) = 2\\pi r$\n\n**Step 2.** $S'(3) = 2\\pi(3) = 6\\pi$\n\n**∴ 답: ② $6\\pi$**\n\n① $3\\pi$: $\\pi r$로 잘못 미분한 경우이다.\n③ $9\\pi$: $S(3) = 9\\pi$과 혼동한 경우이다.\n④ $12\\pi$: $4\\pi r$로 잘못 미분한 경우이다.\n⑤ $\\pi$: 계산 오류이다.\n\n**💡 포인트:** 원의 넓이 $\\pi r^2$의 미분은 원의 둘레 $2\\pi r$과 같다. 이것은 우연이 아니라, 넓이의 변화율이 둘레와 같다는 기하학적 의미이다.",
    "difficulty": "lv2",
    "_qid": "R-0249",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=2x^2-x+1$일 때, $\\lim_{h \\to 0}\\dfrac{f(1+h)-f(1-h)}{h}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 4",
      "③ 6",
      "④ 8",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 대칭 차분 극한 — $\\dfrac{f(a+h)-f(a-h)}{h}$는 $\\dfrac{f(a+h)-f(a)}{h} + \\dfrac{f(a)-f(a-h)}{h}$로 분해된다. 각각 $h \\to 0$에서 $f'(a)$이므로 전체 극한은 $2f'(a)$이다.\n\n**Step 1.** $\\dfrac{f(1+h)-f(1-h)}{h} = \\dfrac{f(1+h)-f(1)}{h} + \\dfrac{f(1)-f(1-h)}{h}$\n\n**Step 2.** $h \\to 0$이면 첫 항 → $f'(1)$, 둘째 항 → $f'(1)$\n따라서 극한 = $2f'(1)$\n\n**Step 3.** $f'(x) = 4x - 1$이므로 $f'(1) = 3$\n$2f'(1) = 2 \\times 3 = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\lim_{h \\to 0} \\dfrac{f(a+h)-f(a-h)}{h} = 2f'(a)$는 자주 출제되는 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0250",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "미분가능한 $f$에서 $\\lim_{h \\to 0}\\dfrac{f(a+3h)-f(a-h)}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$f'(a)$",
      "$2f'(a)$",
      "$3f'(a)$",
      "$4f'(a)$",
      "$-f'(a)$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 변형 분해 — $f(a+3h) - f(a-h)$를 $f(a)$를 매개로 분해한다: $[f(a+3h) - f(a)] + [f(a) - f(a-h)]$. 각각의 극한을 $f'(a)$로 표현한다.\n\n**Step 1.** $f(a)$를 더하고 빼서 분해한다.\n$\\dfrac{f(a+3h)-f(a-h)}{h} = \\dfrac{f(a+3h)-f(a)}{h} + \\dfrac{f(a)-f(a-h)}{h}$\n\n**Step 2.** 첫 번째 항:\n$\\dfrac{f(a+3h)-f(a)}{h} = 3 \\cdot \\dfrac{f(a+3h)-f(a)}{3h} \\to 3f'(a)$\n\n**Step 3.** 두 번째 항:\n$\\dfrac{f(a)-f(a-h)}{h} = \\dfrac{f(a-h+h)-f(a-h)}{h}$, $t = a - h$로 놓으면 $\\to f'(a)$\n\n**Step 4.** 합: $3f'(a) + f'(a) = 4f'(a)$\n\n**∴ 답: ④ $4f'(a)$**\n\n① $f'(a)$: $3h$와 $-h$의 계수를 합산하지 않은 경우이다.\n② $2f'(a)$: 계수를 잘못 더한 경우이다.\n③ $3f'(a)$: 뒤의 $f'(a)$ 항을 빠뜨린 경우이다.\n⑤ $-f'(a)$: 부호를 잘못 처리한 경우이다.\n\n**💡 포인트:** $\\dfrac{f(a+ph)-f(a+qh)}{h} \\to (p-q)f'(a)$이다. 여기서 $p = 3$, $q = -1$이므로 $(3-(-1))f'(a) = 4f'(a)$.",
    "difficulty": "lv3",
    "_qid": "R-0251",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^3-2x$의 $(1,-1)$에서의 접선 기울기는?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 접선의 기울기 — 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기는 $f'(a)$이다. 미분계수가 곧 접선의 기울기이다.\n\n**Step 1.** $f(x) = x^3 - 2x$를 미분한다.\n$f'(x) = 3x^2 - 2$\n\n**Step 2.** $x = 1$에서의 미분계수(접선 기울기):\n$f'(1) = 3(1)^2 - 2 = 3 - 2 = 1$\n\n(검증: $f(1) = 1 - 2 = -1$이므로 점 $(1, -1)$은 곡선 위에 있다 ✓)\n\n**∴ 답: ③ $1$**\n\n① $-1$: $f(1) = -1$과 혼동한 경우이다.\n② $0$: $f'(x) = 0$의 근과 혼동한 경우이다.\n④ $2$: $f'(x)$에서 $-2$를 빼지 않은 경우이다.\n⑤ $3$: $3x^2$에서 $x = 1$만 대입한 경우이다.\n\n**💡 포인트:** 접선의 기울기 = $f'(a)$. 다항함수의 미분은 $x^n \\to nx^{n-1}$이다.",
    "difficulty": "lv2",
    "_qid": "R-0252",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(1)=2$, $f'(1)=3$일 때, $\\lim_{x \\to 1}\\dfrac{f(x)-2}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의 인식 — $\\lim_{x \\to a} \\dfrac{f(x) - f(a)}{x - a} = f'(a)$. $f(1) = 2$이므로 $\\dfrac{f(x) - 2}{x - 1} = \\dfrac{f(x) - f(1)}{x - 1}$이며, 이 극한은 $f'(1)$이다.\n\n**Step 1.** $f(1) = 2$이므로 분자 $f(x) - 2 = f(x) - f(1)$\n\n**Step 2.** $\\lim_{x \\to 1} \\dfrac{f(x) - f(1)}{x - 1} = f'(1) = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: 계산 오류이다.\n② $2$: $f(1) = 2$와 혼동한 경우이다.\n④ $4$: $f(1) + f'(1) = 5$와 다른 계산이다.\n⑤ $5$: $f(1) + f'(1)$로 잘못 더한 경우이다.\n\n**💡 포인트:** $\\dfrac{f(x) - f(a)}{x - a}$의 극한은 항상 $f'(a)$이다. 핵심은 분자의 상수가 $f(a)$와 같은지 확인하는 것이다.",
    "difficulty": "lv2",
    "_qid": "R-0253",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(2)=1$, $f'(2)=-3$일 때, $\\lim_{x \\to 2}\\dfrac{xf(2)-2f(x)}{x-2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 5",
      "③ 7",
      "④ 9",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 복합 극한식 정리 — $xf(2) - 2f(x)$를 $f(2)$와 $f(x)$를 분리할 수 있는 형태로 변환한다. 핵심은 $x = 2$에서 분자가 $0$이 되는 것($2 \\cdot 1 - 2 \\cdot 1 = 0$)을 이용하는 것이다.\n\n**Step 1.** 분자를 변형한다.\n$xf(2) - 2f(x) = x \\cdot 1 - 2f(x) = x - 2f(x)$\n$= (x - 2) - 2(f(x) - 1) = (x - 2) - 2(f(x) - f(2))$\n\n**Step 2.** $(x - 2)$로 나눕니다.\n$\\dfrac{(x-2) - 2(f(x)-f(2))}{x-2} = 1 - 2 \\cdot \\dfrac{f(x)-f(2)}{x-2}$\n\n**Step 3.** $x \\to 2$의 극한:\n$= 1 - 2f'(2) = 1 - 2(-3) = 1 + 6 = 7$\n\n**∴ 답: $7$**\n\n**💡 포인트:** $xf(a) - af(x)$ 형태의 극한은 $f(a)$를 이용하여 $(x-a)$와 $(f(x)-f(a))$로 분해하는 것이 핵심이다.",
    "difficulty": "lv3",
    "_qid": "R-0254",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(0)=0$, $f'(0)=1$일 때, $\\lim_{x \\to 0}\\dfrac{f(3x)}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 미분계수 변환 — $\\dfrac{f(3x)}{x} = 3 \\cdot \\dfrac{f(3x)}{3x}$로 변환한다. $3x \\to 0$이면 $\\dfrac{f(3x)}{3x} \\to \\dfrac{f(t)}{t}|_{t \\to 0} = f'(0)$이다.\n\n**Step 1.** $\\dfrac{f(3x)}{x} = 3 \\cdot \\dfrac{f(3x)}{3x}$\n\n**Step 2.** $t = 3x$로 치환하면, $x \\to 0$일 때 $t \\to 0$\n$\\dfrac{f(t)}{t} = \\dfrac{f(t) - f(0)}{t - 0} \\to f'(0) = 1$\n\n**Step 3.** $3 \\times 1 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $f'(0) = 1$만 구하고 $3$을 곱하지 않은 경우이다.\n② $2$: 계산 오류이다.\n④ $4$: $f'(0)$을 $f(0) + 1$로 잘못 계산한 경우이다.\n⑤ $5$: 계산 오류이다.\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{f(kx)}{x} = k \\cdot f'(0)$ ($f(0) = 0$일 때).",
    "difficulty": "lv3",
    "_qid": "R-0255",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^2+1$일 때, $\\lim_{x \\to 0}\\dfrac{f(x)-f(0)}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② -2",
      "③ 0",
      "④ 2",
      "⑤ 5"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의 — $\\lim_{x \\to 0} \\dfrac{f(x) - f(0)}{x - 0} = f'(0)$. $f(x) = x^2 + 1$의 미분은 $f'(x) = 2x$이다.\n\n**Step 1.** 이 극한은 $f(x) = x^2 + 1$의 $x = 0$에서의 미분계수이다.\n\n**Step 2.** $f'(x) = 2x$이므로 $f'(0) = 2(0) = 0$\n\n**∴ 답: $0$**\n\n**💡 포인트:** $y = x^2 + 1$의 꼭짓점 $(0, 1)$에서 접선은 수평선($기울기 = 0$)이다.",
    "difficulty": "lv1",
    "_qid": "R-0256",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(1)=3$, $f'(1)=2$일 때, $\\lim_{h \\to 0}\\dfrac{f(1+2h)-3}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수 변형 — $f(1) = 3$이므로 $f(1+2h) - 3 = f(1+2h) - f(1)$. 이를 $\\dfrac{f(1+2h)-f(1)}{2h} \\cdot 2$로 변환하면 $2f'(1)$이 된다.\n\n**Step 1.** $f(1) = 3$이므로\n$\\dfrac{f(1+2h) - 3}{h} = \\dfrac{f(1+2h) - f(1)}{h}$\n\n**Step 2.** $= 2 \\cdot \\dfrac{f(1+2h) - f(1)}{2h}$\n\n**Step 3.** $h \\to 0$이면 $2h \\to 0$이므로\n$\\dfrac{f(1+2h) - f(1)}{2h} \\to f'(1) = 2$\n\n**Step 4.** $2 \\times 2 = 4$\n\n**∴ 답: ④ $4$**\n\n① $1$: 계산 오류이다.\n② $2$: $f'(1) = 2$에 $2$를 곱하지 않은 경우이다.\n③ $3$: $f(1) = 3$과 혼동한 경우이다.\n⑤ $6$: $f(1) \\times f'(1) = 6$으로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\dfrac{f(a+kh)-f(a)}{h} = k \\cdot \\dfrac{f(a+kh)-f(a)}{kh} \\to k \\cdot f'(a)$이다.",
    "difficulty": "lv2",
    "_qid": "R-0257",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^3$일 때, $\\lim_{h \\to 0}\\dfrac{f(1+h)+f(1-h)-2f(1)}{h^2}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 4",
      "② 6",
      "③ 7",
      "④ 11",
      "⑤ 16"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 이계도함수와 극한 — $\\lim_{h \\to 0} \\dfrac{f(a+h)+f(a-h)-2f(a)}{h^2} = f''(a)$는 이계도함수의 정의와 관련된 극한이다. 직접 전개하여 계산할 수도 있다.\n\n**Step 1.** 직접 전개한다.\n$f(1+h) = (1+h)^3 = 1 + 3h + 3h^2 + h^3$\n$f(1-h) = (1-h)^3 = 1 - 3h + 3h^2 - h^3$\n$f(1) = 1$\n\n**Step 2.** 합을 구한다.\n$f(1+h) + f(1-h) = 2 + 6h^2$\n$f(1+h) + f(1-h) - 2f(1) = 2 + 6h^2 - 2 = 6h^2$\n\n**Step 3.** $h^2$으로 나눕니다.\n$\\dfrac{6h^2}{h^2} = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\dfrac{f(a+h)+f(a-h)-2f(a)}{h^2} \\to f''(a)$. $f''(x) = 6x$이므로 $f''(1) = 6$과 일치한다.",
    "difficulty": "lv3",
    "_qid": "R-0258",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=x^2+2x$일 때, $\\lim_{x \\to 3}\\dfrac{f(x)-f(3)}{x-3}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 3",
      "② 4",
      "③ 6",
      "④ 8",
      "⑤ 9"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의 — $\\lim_{x \\to a} \\dfrac{f(x) - f(a)}{x - a} = f'(a)$.\n\n**Step 1.** 이 극한은 $f(x) = x^2 + 2x$의 $x = 3$에서의 미분계수이다.\n$f'(x) = 2x + 2$\n\n**Step 2.** $f'(3) = 2(3) + 2 = 8$\n\n**∴ 답: $8$**\n\n**💡 포인트:** $\\dfrac{f(x)-f(a)}{x-a}$의 극한 → $f'(a)$를 인식하면 미분만 하면 된다.",
    "difficulty": "lv2",
    "_qid": "R-0260",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=|x|$는 $x=0$에서?",
    "answerType": "choice",
    "choices": [
      "연속이고 미분가능",
      "연속이나 미분불가능",
      "불연속이고 미분불가능",
      "판단 불가",
      "미분가능이나 불연속"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 절댓값 함수의 미분가능성 — $f(x) = |x|$는 $x = 0$에서 연속이지만, 좌미분과 우미분이 다르므로 미분불가능한다. 그래프가 '꺾이는' 점에서는 미분불가능한다.\n\n**Step 1.** 연속성 확인:\n$\\lim_{x \\to 0} |x| = 0 = f(0)$ → 연속 ✓\n\n**Step 2.** 미분가능성 확인:\n좌미분: $\\lim_{h \\to 0^-} \\dfrac{|h| - 0}{h} = \\lim_{h \\to 0^-} \\dfrac{-h}{h} = -1$\n우미분: $\\lim_{h \\to 0^+} \\dfrac{|h| - 0}{h} = \\lim_{h \\to 0^+} \\dfrac{h}{h} = 1$\n\n**Step 3.** 좌미분($-1$) $\\neq$ 우미분($1$)이므로 미분불가능\n\n**∴ 답: ② 연속이나 미분불가능**\n\n① 연속이고 미분가능: 미분불가능이다.\n③ 불연속이고 미분불가능: 연속이다.\n④ 판단 불가: 충분히 판단 가능한다.\n⑤ 미분가능이나 불연속: 미분가능이면 반드시 연속이므로 이런 경우는 불가능한다.\n\n**💡 포인트:** 미분가능 → 연속 (항상 참). 연속 → 미분가능 (항상은 아님). $|x|$가 대표적 반례이다.",
    "difficulty": "lv2",
    "_qid": "R-0261",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)$가 $x=a$에서 미분가능하고 $f(a)=b$일 때, $\\lim_{h \\to 0}\\dfrac{f(a+h)-b}{h}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$f'(a)$",
      "$f'(b)$",
      "$b$",
      "$a$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의 — $f(a) = b$이므로 $f(a+h) - b = f(a+h) - f(a)$. 따라서 이 극한은 미분계수 $f'(a)$의 정의 그 자체이다.\n\n**Step 1.** $b = f(a)$를 대입한다.\n$\\dfrac{f(a+h) - b}{h} = \\dfrac{f(a+h) - f(a)}{h}$\n\n**Step 2.** $h \\to 0$이면 $f'(a)$\n\n**∴ 답: ② $f'(a)$**\n\n① $0$: 일반적으로 $f'(a) \\neq 0$이다.\n③ $f'(b)$: 미분하는 점은 $a$이지 $b$가 아닙니다.\n④ $b$: 함수값 $b = f(a)$와 미분계수는 다릅니다.\n⑤ $a$: 미분계수와 입력값 $a$는 관계가 없다.\n\n**💡 포인트:** $b = f(a)$를 인식하고 미분계수의 정의로 바꾸는 것이 핵심이다.",
    "difficulty": "lv1",
    "_qid": "R-0262",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=3x^2-x+2$일 때, $f'(1)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 다항함수의 미분 — $f(x) = ax^n$이면 $f'(x) = anx^{n-1}$. 각 항을 독립적으로 미분한 뒤 $x = 1$을 대입한다.\n\n**Step 1.** $f(x) = 3x^2 - x + 2$를 미분한다.\n$f'(x) = 6x - 1$\n\n**Step 2.** $x = 1$을 대입한다.\n$f'(1) = 6(1) - 1 = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** 다항함수의 미분: 각 항의 지수를 계수로 내리고, 지수를 $1$ 줄이다. 상수항의 미분은 $0$이다.",
    "difficulty": "lv2",
    "_qid": "R-0263",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\tan 2x}{3x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\lim_{x \\to 0} \\dfrac{\\tan kx}{x} = k$ — 이는 $\\dfrac{\\tan kx}{kx} \\to 1$과 $\\dfrac{\\tan kx}{x} = k \\cdot \\dfrac{\\tan kx}{kx}$에서 비롯된다.\n\n**Step 1.** $\\dfrac{\\tan 2x}{3x} = \\dfrac{\\tan 2x}{2x} \\cdot \\dfrac{2}{3}$\n\n**Step 2.** $\\lim_{x \\to 0} \\dfrac{\\tan 2x}{2x} = 1$이므로\n$\\lim_{x \\to 0} \\dfrac{\\tan 2x}{3x} = 1 \\cdot \\dfrac{2}{3} = \\dfrac{2}{3}$\n\n**∴ 답: ② $\\dfrac{2}{3}$**\n\n① $\\dfrac{1}{3}$: $\\dfrac{\\tan 2x}{2x}$를 $\\dfrac{1}{2}$로 잘못 계산한 경우이다.\n③ $1$: $\\tan x / x \\to 1$과 혼동하여 계수를 무시한 경우이다.\n④ $\\dfrac{3}{2}$: 분자·분모의 계수를 반대로 적용한 경우이다.\n⑤ $2$: 분모의 $3$을 무시한 경우이다.\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{\\tan ax}{bx} = \\dfrac{a}{b}$. $\\sin$, $\\tan$ 모두 같은 규칙이다.",
    "difficulty": "lv2",
    "_qid": "R-0264",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$\\lim_{n \\to \\infty}\\sum_{k=1}^{n}\\dfrac{1}{n+k}$의 값에 $\\dfrac{1}{\\ln 2}$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -1",
      "② 1",
      "③ 2",
      "④ 3",
      "⑤ 4"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 정적분과 구분구적법 — $\\lim_{n \\to \\infty} \\dfrac{1}{n} \\sum_{k=1}^{n} f(k/n) = \\int_0^1 f(x)\\,dx$. 주어진 급수를 $\\dfrac{1}{n}$로 묶어 구분구적법 형태로 변환한다.\n\n**Step 1.** $\\sum_{k=1}^{n} \\dfrac{1}{n+k} = \\dfrac{1}{n} \\sum_{k=1}^{n} \\dfrac{1}{1+k/n}$\n\n**Step 2.** $f(x) = \\dfrac{1}{1+x}$로 놓으면\n$\\lim_{n \\to \\infty} \\dfrac{1}{n} \\sum_{k=1}^{n} f(k/n) = \\int_0^1 \\dfrac{1}{1+x}\\,dx$\n\n**Step 3.** $\\int_0^1 \\dfrac{1}{1+x}\\,dx = [\\ln(1+x)]_0^1 = \\ln 2 - \\ln 1 = \\ln 2$\n\n**Step 4.** $\\ln 2 \\times \\dfrac{1}{\\ln 2} = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** 구분구적법: $\\dfrac{1}{n} \\sum f(k/n) \\to \\int_0^1 f(x)\\,dx$. 급수를 $\\dfrac{1}{n}$으로 묶는 것이 핵심이다.",
    "difficulty": "lv4",
    "_qid": "R-0265",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$\\lim_{n \\to \\infty}\\dfrac{1}{n}\\sum_{k=1}^{n}\\sin\\dfrac{k\\pi}{n}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{\\pi}$",
      "$\\dfrac{2}{\\pi}$",
      "$\\dfrac{\\pi}{2}$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 구분구적법과 정적분 — $\\dfrac{1}{n} \\sum_{k=1}^{n} f(k/n) \\to \\int_0^1 f(x)\\,dx$. 여기서 $f(x) = \\sin(\\pi x)$로 놓으면 된다.\n\n**Step 1.** $\\dfrac{1}{n} \\sum_{k=1}^{n} \\sin\\dfrac{k\\pi}{n} = \\dfrac{1}{n} \\sum_{k=1}^{n} \\sin\\left(\\pi \\cdot \\dfrac{k}{n}\\right)$\n\n**Step 2.** 구분구적법에 의해\n$\\to \\int_0^1 \\sin(\\pi x)\\,dx$\n\n**Step 3.** $\\int_0^1 \\sin(\\pi x)\\,dx = \\left[-\\dfrac{1}{\\pi}\\cos(\\pi x)\\right]_0^1 = -\\dfrac{1}{\\pi}(\\cos \\pi - \\cos 0) = -\\dfrac{1}{\\pi}(-1-1) = \\dfrac{2}{\\pi}$\n\n**∴ 답: ③ $\\dfrac{2}{\\pi}$**\n\n① $0$: $\\sin$ 함수의 양의 부분만 적분하므로 $0$이 아닙니다.\n② $\\dfrac{1}{\\pi}$: 계산에서 $\\cos\\pi - \\cos 0 = -2$를 $-1$로 잘못 계산한 경우이다.\n④ $\\dfrac{\\pi}{2}$: 분수를 뒤집은 경우이다.\n⑤ $1$: $\\int_0^1 \\sin x\\,dx$와 혼동한 경우이다.\n\n**💡 포인트:** $\\sin(\\pi x)$를 적분할 때 $\\dfrac{1}{\\pi}$가 곱해진다는 것을 주의한다.",
    "difficulty": "lv4",
    "_qid": "R-0266",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)$가 미분가능, $f(1)=2$일 때, $\\lim_{x \\to 1}\\dfrac{x^2 f(1)-f(x)}{x-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$2-f'(1)$",
      "$4-f'(1)$",
      "$2+f'(1)$",
      "$4+f'(1)$",
      "$f'(1)$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 복합 극한의 분해 — 분자를 $f(1) = 2$를 이용해 적절히 분리한다. 핵심은 $x^2 f(1) - f(x)$를 $(x^2 - 1) \\cdot f(1)$과 $f(1) - f(x)$로 분해하는 것이다.\n\n**Step 1.** $f(1) = 2$이므로 분자를 정리한다.\n$x^2 f(1) - f(x) = 2x^2 - f(x) = (2x^2 - 2) - (f(x) - 2)$\n$= 2(x^2 - 1) - (f(x) - f(1))$\n\n**Step 2.** $(x - 1)$로 나눕니다.\n$\\dfrac{2(x^2-1)}{x-1} - \\dfrac{f(x)-f(1)}{x-1} = 2(x+1) - \\dfrac{f(x)-f(1)}{x-1}$\n\n**Step 3.** $x \\to 1$의 극한:\n$2(1+1) - f'(1) = 4 - f'(1)$\n\n**∴ 답: ② $4-f'(1)$**\n\n① $2 - f'(1)$: $2(x+1)$에서 $x = 1$ 대입을 $2$로 한 경우이다.\n③ $2 + f'(1)$: 부호와 계산 모두 오류이다.\n④ $4 + f'(1)$: $f(x) - f(1)$ 부분의 부호가 반대이다.\n⑤ $f'(1)$: $2(x+1)$ 항을 빠뜨린 경우이다.\n\n**💡 포인트:** $x^2 f(a) - af(x)$ 형태는 $f(a)(x^2 - a^2/(a^2)??)$... 일반적으로 $f(a)$ 값을 이용해 $f(a)(x^2-1)$과 $f(x)-f(a)$로 분리한다.",
    "difficulty": "lv3",
    "_qid": "R-0267",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_applied",
    "type": "극한 활용",
    "problem": "$f(x)=2x^2+x$일 때, $\\lim_{h \\to 0}\\dfrac{f(2+h)-f(2)}{3h}$의 값에 $3$을 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 6",
      "③ 8",
      "④ 9",
      "⑤ 14"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 상수배 — $\\dfrac{f(2+h)-f(2)}{3h} = \\dfrac{1}{3} \\cdot \\dfrac{f(2+h)-f(2)}{h} \\to \\dfrac{f'(2)}{3}$이다.\n\n**Step 1.** $f'(x) = 4x + 1$이므로 $f'(2) = 9$\n\n**Step 2.** $\\lim_{h \\to 0} \\dfrac{f(2+h)-f(2)}{3h} = \\dfrac{f'(2)}{3} = \\dfrac{9}{3} = 3$\n\n**Step 3.** $3 \\times 3 = 9$\n\n**∴ 답: $9$**\n\n**💡 포인트:** $\\dfrac{f(a+h)-f(a)}{ch} = \\dfrac{1}{c} \\cdot f'(a)$. 분모의 상수 $c$는 미분계수를 $c$로 나눈 결과를 준다.",
    "difficulty": "lv2",
    "_qid": "R-0268",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+\\sin x}-\\sqrt{1-\\sin x}}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식의 유리화 — 분자가 $\\sqrt{A} - \\sqrt{B}$ 형태이면, $\\sqrt{A} + \\sqrt{B}$를 곱하여 유리화한다. $(\\sqrt{A}-\\sqrt{B})(\\sqrt{A}+\\sqrt{B}) = A - B$를 이용한다.\n\n**Step 1.** 분자·분모에 $\\sqrt{1+\\sin x}+\\sqrt{1-\\sin x}$를 곱한다.\n$\\dfrac{(1+\\sin x)-(1-\\sin x)}{x(\\sqrt{1+\\sin x}+\\sqrt{1-\\sin x})} = \\dfrac{2\\sin x}{x(\\sqrt{1+\\sin x}+\\sqrt{1-\\sin x})}$\n\n**Step 2.** $\\dfrac{2\\sin x}{x} \\cdot \\dfrac{1}{\\sqrt{1+\\sin x}+\\sqrt{1-\\sin x}}$로 분리한다.\n\n**Step 3.** $x \\to 0$이면:\n$\\dfrac{\\sin x}{x} \\to 1$\n$\\sqrt{1+\\sin x}+\\sqrt{1-\\sin x} \\to \\sqrt{1}+\\sqrt{1} = 2$\n\n**Step 4.** $\\dfrac{2 \\times 1}{2} = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 분자·분모 모두 $0$으로 가지만 극한은 $0$이 아닙니다.\n② $\\dfrac{1}{2}$: 유리화 후 계산에서 $2$를 빠뜨린 경우이다.\n④ $\\dfrac{3}{2}$: 계산 오류이다.\n⑤ $2$: 분모의 $2$로 나누지 않은 경우이다.\n\n**💡 포인트:** $\\sqrt{1+u} - \\sqrt{1-u}$ 형태는 유리화하면 $\\dfrac{2u}{\\sqrt{1+u}+\\sqrt{1-u}}$로 깔끔해진다.",
    "difficulty": "lv3",
    "_qid": "R-0269",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(x)=\\begin{cases} \\dfrac{x^2\\sin(1/x)}{\\sin x} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 $x=0$에서 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 0",
      "③ 1",
      "④ 4",
      "⑤ 5"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 조임 정리(샌드위치 정리)와 연속 — $|\\sin(1/x)| \\leq 1$이므로 $|x^2 \\sin(1/x)| \\leq x^2$이다. 이를 $\\sin x$로 나누면 $\\dfrac{x}{\\sin x} \\cdot x \\sin(1/x)$ 형태가 되어, 각각의 극한을 분석한다.\n\n**Step 1.** $f(x) = \\dfrac{x^2 \\sin(1/x)}{\\sin x} = \\dfrac{x}{\\sin x} \\cdot x \\sin(1/x)$\n\n**Step 2.** $x \\to 0$일 때:\n$\\dfrac{x}{\\sin x} \\to 1$\n$|x \\sin(1/x)| \\leq |x| \\to 0$ (조임 정리에 의해 $x\\sin(1/x) \\to 0$)\n\n**Step 3.** $\\lim_{x \\to 0} f(x) = 1 \\times 0 = 0$\n\n**Step 4.** 연속 조건: $a = \\lim_{x \\to 0} f(x) = 0$\n\n**∴ 답: $0$**\n\n**💡 포인트:** $x\\sin(1/x)$는 조임 정리의 대표적 예시이다. $-|x| \\leq x\\sin(1/x) \\leq |x|$이므로 극한은 $0$이다.",
    "difficulty": "lv3",
    "_qid": "R-0270",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\ln(1+\\sin x)}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$e$",
      "$\\ln 2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 극한 분해 — $\\ln(1 + \\sin x)$에서 $t = \\sin x$로 놓으면, $\\dfrac{\\ln(1+t)}{t} \\cdot \\dfrac{t}{x}$ 형태이다.\n\n**Step 1.** 극한을 분해한다.\n$\\dfrac{\\ln(1+\\sin x)}{x} = \\dfrac{\\ln(1+\\sin x)}{\\sin x} \\cdot \\dfrac{\\sin x}{x}$\n\n**Step 2.** $x \\to 0$이면 $\\sin x \\to 0$이므로:\n$\\dfrac{\\ln(1+\\sin x)}{\\sin x} \\to 1$ ($\\lim_{t \\to 0}\\dfrac{\\ln(1+t)}{t} = 1$)\n$\\dfrac{\\sin x}{x} \\to 1$\n\n**Step 3.** $1 \\times 1 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 극한은 $0$이 아닙니다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $e$: $\\ln$의 결과이지 $e$가 아닙니다.\n⑤ $\\ln 2$: $\\ln(1+1) = \\ln 2$와 혼동한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\ln(1+f(x))}{x}$에서 $f(x) \\to 0$이면, $\\dfrac{\\ln(1+f(x))}{f(x)} \\cdot \\dfrac{f(x)}{x}$로 분해한다.",
    "difficulty": "lv3",
    "_qid": "R-0272",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^x-e^{-x}}{\\sin x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -3",
      "② 2",
      "③ 3",
      "④ 4",
      "⑤ 7"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 지수함수 차의 극한 — $e^x - e^{-x}$를 각각 분리하여 $\\dfrac{e^x - 1}{x}$와 $\\dfrac{e^{-x}-1}{x}$ 형태로 변환한다.\n\n**Step 1.** $\\dfrac{e^x - e^{-x}}{\\sin x} = \\dfrac{e^x - e^{-x}}{x} \\cdot \\dfrac{x}{\\sin x}$\n\n**Step 2.** $\\dfrac{e^x - e^{-x}}{x} = \\dfrac{e^x - 1}{x} + \\dfrac{1 - e^{-x}}{x} = \\dfrac{e^x - 1}{x} + \\dfrac{e^{-x}(e^x - 1) \\cdot \\text{...}}{x}$\n\n더 간단하게: $\\dfrac{e^x - 1}{x} \\to 1$, $\\dfrac{1 - e^{-x}}{x} = \\dfrac{e^{-x}(e^x - 1)}{x}$에서 $e^{-x} \\to 1$이고 $\\dfrac{e^x - 1}{x} \\to 1$이므로 $\\to 1$\n\n따라서 $\\dfrac{e^x - e^{-x}}{x} \\to 1 + 1 = 2$\n\n**Step 3.** $\\dfrac{x}{\\sin x} \\to 1$\n\n**Step 4.** $2 \\times 1 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $e^x - e^{-x} \\approx 2x$ ($x \\to 0$). 이를 $\\sin x \\approx x$로 나누면 $\\dfrac{2x}{x} = 2$이다.",
    "difficulty": "lv3",
    "_qid": "R-0273",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(x)=(x-1)(x-2)(x-3)$에서 $\\lim_{x \\to 2}\\dfrac{f(x)}{x-2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 인수가 분모와 일치하는 경우 — $f(x) = (x-1)(x-2)(x-3)$에서 $(x-2)$가 분모와 약분된다. 약분 후 나머지 인수에 $x = 2$를 대입한다.\n\n**Step 1.** $(x-2)$를 약분한다.\n$\\dfrac{(x-1)(x-2)(x-3)}{x-2} = (x-1)(x-3)$ ($x \\neq 2$)\n\n**Step 2.** $x \\to 2$를 대입한다.\n$(2-1)(2-3) = 1 \\times (-1) = -1$\n\n**∴ 답: ② $-1$**\n\n① $-2$: $(x-1)(x-3)$에 $x = 2$ 대입을 잘못한 경우이다.\n③ $0$: $f(2) = 0$과 혼동한 경우이다.\n④ $1$: 부호를 잘못 계산한 경우이다.\n⑤ $2$: 계산 오류이다.\n\n**💡 포인트:** $f(x)$가 $(x-a)$를 인수로 가지면 $\\dfrac{f(x)}{x-a}$는 약분 후 대입으로 바로 풀립니다.",
    "difficulty": "lv2",
    "_qid": "R-0274",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\sin(x^2-4)}{x-2} & (x \\neq 2) \\\\ k & (x=2) \\end{cases}$이 연속이면 $k$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$\\sin 4$",
      "$4\\cos 4$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{\\sin u}{u} \\to 1$ ($u \\to 0$)을 활용한 극한 — $x \\to 2$이면 $x^2 - 4 \\to 0$이므로, $\\sin(x^2-4) \\approx x^2 - 4$로 근사할 수 있다.\n\n**Step 1.** $\\dfrac{\\sin(x^2-4)}{x-2} = \\dfrac{\\sin(x^2-4)}{x^2-4} \\cdot \\dfrac{x^2-4}{x-2}$\n\n**Step 2.** $x \\to 2$이면 $x^2 - 4 \\to 0$이므로 $\\dfrac{\\sin(x^2-4)}{x^2-4} \\to 1$\n\n**Step 3.** $\\dfrac{x^2-4}{x-2} = \\dfrac{(x-2)(x+2)}{x-2} = x+2 \\to 4$\n\n**Step 4.** $\\lim = 1 \\times 4 = 4$이므로 $k = 4$\n\n**∴ 답: ③ $4$**\n\n① $0$: $\\sin(0) = 0$이지만 $\\dfrac{0}{0}$ 부정형의 극한은 $0$이 아닙니다.\n② $2$: $x + 2$에서 $x = 2$가 아닌 $x = 0$을 대입한 경우이다.\n④ $\\sin 4$: $\\sin(x^2-4)$에서 직접 $\\sin 4$를 구한 경우(잘못된 접근)이다.\n⑤ $4\\cos 4$: 로피탈 정리를 잘못 적용한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\sin u}{v}$에서 $u, v \\to 0$이면 $\\dfrac{\\sin u}{u} \\cdot \\dfrac{u}{v}$로 분해하여 $\\dfrac{\\sin u}{u} \\to 1$을 활용한다.",
    "difficulty": "lv3",
    "_qid": "R-0275",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\left(\\dfrac{1}{x}-\\dfrac{1}{\\sin x}\\right)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② -1",
      "③ 0",
      "④ 5",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\infty - \\infty$ 부정형 — 두 식을 통분하여 하나의 분수로 만든 뒤 극한을 구한다. $\\sin x \\approx x - \\dfrac{x^3}{6}$의 테일러 전개를 이용하면 효율적이다.\n\n**Step 1.** 통분한다.\n$\\dfrac{1}{x} - \\dfrac{1}{\\sin x} = \\dfrac{\\sin x - x}{x \\sin x}$\n\n**Step 2.** 분자와 분모의 차수를 분석한다.\n$\\sin x - x \\approx -\\dfrac{x^3}{6}$ ($x \\to 0$ 근방)\n$x \\sin x \\approx x^2$ ($x \\to 0$ 근방)\n\n**Step 3.** $\\dfrac{\\sin x - x}{x \\sin x} = \\dfrac{\\sin x - x}{x^2} \\cdot \\dfrac{x}{\\sin x}$\n$\\dfrac{\\sin x - x}{x^2} \\approx \\dfrac{-x^3/6}{x^2} = -\\dfrac{x}{6} \\to 0$\n$\\dfrac{x}{\\sin x} \\to 1$\n\n**Step 4.** $0 \\times 1 = 0$\n\n**∴ 답: $0$**\n\n**💡 포인트:** $\\sin x - x = O(x^3)$이고 $x\\sin x = O(x^2)$이므로, 비율은 $O(x) \\to 0$이다.",
    "difficulty": "lv4",
    "_qid": "R-0276",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{x^2}-\\cos x}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 분자 분해 — $e^{x^2} - \\cos x = (e^{x^2} - 1) + (1 - \\cos x)$로 분해하여 각각의 극한을 구한다. $\\dfrac{e^u - 1}{u} \\to 1$과 $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$를 이용한다.\n\n**Step 1.** 분자를 분해한다.\n$\\dfrac{e^{x^2}-\\cos x}{x^2} = \\dfrac{e^{x^2}-1}{x^2} + \\dfrac{1-\\cos x}{x^2}$\n\n**Step 2.** 첫 번째 항: $u = x^2$으로 놓으면\n$\\dfrac{e^{x^2}-1}{x^2} = \\dfrac{e^u - 1}{u} \\to 1$\n\n**Step 3.** 두 번째 항:\n$\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$ (반각 공식 또는 테일러 전개)\n\n**Step 4.** $1 + \\dfrac{1}{2} = \\dfrac{3}{2}$\n\n**∴ 답: ④ $\\dfrac{3}{2}$**\n\n① $0$: 두 부분 모두 양수 극한을 가진다.\n② $\\dfrac{1}{2}$: $\\dfrac{1-\\cos x}{x^2}$ 부분만 구한 경우이다.\n③ $1$: $\\dfrac{e^{x^2}-1}{x^2}$ 부분만 구한 경우이다.\n⑤ $2$: 두 부분을 각각 $1$로 잘못 계산한 경우이다.\n\n**💡 포인트:** 복잡한 분자는 알려진 극한 형태로 분해한다. $\\dfrac{e^u-1}{u} \\to 1$, $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$는 필수 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0277",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\left(\\dfrac{\\sin x}{x}\\right)^{1/x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$e^{-1/6}$",
      "$e^{-1/3}$",
      "$e^{-1/2}$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $1^{\\infty}$ 부정형 — $\\dfrac{\\sin x}{x} \\to 1$이고 $\\dfrac{1}{x^2} \\to \\infty$이므로 $1^\\infty$ 부정형이다. $\\lim [f(x)]^{g(x)} = e^{\\lim g(x) \\ln f(x)}$를 이용한다.\n\n**Step 1.** 로그를 취한다.\n$\\ln\\left(\\dfrac{\\sin x}{x}\\right)^{1/x^2} = \\dfrac{1}{x^2} \\ln\\dfrac{\\sin x}{x}$\n\n**Step 2.** $\\sin x = x - \\dfrac{x^3}{6} + \\cdots$이므로\n$\\dfrac{\\sin x}{x} = 1 - \\dfrac{x^2}{6} + \\cdots$\n$\\ln\\dfrac{\\sin x}{x} = \\ln\\left(1 - \\dfrac{x^2}{6} + \\cdots\\right) \\approx -\\dfrac{x^2}{6}$ ($\\ln(1+u) \\approx u$)\n\n**Step 3.** $\\dfrac{1}{x^2} \\cdot \\left(-\\dfrac{x^2}{6}\\right) = -\\dfrac{1}{6}$\n\n**Step 4.** $e^{-1/6}$\n\n**∴ 답: ② $e^{-1/6}$**\n\n① $1$: $1^\\infty$ 부정형이므로 답이 $1$이 아닙니다.\n③ $e^{-1/3}$: $\\dfrac{x^3}{6}$의 계수를 잘못 처리한 경우이다.\n④ $e^{-1/2}$: $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$와 혼동한 경우이다.\n⑤ $0$: 극한은 양수이다.\n\n**💡 포인트:** $1^\\infty$ 부정형은 로그를 취한 후 $\\ln(1+u) \\approx u$ 근사를 적용한다.",
    "difficulty": "lv4",
    "_qid": "R-0278",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(0)=0$, $f'(0)=3$일 때, $\\lim_{x \\to 0}\\dfrac{f(\\sin 2x)}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 3",
      "③ 6",
      "④ 10",
      "⑤ 16"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수와 미분계수 — $f(0) = 0$이므로 $\\dfrac{f(t)}{t} \\to f'(0)$ ($t \\to 0$). $t = \\sin 2x$로 놓으면 $\\sin 2x \\to 0$이고, $\\dfrac{\\sin 2x}{x} \\to 2$이다.\n\n**Step 1.** $\\dfrac{f(\\sin 2x)}{x} = \\dfrac{f(\\sin 2x)}{\\sin 2x} \\cdot \\dfrac{\\sin 2x}{x}$\n\n**Step 2.** $x \\to 0$이면 $\\sin 2x \\to 0$이므로:\n$\\dfrac{f(\\sin 2x)}{\\sin 2x} = \\dfrac{f(t) - f(0)}{t - 0} \\to f'(0) = 3$\n\n**Step 3.** $\\dfrac{\\sin 2x}{x} = 2 \\cdot \\dfrac{\\sin 2x}{2x} \\to 2$\n\n**Step 4.** $3 \\times 2 = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\dfrac{f(g(x))}{x} = \\dfrac{f(g(x))}{g(x)} \\cdot \\dfrac{g(x)}{x}$로 분해한다. $f(0) = 0$일 때 $\\dfrac{f(t)}{t} \\to f'(0)$이다.",
    "difficulty": "lv3",
    "_qid": "R-0279",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt[3]{1+\\sin x}-1}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $(1+u)^{1/n} \\approx 1 + \\dfrac{u}{n}$ ($u \\to 0$)의 일반화된 이항 근사 — $\\sqrt[3]{1 + u} = (1+u)^{1/3} \\approx 1 + \\dfrac{u}{3}$. 이를 이용하면 $\\sqrt[3]{1+\\sin x} - 1 \\approx \\dfrac{\\sin x}{3}$이다.\n\n**Step 1.** $(1+u)^{1/3} - 1 \\approx \\dfrac{u}{3}$ ($u \\to 0$)을 적용한다.\n$\\sqrt[3]{1+\\sin x} - 1 \\approx \\dfrac{\\sin x}{3}$\n\n**Step 2.** $\\dfrac{\\sqrt[3]{1+\\sin x}-1}{x} \\approx \\dfrac{\\sin x}{3x}$\n\n**Step 3.** $\\lim_{x \\to 0} \\dfrac{\\sin x}{3x} = \\dfrac{1}{3}$\n\n**∴ 답: ② $\\dfrac{1}{3}$**\n\n① $\\dfrac{1}{6}$: $\\dfrac{1}{3}$과 $\\dfrac{\\sin x}{x}$를 추가로 곱한 경우이다.\n③ $\\dfrac{1}{2}$: $(1+u)^{1/2}$의 근사와 혼동한 경우이다.\n④ $1$: 세제곱근의 $\\dfrac{1}{3}$ 계수를 무시한 경우이다.\n⑤ $\\dfrac{2}{3}$: 계산 오류이다.\n\n**💡 포인트:** $(1+u)^\\alpha \\approx 1 + \\alpha u$ ($u \\to 0$)는 모든 지수 $\\alpha$에 대해 성립하는 일반 공식이다.",
    "difficulty": "lv3",
    "_qid": "R-0280",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(x)=x^2\\sin(1/x)$ ($x \\neq 0$), $f(0)=0$은 $x=0$에서 미분가능한가?",
    "answerType": "choice",
    "choices": [
      "미분가능",
      "미분불가능",
      "연속 아님",
      "판단 불가",
      "좌미분만 존재"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수의 정의로 직접 확인 — 미분가능성은 $\\lim_{h \\to 0} \\dfrac{f(h)-f(0)}{h}$가 존재하는지로 판단한다. $f(0) = 0$이므로 $\\dfrac{h^2 \\sin(1/h)}{h} = h\\sin(1/h)$의 극한을 조사한다.\n\n**Step 1.** $f'(0) = \\lim_{h \\to 0} \\dfrac{f(h) - f(0)}{h} = \\lim_{h \\to 0} \\dfrac{h^2 \\sin(1/h)}{h} = \\lim_{h \\to 0} h\\sin(1/h)$\n\n**Step 2.** $|h\\sin(1/h)| \\leq |h| \\to 0$ (조임 정리)\n\n**Step 3.** 따라서 $f'(0) = 0$이 존재한다. → 미분가능\n\n**∴ 답: ① 미분가능**\n\n② 미분불가능: $h\\sin(1/h) \\to 0$이므로 미분가능한다.\n③ 연속 아님: $f$는 $x = 0$에서 연속이다 ($x^2\\sin(1/x) \\to 0 = f(0)$).\n④ 판단 불가: 미분계수를 직접 구할 수 있으므로 판단 가능한다.\n⑤ 좌미분만 존재: 좌미분과 우미분 모두 $0$으로 같다.\n\n**💡 포인트:** $x^2\\sin(1/x)$는 $x = 0$에서 미분가능하지만, 도함수 $f'(x)$는 $x = 0$에서 연속이 아닙니다 (미분가능이지만 도함수가 불연속인 예).",
    "difficulty": "lv3",
    "_qid": "R-0281",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{\\tan x}-e^{\\sin x}}{x^3}$의 값에 $2$를 곱한 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -9",
      "② -4",
      "③ 1",
      "④ 5",
      "⑤ 11"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $e^a - e^b = e^b(e^{a-b} - 1)$ 변환 — $\\tan x - \\sin x$를 구하고, $\\dfrac{e^u - 1}{u} \\to 1$을 적용한다.\n\n**Step 1.** $e^{\\tan x} - e^{\\sin x} = e^{\\sin x}(e^{\\tan x - \\sin x} - 1)$\n\n**Step 2.** $\\tan x - \\sin x = \\dfrac{\\sin x}{\\cos x} - \\sin x = \\sin x \\left(\\dfrac{1}{\\cos x} - 1\\right) = \\sin x \\cdot \\dfrac{1 - \\cos x}{\\cos x}$\n\n$\\sin x \\approx x$, $1 - \\cos x \\approx \\dfrac{x^2}{2}$, $\\cos x \\to 1$이므로\n$\\tan x - \\sin x \\approx x \\cdot \\dfrac{x^2/2}{1} = \\dfrac{x^3}{2}$\n\n**Step 3.** $\\dfrac{e^{\\sin x}(e^{\\tan x - \\sin x} - 1)}{x^3} = e^{\\sin x} \\cdot \\dfrac{e^{\\tan x - \\sin x} - 1}{\\tan x - \\sin x} \\cdot \\dfrac{\\tan x - \\sin x}{x^3}$\n\n$e^{\\sin x} \\to e^0 = 1$, $\\dfrac{e^u - 1}{u} \\to 1$, $\\dfrac{\\tan x - \\sin x}{x^3} \\to \\dfrac{1}{2}$\n\n**Step 4.** $1 \\times 1 \\times \\dfrac{1}{2} = \\dfrac{1}{2}$\n$\\dfrac{1}{2} \\times 2 = 1$\n\n**∴ 답: $1$**\n\n**💡 포인트:** $\\tan x - \\sin x \\approx \\dfrac{x^3}{2}$는 고난도 극한에서 자주 사용되는 근사이다.",
    "difficulty": "lv4",
    "_qid": "R-0282",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\cos(\\sin x)-1}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\dfrac{\\cos u - 1}{u^2} \\to -\\dfrac{1}{2}$ ($u \\to 0$) — 이를 $u = \\sin x$에 적용하고, $\\dfrac{\\sin^2 x}{x^2} \\to 1$을 이용한다.\n\n**Step 1.** $\\dfrac{\\cos(\\sin x) - 1}{x^2} = \\dfrac{\\cos(\\sin x) - 1}{\\sin^2 x} \\cdot \\dfrac{\\sin^2 x}{x^2}$\n\n**Step 2.** $t = \\sin x$로 놓으면, $\\dfrac{\\cos t - 1}{t^2} \\to -\\dfrac{1}{2}$ ($t \\to 0$)\n\n**Step 3.** $\\dfrac{\\sin^2 x}{x^2} = \\left(\\dfrac{\\sin x}{x}\\right)^2 \\to 1$\n\n**Step 4.** $\\left(-\\dfrac{1}{2}\\right) \\times 1 = -\\dfrac{1}{2}$\n\n**∴ 답: ② $-\\dfrac{1}{2}$**\n\n① $-1$: $\\dfrac{\\cos u - 1}{u^2}$의 극한을 $-1$로 잘못 기억한 경우이다.\n③ $0$: $\\cos(\\sin 0) = \\cos 0 = 1$이지만 극한은 $0$이 아닙니다.\n④ $\\dfrac{1}{2}$: 부호를 반대로 한 경우이다 ($\\cos u - 1 < 0$).\n⑤ $1$: 계산 오류이다.\n\n**💡 포인트:** $\\dfrac{1-\\cos u}{u^2} \\to \\dfrac{1}{2}$이므로 $\\dfrac{\\cos u - 1}{u^2} \\to -\\dfrac{1}{2}$. 부호에 주의한다.",
    "difficulty": "lv4",
    "_qid": "R-0283",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0^+}x^x$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1/e$",
      "$1$",
      "$e$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $0^0$ 부정형 — $x \\to 0^+$일 때 밑 $x \\to 0$이고 지수 $x \\to 0$이므로 $0^0$ 부정형이다. $x^x = e^{x \\ln x}$로 변환하여 $x \\ln x$의 극한을 조사한다.\n\n**Step 1.** $x^x = e^{x \\ln x}$\n\n**Step 2.** $\\lim_{x \\to 0^+} x \\ln x$를 구한다.\n$x \\ln x = \\dfrac{\\ln x}{1/x}$ ($\\dfrac{-\\infty}{\\infty}$ 부정형)\n\n로피탈 정리: $\\dfrac{(\\ln x)'}{(1/x)'} = \\dfrac{1/x}{-1/x^2} = -x \\to 0$\n\n**Step 3.** $\\lim_{x \\to 0^+} x \\ln x = 0$\n\n**Step 4.** $\\lim_{x \\to 0^+} x^x = e^0 = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: $0^0$은 $0$이 아닙니다.\n② $1/e$: $x\\ln x$의 극한이 $-1$이 아닌 $0$이다.\n④ $e$: $x\\ln x$의 극한이 $1$이 아닌 $0$이다.\n⑤ 존재하지 않는다: 극한은 존재하며 $1$이다.\n\n**💡 포인트:** $0^0$ 부정형은 $e^{x\\ln x}$로 변환한다. $x\\ln x \\to 0$ ($x \\to 0^+$)은 로피탈이나 치환($t = -\\ln x$)으로 증명한다.",
    "difficulty": "lv4",
    "_qid": "R-0285",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\arctan x}{x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 역삼각함수의 극한 — $\\arctan x$의 $x = 0$에서의 미분계수를 이용한다. $\\dfrac{d}{dx}\\arctan x = \\dfrac{1}{1+x^2}$이므로 $\\dfrac{d}{dx}\\arctan x \\big|_{x=0} = 1$. 또는 치환 $t = \\arctan x$를 사용한다.\n\n**Step 1.** $t = \\arctan x$로 치환하면, $x = \\tan t$이고 $x \\to 0$이면 $t \\to 0$이다.\n$\\dfrac{\\arctan x}{x} = \\dfrac{t}{\\tan t}$\n\n**Step 2.** $\\lim_{t \\to 0} \\dfrac{t}{\\tan t} = \\lim_{t \\to 0} \\dfrac{t}{t} \\cdot \\dfrac{t}{\\tan t}$... \n더 간단히: $\\dfrac{t}{\\tan t} = \\dfrac{1}{\\tan t / t} \\to \\dfrac{1}{1} = 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 극한은 $0$이 아닙니다.\n② $\\dfrac{1}{2}$: 계산 오류이다.\n④ $\\dfrac{\\pi}{2}$: $\\lim_{x \\to \\infty} \\arctan x = \\dfrac{\\pi}{2}$와 혼동한 경우이다.\n⑤ $\\pi$: 계산 오류이다.\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{\\arctan x}{x} = 1$. 일반적으로 $\\lim_{x \\to 0} \\dfrac{f^{-1}(x)}{x} = \\dfrac{1}{f'(0)}$이다.",
    "difficulty": "lv3",
    "_qid": "R-0286",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(a)=b$, $f'(0)=a$일 때, $\\lim_{x \\to 0}\\dfrac{f(x)}{\\sin x}$의 값은? ($f(0)=0$)",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$1$",
      "$a$",
      "$a/2$",
      "존재하지 않는다"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 미분계수와 $\\dfrac{\\sin x}{x}$의 결합 — $f(0) = 0$이므로 $\\dfrac{f(x)}{x} \\to f'(0)$. 또한 $\\dfrac{x}{\\sin x} \\to 1$을 이용한다.\n\n**Step 1.** $\\dfrac{f(x)}{\\sin x} = \\dfrac{f(x)}{x} \\cdot \\dfrac{x}{\\sin x}$\n\n**Step 2.** $f(0) = 0$이므로 $\\dfrac{f(x)}{x} = \\dfrac{f(x)-f(0)}{x-0} \\to f'(0) = a$\n\n**Step 3.** $\\dfrac{x}{\\sin x} \\to 1$\n\n**Step 4.** $a \\times 1 = a$\n\n**∴ 답: ③ $a$**\n\n① $0$: $f'(0) = a \\neq 0$ (일반적으로).\n② $1$: $a = 1$일 때만 성립한다.\n④ $a/2$: 계산 오류이다.\n⑤ 존재하지 않는다: $f(0) = 0$이고 $f'(0)$이 존재하므로 극한도 존재한다.\n\n**💡 포인트:** $\\dfrac{f(x)}{\\sin x} = \\dfrac{f(x)}{x} \\cdot \\dfrac{x}{\\sin x} \\to f'(0) \\cdot 1$ ($f(0) = 0$일 때).",
    "difficulty": "lv3",
    "_qid": "R-0288",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^x+e^{-x}-2}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 쌍곡선 함수와 테일러 전개 — $e^x + e^{-x} = 2\\cosh x$이다. 테일러 전개를 이용하면 $e^x = 1 + x + \\dfrac{x^2}{2} + \\cdots$, $e^{-x} = 1 - x + \\dfrac{x^2}{2} + \\cdots$이므로 합은 $2 + x^2 + \\cdots$이다.\n\n**Step 1.** 테일러 전개를 적용한다.\n$e^x = 1 + x + \\dfrac{x^2}{2} + \\dfrac{x^3}{6} + \\cdots$\n$e^{-x} = 1 - x + \\dfrac{x^2}{2} - \\dfrac{x^3}{6} + \\cdots$\n\n**Step 2.** 합을 구한다.\n$e^x + e^{-x} = 2 + x^2 + \\dfrac{x^4}{12} + \\cdots$\n$e^x + e^{-x} - 2 = x^2 + \\dfrac{x^4}{12} + \\cdots$\n\n**Step 3.** $x^2$으로 나눕니다.\n$\\dfrac{x^2 + x^4/12 + \\cdots}{x^2} = 1 + \\dfrac{x^2}{12} + \\cdots \\to 1$\n\n**∴ 답: ③ $1$**\n\n① $0$: 분자의 주항이 $x^2$이므로 극한은 $0$이 아닙니다.\n② $\\dfrac{1}{2}$: $\\dfrac{1-\\cos x}{x^2} \\to \\dfrac{1}{2}$와 혼동한 경우이다.\n④ $\\dfrac{3}{2}$: 다른 극한과 혼동한 경우이다.\n⑤ $2$: $e^x - 1$과 $1 - e^{-x}$를 각각 $1$로 놓은 경우이다.\n\n**💡 포인트:** $e^x + e^{-x} - 2 \\approx x^2$이므로 $\\dfrac{e^x + e^{-x} - 2}{x^2} \\to 1$. 이는 $\\cosh x - 1 \\approx \\dfrac{x^2}{2}$의 $2$배이다.",
    "difficulty": "lv3",
    "_qid": "R-0289",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$f(0)=1$, $f'(0)=2$일 때, $\\lim_{x \\to 0}\\dfrac{f(x)^3-1}{x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -4",
      "② 2",
      "③ 6",
      "④ 9",
      "⑤ 10"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 합성함수의 미분과 극한 — $g(t) = t^3$에서 $t = f(x)$로 놓으면 $g(f(x)) = f(x)^3$. 연쇄법칙에 의해 $(g \\circ f)'(0) = g'(f(0)) \\cdot f'(0)$이다.\n\n**Step 1.** $h(x) = f(x)^3$으로 놓으면 $h(0) = f(0)^3 = 1^3 = 1$\n\n**Step 2.** $\\dfrac{f(x)^3 - 1}{x} = \\dfrac{h(x) - h(0)}{x - 0} \\to h'(0)$\n\n**Step 3.** 연쇄법칙: $h'(x) = 3f(x)^2 \\cdot f'(x)$\n$h'(0) = 3f(0)^2 \\cdot f'(0) = 3 \\times 1 \\times 2 = 6$\n\n**∴ 답: $6$**\n\n**💡 포인트:** $\\dfrac{[f(x)]^n - [f(a)]^n}{x-a} \\to n[f(a)]^{n-1} \\cdot f'(a)$. 합성함수의 미분계수를 연쇄법칙으로 구한다.",
    "difficulty": "lv3",
    "_qid": "R-0290",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin(e^x-1)-\\sin x}{x^2}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**핵심 개념:** 테일러 전개를 이용하여 $x \\to 0$에서 분자를 $x^2$까지 전개한다.\n\n**Step 1. $e^x - 1$ 전개**\n$$u = e^x - 1 = x + \\frac{x^2}{2} + \\frac{x^3}{6} + O(x^4)$$\n\n**Step 2. $\\sin(e^x - 1)$ 전개**\n$$\\sin u = u - \\frac{u^3}{6} + O(u^5) = x + \\frac{x^2}{2} + O(x^3)$$\n(3차 이상은 $x^2$으로 나눌 때 사라짐)\n\n**Step 3. 분자 계산**\n$$\\sin(e^x-1) - \\sin x = \\left(x + \\frac{x^2}{2} + O(x^3)\\right) - \\left(x - \\frac{x^3}{6} + O(x^5)\\right) = \\frac{x^2}{2} + O(x^3)$$\n\n**Step 4. 극한**\n$$\\lim_{x \\to 0}\\frac{\\sin(e^x-1)-\\sin x}{x^2} = \\frac{1}{2}$$\n\n**∴ 답: ③ $\\dfrac{1}{2}$**\n\n**💡 포인트:** $e^x - 1$의 전개에서 생기는 $x^3/6$과 $\\sin$의 $-u^3/6$이 상쇄되어, $x^2$ 계수만 남는다.",
    "difficulty": "lv4",
    "_qid": "R-0291",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "killer",
    "type": "복합 킬러",
    "problem": "$\\lim_{x \\to 0}\\dfrac{x-\\sin x}{x-\\tan x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-1$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 테일러 전개를 이용한 극한 — $x - \\sin x$와 $x - \\tan x$의 주요 항의 비를 구한다. $\\sin x \\approx x - \\dfrac{x^3}{6}$, $\\tan x \\approx x + \\dfrac{x^3}{3}$에서 $x - \\sin x \\approx \\dfrac{x^3}{6}$, $x - \\tan x \\approx -\\dfrac{x^3}{3}$이다.\n\n**Step 1.** 테일러 전개의 3차항:\n$x - \\sin x \\approx \\dfrac{x^3}{6}$\n$x - \\tan x \\approx -\\dfrac{x^3}{3}$\n\n**Step 2.** 비를 구한다.\n$\\dfrac{x - \\sin x}{x - \\tan x} \\approx \\dfrac{x^3/6}{-x^3/3} = \\dfrac{1/6}{-1/3} = -\\dfrac{1}{2}$\n\n**∴ 답: ① $-\\dfrac{1}{2}$**\n\n② $-1$: 분자·분모의 계수를 같게 본 경우이다.\n③ $0$: $0/0$ 부정형이지만 극한은 $0$이 아닙니다.\n④ $\\dfrac{1}{2}$: 부호를 반대로 한 경우이다.\n⑤ $1$: 분자·분모가 같다고 착각한 경우이다.\n\n**💡 포인트:** $x - \\sin x \\approx \\dfrac{x^3}{6}$, $x - \\tan x \\approx -\\dfrac{x^3}{3}$은 고난도 극한의 필수 근사식이다.",
    "difficulty": "lv4",
    "_qid": "R-0293",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 1}\\dfrac{x^5-1}{x-1}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 5",
      "② 7",
      "③ 8",
      "④ 9",
      "⑤ 10"
    ],
    "answer": 0,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 인수분해 공식 — $x^n - 1 = (x-1)(x^{n-1} + x^{n-2} + \\cdots + x + 1)$. 따라서 $\\dfrac{x^n - 1}{x - 1} = x^{n-1} + x^{n-2} + \\cdots + 1$이고, $x \\to 1$을 대입하면 $n$개의 $1$의 합인 $n$이 된다.\n\n**Step 1.** $\\dfrac{x^5 - 1}{x - 1} = x^4 + x^3 + x^2 + x + 1$ ($x \\neq 1$)\n\n**Step 2.** $x \\to 1$을 대입한다.\n$1 + 1 + 1 + 1 + 1 = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** $\\lim_{x \\to a} \\dfrac{x^n - a^n}{x - a} = na^{n-1}$. 이는 $f(x) = x^n$의 $x = a$에서의 미분계수이기도 한다. $a = 1$이면 $n \\cdot 1^{n-1} = n$.",
    "difficulty": "lv2",
    "_qid": "R-0294",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_calc",
    "type": "극한값 계산",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sqrt{1+3x}-1}{\\sqrt{1+5x}-1}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{5}$",
      "$1$",
      "$\\dfrac{5}{3}$",
      "$5$"
    ],
    "answer": 1,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 무리식의 비의 극한 — 분자·분모를 각각 유리화하거나, $\\sqrt{1+u} - 1 \\approx \\dfrac{u}{2}$ ($u \\to 0$)의 근사를 이용한다.\n\n**Step 1.** 선형 근사를 적용한다.\n$\\sqrt{1+3x} - 1 \\approx \\dfrac{3x}{2}$\n$\\sqrt{1+5x} - 1 \\approx \\dfrac{5x}{2}$\n\n**Step 2.** 비를 구한다.\n$\\dfrac{3x/2}{5x/2} = \\dfrac{3}{5}$\n\n**[유리화 풀이 (검증)]:**\n$\\dfrac{\\sqrt{1+3x}-1}{\\sqrt{1+5x}-1} = \\dfrac{(\\sqrt{1+3x}-1)(\\sqrt{1+5x}+1)}{(\\sqrt{1+5x}-1)(\\sqrt{1+5x}+1)} \\cdot \\dfrac{\\sqrt{1+3x}+1}{\\sqrt{1+3x}+1}$\n\n유리화하면: $\\dfrac{3x(\\sqrt{1+5x}+1)}{5x(\\sqrt{1+3x}+1)} = \\dfrac{3(\\sqrt{1+5x}+1)}{5(\\sqrt{1+3x}+1)} \\to \\dfrac{3 \\cdot 2}{5 \\cdot 2} = \\dfrac{3}{5}$\n\n**∴ 답: ② $\\dfrac{3}{5}$**\n\n① $\\dfrac{1}{5}$: 분자의 $3$을 무시한 경우이다.\n③ $1$: 두 무리식의 계수 차이를 무시한 경우이다.\n④ $\\dfrac{5}{3}$: 분자와 분모를 바꾼 경우이다.\n⑤ $5$: $\\dfrac{5x}{x} = 5$로 잘못 계산한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\sqrt{1+ax}-1}{\\sqrt{1+bx}-1} \\to \\dfrac{a}{b}$ ($x \\to 0$). 무리식 비의 극한은 계수의 비와 같다.",
    "difficulty": "lv3",
    "_qid": "R-0295",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "indeterminate",
    "type": "부정형",
    "problem": "$\\lim_{x \\to 0}\\dfrac{e^{4x}-1}{\\sin 2x}$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -8",
      "② -1",
      "③ 1",
      "④ 2",
      "⑤ 6"
    ],
    "answer": 3,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 지수-삼각 혼합 극한 — $\\lim_{x \\to 0} \\dfrac{e^{ax}-1}{\\sin bx} = \\dfrac{a}{b}$. 이는 $\\dfrac{e^{ax}-1}{ax} \\to 1$과 $\\dfrac{bx}{\\sin bx} \\to 1$을 결합한 결과이다.\n\n**Step 1.** $\\dfrac{e^{4x}-1}{\\sin 2x} = \\dfrac{e^{4x}-1}{4x} \\cdot \\dfrac{2x}{\\sin 2x} \\cdot \\dfrac{4}{2}$\n\n**Step 2.** $x \\to 0$이면:\n$\\dfrac{e^{4x}-1}{4x} \\to 1$, $\\dfrac{2x}{\\sin 2x} \\to 1$\n\n**Step 3.** $1 \\times 1 \\times 2 = 2$\n\n**∴ 답: $2$**\n\n**💡 포인트:** $\\dfrac{e^{ax}-1}{\\sin bx} \\to \\dfrac{a}{b}$는 수능에서 반복 출제되는 핵심 공식이다.",
    "difficulty": "lv2",
    "_qid": "R-0296",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "limit_infinity",
    "type": "무한대 극한",
    "problem": "$\\lim_{x \\to \\infty}(\\sqrt{x^2+10x}-x)$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① 2",
      "② 4",
      "③ 5",
      "④ 6",
      "⑤ 15"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** $\\infty - \\infty$ 부정형의 유리화 — $\\sqrt{x^2 + px} - x$ 형태는 유리화하면 $\\dfrac{px}{\\sqrt{x^2+px}+x} \\to \\dfrac{p}{2}$이다.\n\n**Step 1.** 유리화한다.\n$\\sqrt{x^2+10x}-x = \\dfrac{(x^2+10x)-x^2}{\\sqrt{x^2+10x}+x} = \\dfrac{10x}{\\sqrt{x^2+10x}+x}$\n\n**Step 2.** 분자·분모를 $x$로 나눕니다.\n$= \\dfrac{10}{\\sqrt{1+10/x}+1}$\n\n**Step 3.** $x \\to \\infty$이면 $10/x \\to 0$이므로\n$\\to \\dfrac{10}{1+1} = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** $\\lim_{x \\to \\infty}(\\sqrt{x^2+px}-x) = \\dfrac{p}{2}$. 여기서 $p = 10$이므로 답은 $5$이다.",
    "difficulty": "lv2",
    "_qid": "R-0297",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "trig_limit",
    "type": "삼각함수 극한",
    "problem": "$\\lim_{x \\to 0}\\dfrac{\\sin 6x}{\\sin 2x}$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 삼각함수 비의 극한 — $\\lim_{x \\to 0} \\dfrac{\\sin ax}{\\sin bx} = \\dfrac{a}{b}$. 이는 $\\dfrac{\\sin ax}{ax} \\to 1$과 $\\dfrac{bx}{\\sin bx} \\to 1$을 결합한 결과이다.\n\n**Step 1.** $\\dfrac{\\sin 6x}{\\sin 2x} = \\dfrac{\\sin 6x}{6x} \\cdot \\dfrac{2x}{\\sin 2x} \\cdot \\dfrac{6}{2}$\n\n**Step 2.** $x \\to 0$이면:\n$\\dfrac{\\sin 6x}{6x} \\to 1$, $\\dfrac{2x}{\\sin 2x} \\to 1$\n\n**Step 3.** $1 \\times 1 \\times 3 = 3$\n\n**∴ 답: ③ $3$**\n\n① $1$: $\\sin$이 상쇄된다고 착각한 경우이다.\n② $2$: $\\dfrac{6}{2}$가 아닌 다른 계산을 한 경우이다.\n④ $4$: 계산 오류이다.\n⑤ $6$: 분모의 $2$를 무시한 경우이다.\n\n**💡 포인트:** $\\dfrac{\\sin ax}{\\sin bx} \\to \\dfrac{a}{b}$ ($x \\to 0$)는 수능 기본 공식이다.",
    "difficulty": "lv1",
    "_qid": "R-0298",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{e^{3x}-1}{x} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 연속일 때, $a$의 값은?",
    "answerType": "choice",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$e$",
      "$e^3$"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 구간별 정의 함수의 연속 조건 — $f$가 $x = 0$에서 연속이려면 $\\lim_{x \\to 0} f(x) = f(0) = a$이다. $\\lim_{x \\to 0} \\dfrac{e^{kx}-1}{x} = k$를 이용한다.\n\n**Step 1.** $x \\neq 0$일 때의 극한을 구한다.\n$\\lim_{x \\to 0} \\dfrac{e^{3x}-1}{x} = 3 \\cdot \\lim_{x \\to 0} \\dfrac{e^{3x}-1}{3x} = 3 \\times 1 = 3$\n\n**Step 2.** 연속 조건: $a = \\lim_{x \\to 0} f(x) = 3$\n\n**∴ 답: ③ $3$**\n\n① $a = 1$: $\\dfrac{e^x - 1}{x} \\to 1$과 혼동한 경우이다. 여기서는 $3x$이다.\n② $a = 2$: 계산 오류이다.\n④ $a = e$: $e^{3 \\cdot 0} = 1$이지 $e$가 아닙니다.\n⑤ $a = e^3$: $e^{3x}$에 $x = 1$을 대입한 경우이다.\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{e^{kx}-1}{x} = k$. 지수의 계수가 그대로 극한값이 된다.",
    "difficulty": "lv2",
    "_qid": "R-0299",
    "_reviewed": true,
    "_source": "original"
  },
  {
    "_type": "continuity",
    "type": "함수의 연속",
    "problem": "$f(x)=\\begin{cases} \\dfrac{\\sin 5x}{x} & (x \\neq 0) \\\\ a & (x=0) \\end{cases}$이 연속일 때, $a$의 값을 구하시오.",
    "answerType": "choice",
    "choices": [
      "① -5",
      "② 4",
      "③ 5",
      "④ 7",
      "⑤ 8"
    ],
    "answer": 2,
    "explanation": "**[풀이]**\n\n**[핵심 개념]:** 삼각함수 극한과 연속 — $\\lim_{x \\to 0} \\dfrac{\\sin kx}{x} = k$를 이용하여 극한값을 구하고, 연속 조건으로 $a$를 결정한다.\n\n**Step 1.** $x \\neq 0$일 때의 극한을 구한다.\n$\\lim_{x \\to 0} \\dfrac{\\sin 5x}{x} = 5 \\cdot \\lim_{x \\to 0} \\dfrac{\\sin 5x}{5x} = 5 \\times 1 = 5$\n\n**Step 2.** 연속 조건: $a = \\lim_{x \\to 0} f(x) = 5$\n\n**∴ 답: $5$**\n\n**💡 포인트:** $\\lim_{x \\to 0} \\dfrac{\\sin kx}{x} = k$. $\\sin$ 안의 계수가 그대로 극한값이 된다. 연속 조건은 '극한값 = 함수값'이다.",
    "difficulty": "lv2",
    "_qid": "R-0300",
    "_reviewed": true,
    "_source": "original"
  }
];

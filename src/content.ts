export const folders = [
  "01-Number-Systems",
  "02-Sets-and-Logic",
  "03-Functions-and-Mappings",
  "04-Summation-and-Product-Notation",
  "05-Einstein-Summation-and-Index-Notation",
  "06-Proof-Techniques",
];
export const chapters = [
  {
    name: "Number systems",
    hook: "Why can a computer count three words exactly but struggle to store 0.1?",
    notes: [
      "If you count the pieces of text in a message, you need whole numbers. If you describe a model weight, a number the model learns during training, you might need a negative fraction like −0.37.",
      "Start with counting numbers ℕ (we include zero). Add negatives to get integers ℤ. Allow fractions of integers with a nonzero denominator to get rationals ℚ. Real numbers ℝ also include values like √2 that cannot be written as fractions. Complex numbers ℂ add an imaginary part, as in 2 + 3i, where i² = −1.",
      "Computers store numbers with a limited number of binary digits, or bits. In binary, 0.1 repeats forever, just as one third repeats in decimal. A floating-point format keeps a limited set of significant digits and an exponent that sets their scale. FP16 uses 16 bits per value, half the storage of FP32. Some values must be rounded.",
    ],
    rule: "Absolute error = |original − stored|",
    meaning:
      "The bars mean distance, so the error is never negative. Rounding −0.37 to the nearest tenth gives −0.4. The distance is 0.03. Our decimal slider illustrates the idea of precision.",
    label: "Decimal places",
    min: 0,
    max: 3,
    start: 1,
    run: (x: number) => {
      let v = (-0.374).toFixed(x);
      return [
        "Original weight  −0.374",
        "Stored weight  " + v,
        "Distance  " + Math.abs(-0.374 - Number(v)).toFixed(3),
      ];
    },
    effect:
      "More decimal places make the spacing between available values smaller.",
    questions: [
      [
        "What is the smallest family above that includes −4?",
        "Integers",
        "Counting numbers",
        "−4 is a whole number below zero. It first appears when we add negatives.",
      ],
      [
        "Store 0.126 to two decimal places. What is the error?",
        "0.004",
        "0.006",
        "The third decimal is 6, so we round up to 0.13. Subtract 0.126 from 0.130.",
      ],
    ],
  },
  {
    name: "Sets and logic",
    hook: "Which next words can the model actually choose?",
    notes: [
      "Imagine a writing app that can suggest red, blue or gold. A game allows only blue or green. To make a legal suggestion, the word must appear on both lists.",
      "A set is a collection of distinct items. Order and duplicates do not matter. Write blue ∈ A to say blue belongs to set A. A ∩ B keeps shared items. A ∪ B includes anything in either set. A ∖ B keeps items in A that are absent from B.",
      "A predicate is a yes-or-no test, such as “is this token allowed?” A token is one piece of text. AND requires both tests to pass. OR needs at least one. NOT reverses a test. The symbol ∀ means every item passes, while ∃ means at least one passes. If a decoder filters every token out, the app needs a fallback before it can generate text.",
    ],
    rule: "A ∩ B = {w ∈ A | w ∈ B}",
    meaning:
      "Read this as “keep each word w from A that also belongs to B.” The vertical bar means “such that.” With A = {red, blue, gold} and B = {blue, green}, only blue passes.",
    label: "Allowed colors from the ordered list blue, green, red, gold",
    min: 1,
    max: 4,
    start: 2,
    run: (x: number) => {
      const b = ["blue", "green", "red", "gold"].slice(0, x);
      return [
        "Suggestions A = {red, blue, gold}",
        "Allowed B = {" + b.join(", ") + "}",
        "Both = {" + b.filter((w) => w !== "green").join(", ") + "}",
      ];
    },
    effect:
      "Allowing green changes nothing because the model did not suggest it. Allowing red adds a second match.",
    questions: [
      [
        "Does green belong to the union in the original example?",
        "Yes",
        "No",
        "Green is in B. A union needs membership in either set.",
      ],
      [
        "If B becomes {green}, is any suggestion allowed?",
        "No",
        "Yes",
        "Green is absent from A. The intersection is empty.",
      ],
    ],
  },
  {
    name: "Functions and mappings",
    hook: "Does it matter which model layer runs first?",
    notes: [
      "A function is a rule that assigns exactly one output to each valid input. Think of a simple layer that doubles a number. If the next layer adds one, the order determines the result.",
      "The domain lists allowed inputs. The codomain lists possible target values. The range contains the outputs actually reached. Squaring real numbers gives only nonnegative outputs, even if we choose all real numbers as the codomain.",
      "A function is injective if different inputs always give different outputs. It is surjective if every value in its codomain is reached. Both together mean bijective. A model function called ReLU replaces negative values by zero. It loses the distinction between −1 and −2, so it is not injective.",
    ],
    rule: "g(f(x)) = 2x + 1",
    meaning:
      "x is the starting number. f doubles it and g adds one. Read from the inside out. At x = 2, f gives 4, then g gives 5.",
    label: "Starting number x",
    min: -3,
    max: 5,
    start: 2,
    run: (x: number) => [
      "Double " + x + " → " + 2 * x,
      "Then add one → " + (2 * x + 1),
      "Reverse the order → 2 × (" + x + " + 1) = " + (2 * x + 2),
    ],
    effect:
      "Each extra unit of input raises both outputs by two. The reversed rule stays one higher because it doubles the added one too.",
    questions: [
      ["What is g(f(3))?", "7", "8", "Double 3 to get 6, then add 1."],
      [
        "Is squaring injective on the real numbers?",
        "No",
        "Yes",
        "Both −2 and 2 give 4. Two inputs share an output.",
      ],
    ],
  },
  {
    name: "Summation and product notation",
    hook: "How do you write a calculation with thousands of terms?",
    notes: [
      "A model may combine information from thousands of earlier tokens. Writing out every addition would hide the pattern. A single symbol tells us what to repeat and where to stop.",
      "Σ (sigma) adds terms. Π (capital pi) multiplies them. The index is a counter that selects one term at a time. You can rename the counter without changing the calculation.",
      "Attention adds values after weighting their importance. To get the probability of a whole sequence, multiply each token’s probability given the earlier tokens. Three successive chances of one half give one eighth.",
    ],
    rule: "Σᵢ₌₁ⁿ aᵢ   and   Πᵢ₌₁ⁿ aᵢ",
    meaning:
      "Start i at 1 and stop at n, the last position. The symbol aᵢ means the value at position i. With 2, 3, 4 the sum is 9 and the product is 24. Starting instead at zero requires shifting the positions. The same values are i + 2 for i = 0, 1, 2.",
    label: "Number of terms n",
    min: 1,
    max: 5,
    start: 3,
    run: (x: number) => {
      const a = Array.from({ length: x }, (_, j) => j + 2);
      return [
        "Terms  " + a.join(", "),
        a.join(" + ") + " = " + a.reduce((s, v) => s + v),
        a.join(" × ") + " = " + a.reduce((s, v) => s * v),
      ];
    },
    effect:
      "The fourth term adds 5 to the sum but multiplies the product by 5.",
    questions: [
      [
        "What is the sum of i from 1 through 4?",
        "10",
        "24",
        "Add 1 + 2 + 3 + 4. Multiplying would give 24.",
      ],
      [
        "Two successive token chances are 0.5 and 0.2. What is the chance of the pair?",
        "0.1",
        "0.7",
        "Multiply 0.5 by 0.2. Half of 0.2 is 0.1.",
      ],
    ],
  },
  {
    name: "Einstein summation and index notation",
    hook: "How can two lists of numbers produce one attention score?",
    notes: [
      "A model represents each token with numbers. In attention, a query describes what a token is looking for. A key describes what another token offers. To compare them, pair up their numbers by position.",
      "A tensor is an array of numbers. Index labels name its directions. A list needs one label for position. A table needs two, one for row and one for column.",
      "In explicit einsum notation, labels after the arrow stay in the result. Labels missing from the output are summed over. In ij,jk → ik the shared j pairs each row entry with a column entry. Summing those products leaves a table indexed by i and k.",
    ],
    rule: "j,j →  scalar     ·     Σⱼ qⱼ kⱼ",
    meaning:
      "q is the query and k is the key. Both use j for the same position. A blank output after the arrow means one number, called a scalar. With q = [2, 3] and k = [4, 5], add 8 and 15 to get 23. Attention scales this score before turning scores into weights.",
    label: "First query value",
    min: -3,
    max: 6,
    start: 2,
    run: (x: number) => [
      "Position 1   " + x + " × 4 = " + 4 * x,
      "Position 2   3 × 5 = 15",
      "Score   " + 4 * x + " + 15 = " + (4 * x + 15),
    ],
    effect:
      "Changing the first query value by one changes the score by four because its matching key value is four.",
    questions: [
      [
        "What is the dot product of [1, 2] and [3, 4]?",
        "11",
        "10",
        "Multiply matching entries. 1 × 3 + 2 × 4 = 3 + 8 = 11.",
      ],
      [
        "Which index is removed in ij,jk → ik?",
        "j",
        "k",
        "The output keeps i and k. The products are added over j.",
      ],
    ],
  },
  {
    name: "Proof techniques",
    hook: "Do the probabilities always add up to one?",
    notes: [
      "Checking two or three examples can suggest a rule. A proof explains why every allowed input follows it. Start with the rule a model uses to convert positive weights into probabilities.",
      "A direct proof starts with the assumptions and works toward the claim. A contradiction proof assumes the claim is false and finds an impossible consequence. For example, if positive weights summed to zero, adding the first positive weight and then more positive numbers would somehow have to bring the total back down.",
      "To prove “if A then B” by contrapositive, show that when B is false, A must be false. Induction handles a sequence of cases. Prove the first case, assume case n holds, then show why case n + 1 follows. A sum of one positive weight is positive. Adding another positive weight keeps it positive.",
    ],
    rule: "pᵢ = wᵢ / S     ·     Σᵢ pᵢ = S / S = 1",
    meaning:
      "wᵢ is the positive weight of token i. S is the sum of all weights, so it cannot be zero. Each probability pᵢ divides its weight by S. Adding the fractions puts the original sum S on top. Softmax uses this step after converting scores into positive weights.",
    label: "Weight of the first token",
    min: 1,
    max: 9,
    start: 2,
    run: (x: number) => [
      "Total S = " + x + " + 3 = " + (x + 3),
      "Shares   " + x + "/" + (x + 3) + " and 3/" + (x + 3),
      "Sum   (" + x + " + 3) / " + (x + 3) + " = 1",
    ],
    effect:
      "The first share grows and the second shrinks. The shared denominator changes with them, so the total stays one.",
    questions: [
      [
        "Weights are 1 and 3. What is the second probability?",
        "¾",
        "⅓",
        "The total is 4. Divide the second weight by 4.",
      ],
      [
        "Which argument proves the rule for every positive list?",
        "Combine fractions over S",
        "Try 100 lists",
        "The common denominator argument works for every positive total. Examples alone leave other lists unchecked.",
      ],
    ],
  },
];

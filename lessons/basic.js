// Topic, question, intuition, input, default, max, visual unit,
// worked steps, notation, model application, check, choices (correct first), rationale.
export const topics = [
  [
    "Numbers and variables",
    "How much will the coffee cost?",
    "Each cup costs $3. Your friends keep changing their orders. Give the cup count a name, x, so one rule can price any order.",
    "Cups",
    3,
    6,
    "cup",
    (x) => [
      x + (x === 1 ? " cup" : " cups") + " × $3",
      Array(x).fill("3").join(" + "),
      "$" + 3 * x,
    ],
    "Total = 3 × x|The 3 stays fixed. The letter x holds the number of cups. Multiplying means adding the same price once per cup.",
    "A large language model (LLM) predicts what piece of text might come next. Each piece is called a token. If each message uses 3 tokens, x such messages use 3 × x tokens, ignoring formatting.",
    "Four messages use 3 tokens each. How many tokens altogether?",
    ["12", "7", "3"],
    "Add 3 four times. The number of messages changes, while tokens per message stays fixed.",
  ],
  [
    "Algebra",
    "How far did you ride?",
    "A cab charges $2 to start and $3 per mile. You know the bill. To recover the distance, undo the charges in reverse order.",
    "Bill ($)",
    11,
    20,
    "$",
    (b) => [
      b + " = 2 + 3 × d",
      b + " − 2 = " + (b - 2),
      b - 2 + " ÷ 3 = " + (b - 2) / 3 + " mi",
    ],
    "d = (b − 2) ÷ 3|b is the bill and d is distance. Subtract 2 from both sides of the bill equation, then divide both sides by 3. Parentheses tell us what to do first.",
    "A model has a limit on how many tokens fit at once. If 2 slots hold instructions and each example takes 3 slots, the same calculation gives the number of examples that fit.",
    "With 14 slots and 2 reserved, how many 3-slot examples fit?",
    ["4", "6", "12"],
    "14 − 2 leaves 12 slots. Divide by 3 slots per example.",
    5,
    3,
  ],
  [
    "Functions",
    "What will the oven display?",
    "Your recipe uses Celsius but the oven reads Fahrenheit. A function is a repeatable rule that gives one output for each allowed input.",
    "Celsius",
    20,
    50,
    "°C",
    (x) => [
      x + " × 9 = " + 9 * x,
      9 * x + " ÷ 5 = " + 1.8 * x,
      1.8 * x + " + 32 = " + (1.8 * x + 32) + "°F",
    ],
    "f(x) = 9 × x ÷ 5 + 32|x is the Celsius reading. Read f(x) as “the output of rule f for x.” Scaling changes the size of a degree. Adding 32 aligns the freezing points.",
    "Inside an LLM, a function called an activation transforms numbers. One simple example, ReLU, returns zero for negative inputs and keeps positive inputs unchanged. Modern models often use smoother rules.",
    "What does ReLU return for −2?",
    ["0", "2", "−2"],
    "The rule replaces every negative input with zero.",
    0,
    5,
  ],
  [
    "Exponents and powers",
    "How fast does a message spread?",
    "Each person forwards a message to two new people. Starting with one sender, each round doubles the number of new recipients.",
    "Rounds",
    3,
    5,
    "round",
    (x) => [
      "2 raised to " + x,
      Array(x).fill(2).join(" × "),
      2 ** x + " people",
    ],
    "2ⁿ = 2 × … × 2|The base 2 is the growth factor. The exponent n counts how many copies of 2 to multiply. This counts only the latest round.",
    "An LLM gives possible next tokens scores. A rule called softmax raises a fixed number e (about 2.718) to each score, then divides each result by their sum. Higher scores get larger shares.",
    "What is 2 raised to 4?",
    ["16", "8", "6"],
    "2 × 2 = 4, then 4 × 2 = 8 and 8 × 2 = 16.",
  ],
  [
    "Logarithms",
    "How many doublings did it take?",
    "A photo starts with one share. The audience doubles each round. You know the final audience and want the number of rounds. A logarithm reverses a power.",
    "Audience",
    8,
    32,
    "people",
    (x) => [
      "Start at 1",
      Array.from({ length: Math.log2(x) + 1 }, (_, i) => 2 ** i).join(" → "),
      Math.log2(x) + " rounds",
    ],
    "log₂(x) = n|The small 2 means doubling. x is the final count. n is the exponent that makes 2ⁿ equal x. Count the arrows between numbers.",
    "Training measures mistakes using negative log probability. With base 2, a correct token given probability 1/8 costs 3 bits because 2³ = 8. A less surprising 1/2 costs only 1 bit. Training often uses base e instead.",
    "How many doublings take 1 to 16?",
    ["4", "8", "3"],
    "Follow 1 → 2 → 4 → 8 → 16. There are four jumps.",
    1,
    "power",
  ],
  [
    "Summation notation",
    "How many pages did you read?",
    "You read one page on day one, two on day two and so on. A short instruction can replace a long row of additions.",
    "Days",
    4,
    6,
    "day",
    (x) => [
      "Days 1 to " + x,
      Array.from({ length: x }, (_, i) => i + 1).join(" + "),
      (x * (x + 1)) / 2 + " pages",
    ],
    "Σ (i = 1 to n) i|Σ means add. i is the day number, starting at 1 and stopping at the last day n. The final i says to add that day’s number.",
    "Attention combines information from tokens. For each numerical feature, the model multiplies each token’s contribution by its importance weight, then sums those products.",
    "Two weighted contributions are 2 and 5. What is their sum?",
    ["7", "10", "3"],
    "The weighting is already done. Add 2 + 5.",
  ],
  [
    "Mean, median and variance",
    "Are your waits consistent?",
    "Three buses arrive after 2, 4 and x minutes. The mean shares total time equally. The median is the middle sorted time. Variance tells us how spread out the waits are.",
    "Last wait",
    9,
    12,
    "min",
    (x) => {
      let m = (6 + x) / 3,
        s = [2, 4, x].map((v) => (v - m) ** 2);
      return [
        "2, 4, " + x + " → median 4",
        6 + x + " ÷ 3 = " + m + " mean",
        s.reduce((a, b) => a + b) / 3 + " variance",
        "Mean = (2 + 4 + " +
          x +
          ") ÷ 3 = " +
          m +
          ". Squared gaps from " +
          m +
          " are (2 − " +
          m +
          ")², (4 − " +
          m +
          ")² and (" +
          x +
          " − " +
          m +
          ")². Average them → (" +
          s.join(" + ") +
          ") ÷ 3 = " +
          s.reduce((a, b) => a + b) / 3 +
          " min².",
      ];
    },
    "Variance = mean of (value − mean)²|The small 2 means multiply a gap by itself. Squaring keeps opposite gaps from cancelling. We treat these three waits as the full population.",
    "Some LLMs use LayerNorm to keep numbers on a steady scale. It subtracts the mean of a token’s features and divides by the square root of their variance plus a tiny constant. Median is useful for comparison here.",
    "Which measure stays at 4 when the last wait rises from 9 to 12?",
    ["Median", "Mean", "Variance"],
    "The middle of 2, 4, 12 is still 4. Both the average and spread increase.",
    6,
    3,
  ],
  [
    "Basic probability",
    "Will you draw a blue ticket?",
    "A bag holds six equally likely tickets. Count the blue ones and compare with all six to measure your chance.",
    "Blue tickets",
    2,
    6,
    "ticket",
    (x) => [
      x + " blue of 6",
      x + " ÷ 6",
      "≈ " + ((100 * x) / 6).toFixed(1) + "%",
    ],
    "P(blue) = blue count ÷ 6|P means probability. Zero means impossible and one means certain. Multiply by 100 to express the same share as a percentage.",
    "An LLM assigns probabilities to possible next tokens. They sum to 1. Sampling means drawing one token according to those chances, like drawing from a bag with more tickets for likely choices.",
    "What chance do 3 blue tickets out of 6 give?",
    ["50%", "33%", "3%"],
    "3 ÷ 6 = 0.5, or half the bag.",
    0,
  ],
  [
    "Conditional probability",
    "Will you need an umbrella on a cloudy day?",
    "Of ten days, five were cloudy. You know today is cloudy, so use only those five days to estimate the chance of rain.",
    "Rainy cloudy days",
    3,
    5,
    "cloud",
    (x) => ["5 cloudy of 10", x + " rainy ÷ 5", 20 * x + "%"],
    "P(rain | cloudy) = both ÷ cloudy|The vertical line reads “given.” Count days with both conditions, then divide by the count meeting the given condition.",
    "Next-token probabilities depend on earlier text. After “spread butter on” the token “toast” may be likely. After “raise a” it has a different context. A model learns these relationships from examples.",
    "Two of five cloudy days had rain. Given clouds, what is the estimate?",
    ["40%", "20%", "50%"],
    "Use the five cloudy days as the group. 2 ÷ 5 = 0.4.",
    0,
  ],
  [
    "Derivatives",
    "How fast are you moving right now?",
    "A toy car travels t² meters in t seconds. Dividing total distance by time gives average speed. To find speed at one instant, shrink the time window.",
    "Seconds",
    3,
    5,
    "s",
    (t) => [
      "Distance " + t * t + " m",
      "2 × " + t,
      2 * t + " m/s",
      "Over the next 1 second the average speed is " +
        (2 * t + 1) +
        " m/s. Over 0.1 seconds it is " +
        (2 * t + 0.1) +
        " m/s. Over 0.01 it is " +
        (2 * t + 0.01) +
        " m/s. These approach " +
        2 * t +
        " m/s.",
    ],
    "d(t²)/dt = 2t|d/dt asks for the rate as time t changes. For a short interval h, the distance change is (t+h)² − t² = 2th + h². Divide by h to get 2t + h. As h approaches zero, only 2 × t remains.",
    "Training adjusts numbers called weights to reduce an error score called loss. A positive derivative means a small increase in that weight locally raises loss, so a small decrease can help.",
    "What is the instantaneous speed at 4 seconds?",
    ["8 m/s", "16 m/s", "4 m/s"],
    "Use the rate 2 × 4 = 8. The distance is 16 meters.",
  ],
  [
    "Partial derivatives",
    "What does extra width add?",
    "A garden has width w and length l. Both affect area. Hold length fixed to isolate what one more meter of width adds.",
    "Length (m)",
    4,
    6,
    "m",
    (l) => [
      "Width 2 → 3",
      "Area " + 2 * l + " → " + 3 * l,
      3 * l + " − " + 2 * l + " = " + l,
    ],
    "∂(w × l)/∂w = l|The curled ∂ means change just one input. Here width w changes and length l stays fixed. Each extra meter adds l square meters, at any width.",
    "A model has many weights. Training asks how loss changes with each weight while the others stay fixed. The list of these partial derivatives is called the gradient.",
    "Length is 5 m. How much area does one extra meter of width add?",
    ["5 m²", "1 m²", "10 m²"],
    "The new strip is 1 meter wide and 5 meters long.",
  ],
  [
    "Chain rule",
    "How quickly does a square garden grow?",
    "The side of a square grows by 2 meters per day. Time changes the side, which changes area. Link the two rates to find how fast area grows now.",
    "Days",
    2,
    5,
    "day",
    (t) => [
      "Side 2 × " + t + " = " + 2 * t,
      "2 × " + 2 * t + " = " + 4 * t,
      4 * t + " × 2 = " + 8 * t + " m²/day",
    ],
    "dA/dt = (dA/ds) × (ds/dt)|A is area, s is side and t is time. Since A = s², area changes at 2 × s per meter. The side grows at 2 meters per day. Multiply the rates to get area change per day.",
    "An early model weight affects later calculations, which affect loss. Backpropagation works backward through these links, multiplying rates along each path and adding contributions when paths meet.",
    "At a side of 3 m growing at 2 m/day, how fast does area grow?",
    ["12 m²/day", "6 m²/day", "9 m²/day"],
    "Area changes at 2 × 3 = 6 per meter. Multiply by 2 meters per day.",
  ],
];
// Small illustrative model calculations, in topic order.
export const modelExamples = [
  (x) => [x + " messages", "3 tokens × " + x, 3 * x + " tokens"],
  (x) => [
    x + " token slots",
    "Reserve 2 → " + (x - 2) + " left",
    (x - 2) / 3 + " examples of 3",
  ],
  (x) => [
    "Input = " + (x - 25),
    "ReLU keeps at least 0",
    "Output = " + Math.max(0, x - 25),
  ],
  (x) => [
    "Two scores: 0 and " + x,
    "Weights: 1 and " + Math.exp(x).toFixed(2),
    "Second share ≈ " + (100 / (1 + Math.exp(-x))).toFixed(1) + "%",
  ],
  (x) => [
    "Token probability 1/" + x,
    "−log₂(1/" + x + ")",
    Math.log2(x) + " bits",
  ],
  (x) => [
    x + " weighted values",
    topics[5][7](x)[1],
    (x * (x + 1)) / 2 + " combined",
  ],
  (x) => [
    "Features: 2, 4, " + x,
    "Subtract mean " + (6 + x) / 3,
    [2, 4, x].map((v) => v - (6 + x) / 3).join(", ") + " before scaling",
  ],
  (x) => [
    "Six equal shares",
    x + " assigned to “tea”",
    "P(tea) ≈ " + ((100 * x) / 6).toFixed(1) + "%",
  ],
  (x) => [
    "Context: spread butter on",
    x + " of 5 shares for “toast”",
    "P(toast | context) = " + 20 * x + "%",
  ],
  (x) => ["Weight w = " + x, "Toy loss w² = " + x * x, "Rate 2w = " + 2 * x],
  (x) => [
    "Weights a = 2, b = " + x,
    "Toy loss a × b = " + 2 * x,
    "Rate for a = b = " + x,
  ],
  (x) => [
    "Weight w = " + x,
    "Signal s = 2w = " + 2 * x,
    "Rate of s² = " + 4 * x + " × 2 = " + 8 * x,
  ],
];

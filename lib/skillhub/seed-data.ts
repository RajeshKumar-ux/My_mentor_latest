import bcrypt from "bcryptjs";
import type {
  Checkpoint,
  Course,
  Level,
  SkillHubDB,
  Stage,
  TestCase,
  User,
  Video,
} from "@/lib/skillhub/types";

let tcCounter = 0;
function tc(
  input: string,
  expectedOutput: string,
  hidden: boolean,
  opts: { description?: string; matchType?: TestCase["matchType"] } = {}
): TestCase {
  tcCounter += 1;
  return {
    id: `tc-${tcCounter}`,
    input,
    expectedOutput,
    hidden,
    matchType: opts.matchType ?? "exact",
    description: opts.description,
  };
}

type CheckpointSeed = Omit<
  Checkpoint,
  "id" | "videoId" | "levelId" | "programmingLanguage"
> & { programmingLanguage?: string };

function buildLevel(params: {
  courseId: string;
  stageId: string;
  number: number;
  title: string;
  description: string;
  objectives: string[];
  xpReward: number;
  estimatedDuration: string;
  videoUrl: string;
  checkpoints: [CheckpointSeed, CheckpointSeed, CheckpointSeed, CheckpointSeed];
  theoryExplanation: string;
  codeExamples: { title: string; code: string; language: string }[];
  bestPractices: string[];
  commonMistakes: string[];
  referenceLinks: { label: string; url: string }[];
}): { level: Level; video: Video; checkpoints: Checkpoint[] } {
  const levelId = `level-${params.courseId}-${params.stageId}-${params.number}`;
  const videoId = `video-${levelId}`;

  const checkpoints: Checkpoint[] = params.checkpoints.map((cp, i) => ({
    ...cp,
    id: `cp-${levelId}-${i + 1}`,
    videoId,
    levelId,
    programmingLanguage: cp.programmingLanguage ?? "python",
  }));

  const video: Video = {
    id: videoId,
    levelId,
    url: params.videoUrl,
    thumbnail: "",
    durationSeconds: 1200,
    transcript:
      "Full transcript available for accessibility — covers every concept demonstrated in this lesson's walkthrough.",
    notes: `Downloadable notes for ${params.title}.`,
    resources: [{ label: "Cheat Sheet (PDF)", url: "#" }],
    checkpointIds: checkpoints.map((c) => c.id),
  };

  const level: Level = {
    id: levelId,
    courseId: params.courseId,
    stageId: params.stageId,
    number: params.number,
    title: params.title,
    description: params.description,
    objectives: params.objectives,
    xpReward: params.xpReward,
    passPercentage: 70,
    estimatedDuration: params.estimatedDuration,
    videoId,
    theory: {
      objectives: params.objectives,
      explanation: params.theoryExplanation,
      codeExamples: params.codeExamples,
      bestPractices: params.bestPractices,
      commonMistakes: params.commonMistakes,
      notesUrl: "#",
      referenceLinks: params.referenceLinks,
    },
  };

  return { level, video, checkpoints };
}

// "simulated:" drives the timer-based placeholder player — see video-panel.tsx
// for why (this environment blocks every external video CDN). Swap for a
// real hosted MP4/HLS URL via the Admin Video Builder and it plays natively.
const SAMPLE_VIDEO = "simulated:lecture";

export function buildSeedData(): SkillHubDB {
  tcCounter = 0;
  const now = new Date().toISOString();

  const users: User[] = [
    {
      id: "user-student-demo",
      name: "Karthik Selvam",
      email: "student@digipin.academy",
      passwordHash: bcrypt.hashSync("student123", 10),
      role: "student",
      xp: 450,
      streak: 4,
      lastActiveDate: now,
      createdAt: now,
    },
    {
      id: "user-admin-demo",
      name: "Priya Admin",
      email: "admin@digipin.academy",
      passwordHash: bcrypt.hashSync("admin123", 10),
      role: "admin",
      xp: 0,
      streak: 0,
      lastActiveDate: now,
      createdAt: now,
    },
  ];

  const courseId = "course-python";
  const course: Course = {
    id: courseId,
    name: "Python Programming Mastery",
    description:
      "Go from your first variable to building real business software — billing systems, employee tools, and OOP-driven applications — through video lessons with checkpoint coding challenges.",
    thumbnailEmoji: "🐍",
    language: "Python",
    difficulty: "Beginner",
    estimatedDuration: "18 hours",
    status: "published",
    certificateTemplate: "classic-blue",
    stageIds: [
      `stage-${courseId}-beginner`,
      `stage-${courseId}-intermediate`,
      `stage-${courseId}-expert`,
    ],
    createdAt: now,
  };

  const stages: Stage[] = [
    { id: `stage-${courseId}-beginner`, courseId, name: "Beginner", order: 1, levelIds: [] },
    { id: `stage-${courseId}-intermediate`, courseId, name: "Intermediate", order: 2, levelIds: [] },
    { id: `stage-${courseId}-expert`, courseId, name: "Expert", order: 3, levelIds: [] },
  ];

  const levels: Level[] = [];
  const videos: Video[] = [];
  const checkpoints: Checkpoint[] = [];

  function addLevel(built: { level: Level; video: Video; checkpoints: Checkpoint[] }, stage: Stage) {
    levels.push(built.level);
    videos.push(built.video);
    checkpoints.push(...built.checkpoints);
    stage.levelIds.push(built.level.id);
  }

  // ---------------- BEGINNER STAGE ----------------
  const beginner = stages[0];

  addLevel(
    buildLevel({
      courseId,
      stageId: beginner.id,
      number: 1,
      title: "Your First Variables",
      description: "Learn how Python stores and prints data using variables.",
      objectives: [
        "Understand what a variable is",
        "Create and print variables",
        "Work with strings and formatted output",
      ],
      xpReward: 100,
      estimatedDuration: "20 min",
      videoUrl: SAMPLE_VIDEO,
      theoryExplanation:
        "A variable is a named container that stores a value in memory. Python variables don't need a declared type — the type is inferred from the value you assign. Once created, you can print, reuse, or update a variable throughout your program.",
      codeExamples: [
        { title: "Creating a variable", code: 'studentName = "Karthik"\nprint(studentName)', language: "python" },
        { title: "Formatted printing", code: 'age = 20\nprint(f"Age: {age}")', language: "python" },
      ],
      bestPractices: [
        "Use descriptive, lowerCamelCase or snake_case variable names",
        "Print with f-strings for readable, formatted output",
      ],
      commonMistakes: [
        "Forgetting quotes around string values",
        "Using reserved keywords (e.g. `print`, `class`) as variable names",
      ],
      referenceLinks: [{ label: "Python Variables — Official Docs", url: "#" }],
      checkpoints: [
        {
          order: 1,
          timestampSeconds: 300,
          type: "concept",
          title: "Store Your Name",
          businessScenario: "",
          problemStatement:
            "Create a variable called `studentName`. Store your name in it. Print the value of `studentName`.",
          learningObjective: "Practice declaring and printing a variable.",
          expectedSkills: ["Variables", "print()"],
          difficulty: "Beginner",
          starterCode: "# Create a variable called studentName\n# Store your name in it\n# Print the value\n",
          constraints: ["Output must be a single non-empty line"],
          hints: ['Use studentName = "Your Name" then print(studentName)'],
          solution: 'studentName = "Karthik"\nprint(studentName)',
          explanation: "Assigning a string literal to a variable and printing it displays the stored value.",
          marks: 10,
          xp: 20,
          retryLimit: 5,
          testCases: [
            tc("", "^.+$", false, { matchType: "regex", description: "Prints a non-empty name" }),
            tc("", "^.+$", true, { matchType: "regex", description: "Output is not empty" }),
          ],
        },
        {
          order: 2,
          timestampSeconds: 600,
          type: "business",
          title: "Employee Information Program",
          businessScenario:
            "You're building an internal HR tool. Given an employee's name, department, and salary, the system must display a clean formatted summary.",
          problemStatement:
            "Read three lines from input: Employee Name, Department, and Salary. Print:\nEmployee Name: <name>\nDepartment: <department>\nSalary: ₹<salary>",
          learningObjective: "Read multiple inputs and produce formatted multi-line output.",
          expectedSkills: ["input()", "String formatting"],
          difficulty: "Beginner",
          starterCode:
            "name = input()\ndepartment = input()\nsalary = input()\n\n# TODO: print the formatted employee summary\n",
          constraints: ["Output must match the exact format shown"],
          hints: ["Use f-strings: f\"Employee Name: {name}\""],
          solution:
            'name = input()\ndepartment = input()\nsalary = input()\nprint(f"Employee Name: {name}")\nprint(f"Department: {department}")\nprint(f"Salary: ₹{salary}")',
          explanation: "Each input() call reads one line; f-strings assemble the formatted report.",
          marks: 15,
          xp: 25,
          retryLimit: 5,
          testCases: [
            tc(
              "Arun Kumar\nEngineering\n55000",
              "Employee Name: Arun Kumar\nDepartment: Engineering\nSalary: ₹55000",
              false
            ),
            tc(
              "Divya Shree\nMarketing\n42000",
              "Employee Name: Divya Shree\nDepartment: Marketing\nSalary: ₹42000",
              true
            ),
          ],
        },
        {
          order: 3,
          timestampSeconds: 900,
          type: "feature",
          title: "GST Calculator",
          businessScenario:
            "An e-commerce checkout page needs to calculate the final payable amount after applying a discount and then GST.",
          problemStatement:
            "Read Price, GST percentage, and Discount percentage (one per line). Apply the discount to the price first, then apply GST on the discounted amount. Print:\nFinal Amount: ₹<amount to 2 decimal places>",
          learningObjective: "Perform sequential calculations and format numeric output.",
          expectedSkills: ["Arithmetic operators", "Number formatting"],
          difficulty: "Beginner",
          starterCode:
            "price = float(input())\ngst = float(input())\ndiscount = float(input())\n\n# TODO: apply discount, then GST, then print the final amount\n",
          constraints: ["Round the final amount to exactly 2 decimal places"],
          hints: ["discounted = price - price * discount / 100", "final = discounted + discounted * gst / 100"],
          solution:
            'price = float(input())\ngst = float(input())\ndiscount = float(input())\ndiscounted = price - price * discount / 100\nfinal = discounted + discounted * gst / 100\nprint(f"Final Amount: ₹{final:.2f}")',
          explanation: "Discount is applied first to get the taxable amount, then GST is added on top.",
          marks: 20,
          xp: 30,
          retryLimit: 5,
          testCases: [
            tc("1000\n18\n10", "Final Amount: ₹1062.00", false),
            tc("2000\n12\n5", "Final Amount: ₹2128.00", true),
          ],
        },
        {
          order: 4,
          timestampSeconds: 1200,
          type: "project",
          title: "Student Management Program",
          businessScenario:
            "Your college wants a simple program that stores and displays a student's academic record.",
          problemStatement:
            "Read four lines: Name, Age, Department, CGPA. Print:\nStudent Name: <name>\nAge: <age>\nDepartment: <department>\nCGPA: <cgpa>",
          learningObjective: "Combine multiple variables into a complete formatted report — this level's mini project.",
          expectedSkills: ["Variables", "input()", "Formatted output"],
          difficulty: "Beginner",
          starterCode:
            "name = input()\nage = input()\ndepartment = input()\ncgpa = input()\n\n# TODO: print the formatted student record\n",
          constraints: ["Output must match the exact format shown", "Evaluated against hidden test cases"],
          hints: ["Print one f-string per line, in the order given"],
          solution:
            'name = input()\nage = input()\ndepartment = input()\ncgpa = input()\nprint(f"Student Name: {name}")\nprint(f"Age: {age}")\nprint(f"Department: {department}")\nprint(f"CGPA: {cgpa}")',
          explanation: "This mirrors real onboarding-form software: capture structured fields, then render them.",
          marks: 25,
          xp: 35,
          retryLimit: 5,
          testCases: [
            tc(
              "Karthik S\n20\nComputer Science\n8.7",
              "Student Name: Karthik S\nAge: 20\nDepartment: Computer Science\nCGPA: 8.7",
              false
            ),
            tc(
              "Meena R\n21\nInformation Technology\n9.2",
              "Student Name: Meena R\nAge: 21\nDepartment: Information Technology\nCGPA: 9.2",
              true
            ),
            tc(
              "Ashwin P\n19\nMechanical\n7.5",
              "Student Name: Ashwin P\nAge: 19\nDepartment: Mechanical\nCGPA: 7.5",
              true
            ),
          ],
        },
      ],
    }),
    beginner
  );

  addLevel(
    buildLevel({
      courseId,
      stageId: beginner.id,
      number: 2,
      title: "Conditionals & Loops",
      description: "Make decisions and repeat work using if/else and loops.",
      objectives: ["Use if/else for decisions", "Use loops to repeat calculations", "Build small automation tools"],
      xpReward: 100,
      estimatedDuration: "22 min",
      videoUrl: SAMPLE_VIDEO,
      theoryExplanation:
        "Conditionals let a program branch based on data (if/elif/else). Loops (for/while) let a program repeat work without duplicating code — essential for processing ranges, lists, and repeated calculations.",
      codeExamples: [
        { title: "if/else", code: 'if marks >= 40:\n    print("Pass")\nelse:\n    print("Fail")', language: "python" },
        { title: "for loop", code: "for i in range(1, 11):\n    print(i)", language: "python" },
      ],
      bestPractices: ["Keep conditions simple and readable", "Prefer range() over manual counters"],
      commonMistakes: ["Off-by-one errors in range()", "Forgetting the colon after if/for statements"],
      referenceLinks: [{ label: "Python Control Flow — Official Docs", url: "#" }],
      checkpoints: [
        {
          order: 1,
          timestampSeconds: 300,
          type: "concept",
          title: "Pass or Fail",
          businessScenario: "",
          problemStatement: "Read an integer `marks` (0-100). Print `Pass` if marks >= 40, otherwise print `Fail`.",
          learningObjective: "Practice a basic if/else decision.",
          expectedSkills: ["if/else"],
          difficulty: "Beginner",
          starterCode: "marks = int(input())\n\n# TODO: print Pass or Fail\n",
          constraints: ["marks is between 0 and 100"],
          hints: ["marks >= 40 means Pass"],
          solution: 'marks = int(input())\nprint("Pass" if marks >= 40 else "Fail")',
          explanation: "A single boolean comparison decides which branch runs.",
          marks: 10,
          xp: 20,
          retryLimit: 5,
          testCases: [tc("75", "Pass", false), tc("30", "Fail", true), tc("40", "Pass", true)],
        },
        {
          order: 2,
          timestampSeconds: 600,
          type: "business",
          title: "Attendance Tracker",
          businessScenario: "Your college's attendance portal must flag students who fall below the eligibility threshold.",
          problemStatement:
            "Read classes held and classes attended (two lines). Print:\nAttendance: <percentage to 2 decimals>%\nEligible (if >= 75%) or Not Eligible (otherwise)",
          learningObjective: "Combine arithmetic with a conditional decision.",
          expectedSkills: ["Arithmetic", "if/else", "Formatting"],
          difficulty: "Beginner",
          starterCode: "held = int(input())\nattended = int(input())\n\n# TODO: compute percentage and print eligibility\n",
          constraints: ["Round percentage to 2 decimal places"],
          hints: ["percentage = attended / held * 100"],
          solution:
            'held = int(input())\nattended = int(input())\npercentage = attended / held * 100\nprint(f"Attendance: {percentage:.2f}%")\nprint("Eligible" if percentage >= 75 else "Not Eligible")',
          explanation: "Percentage is computed once, then reused both for display and the eligibility check.",
          marks: 15,
          xp: 25,
          retryLimit: 5,
          testCases: [
            tc("20\n15", "Attendance: 75.00%\nEligible", false),
            tc("30\n18", "Attendance: 60.00%\nNot Eligible", true),
          ],
        },
        {
          order: 3,
          timestampSeconds: 900,
          type: "feature",
          title: "Sum of Multiples",
          businessScenario: "A finance report needs the total of all applicable transaction-fee tiers below a cutoff.",
          problemStatement: "Read an integer n. Print the sum of all multiples of 3 or 5 below n as:\nSum: <total>",
          learningObjective: "Use a loop with conditionals to accumulate a total.",
          expectedSkills: ["for loop", "Accumulator pattern"],
          difficulty: "Beginner",
          starterCode: "n = int(input())\ntotal = 0\n\n# TODO: loop from 1 to n-1, add multiples of 3 or 5 to total\n\nprint(f\"Sum: {total}\")",
          constraints: ["n can be up to 10,000"],
          hints: ["Use i % 3 == 0 or i % 5 == 0"],
          solution:
            'n = int(input())\ntotal = 0\nfor i in range(1, n):\n    if i % 3 == 0 or i % 5 == 0:\n        total += i\nprint(f"Sum: {total}")',
          explanation: "The loop accumulates every qualifying multiple below n.",
          marks: 20,
          xp: 30,
          retryLimit: 5,
          testCases: [tc("10", "Sum: 23", false), tc("20", "Sum: 78", true)],
        },
        {
          order: 4,
          timestampSeconds: 1200,
          type: "project",
          title: "Multiplication Table Generator",
          businessScenario: "A tutoring app needs to auto-generate practice tables for any number a student picks.",
          problemStatement: "Read an integer n. Print its multiplication table from 1 to 10 as:\nn x i = result (one per line)",
          learningObjective: "Combine loops with formatted output to build a small tool — this level's mini project.",
          expectedSkills: ["for loop", "String formatting"],
          difficulty: "Beginner",
          starterCode: "n = int(input())\n\n# TODO: print n x i = result for i in 1..10\n",
          constraints: ["Print exactly 10 lines"],
          hints: ["Loop i from 1 to 10 inclusive with range(1, 11)"],
          solution: 'n = int(input())\nfor i in range(1, 11):\n    print(f"{n} x {i} = {n * i}")',
          explanation: "Each iteration prints one row of the table using the loop variable.",
          marks: 25,
          xp: 35,
          retryLimit: 5,
          testCases: [
            tc(
              "5",
              "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50",
              false
            ),
            tc(
              "7",
              "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
              true
            ),
          ],
        },
      ],
    }),
    beginner
  );

  // ---------------- INTERMEDIATE STAGE ----------------
  const intermediate = stages[1];

  addLevel(
    buildLevel({
      courseId,
      stageId: intermediate.id,
      number: 1,
      title: "Functions",
      description: "Package reusable logic into functions.",
      objectives: ["Define functions with parameters", "Return values", "Reuse logic across a program"],
      xpReward: 150,
      estimatedDuration: "25 min",
      videoUrl: SAMPLE_VIDEO,
      theoryExplanation:
        "Functions let you name and reuse a block of logic. Parameters make functions flexible, and `return` sends a computed value back to the caller instead of just printing it.",
      codeExamples: [
        { title: "Defining a function", code: "def add(a, b):\n    return a + b\n\nprint(add(2, 3))", language: "python" },
      ],
      bestPractices: ["One function should do one job", "Prefer return over printing inside the function"],
      commonMistakes: ["Forgetting `return`", "Mutating global state instead of using parameters"],
      referenceLinks: [{ label: "Python Functions — Official Docs", url: "#" }],
      checkpoints: [
        {
          order: 1,
          timestampSeconds: 300,
          type: "concept",
          title: "Add Two Numbers",
          businessScenario: "",
          problemStatement: "Define a function `add(a, b)` that returns a + b. Read two integers and print the result of calling add().",
          learningObjective: "Practice defining and calling a function with a return value.",
          expectedSkills: ["def", "return"],
          difficulty: "Intermediate",
          starterCode: "def add(a, b):\n    # TODO: return the sum\n    pass\n\na = int(input())\nb = int(input())\nprint(add(a, b))",
          constraints: [],
          hints: ["return a + b"],
          solution: "def add(a, b):\n    return a + b\n\na = int(input())\nb = int(input())\nprint(add(a, b))",
          explanation: "The function encapsulates the addition logic and returns it to be printed.",
          marks: 10,
          xp: 25,
          retryLimit: 5,
          testCases: [tc("4\n5", "9", false), tc("10\n15", "25", true)],
        },
        {
          order: 2,
          timestampSeconds: 600,
          type: "business",
          title: "Salary Calculator Function",
          businessScenario: "Payroll software computes net salary from basic pay, HRA, and deductions using a reusable function.",
          problemStatement: "Define `net_salary(basic, hra, deductions)` returning basic + hra - deductions. Read the three values and print:\nNet Salary: ₹<amount>",
          learningObjective: "Model a real payroll calculation as a function.",
          expectedSkills: ["def", "Arithmetic"],
          difficulty: "Intermediate",
          starterCode: "def net_salary(basic, hra, deductions):\n    # TODO\n    pass\n\nbasic = int(input())\nhra = int(input())\ndeductions = int(input())\nprint(f\"Net Salary: ₹{net_salary(basic, hra, deductions)}\")",
          constraints: [],
          hints: ["return basic + hra - deductions"],
          solution:
            'def net_salary(basic, hra, deductions):\n    return basic + hra - deductions\n\nbasic = int(input())\nhra = int(input())\ndeductions = int(input())\nprint(f"Net Salary: ₹{net_salary(basic, hra, deductions)}")',
          explanation: "The function isolates payroll logic so it can be reused across the payroll system.",
          marks: 15,
          xp: 25,
          retryLimit: 5,
          testCases: [
            tc("30000\n5000\n2000", "Net Salary: ₹33000", false),
            tc("40000\n8000\n3000", "Net Salary: ₹45000", true),
          ],
        },
        {
          order: 3,
          timestampSeconds: 900,
          type: "feature",
          title: "Prime Checker",
          businessScenario: "A security tool needs to validate whether generated key sizes are prime numbers.",
          problemStatement: "Define `is_prime(n)` returning True/False. Read an integer and print `Prime` or `Not Prime`.",
          learningObjective: "Implement an algorithm inside a reusable function.",
          expectedSkills: ["def", "Loops", "Booleans"],
          difficulty: "Intermediate",
          starterCode: "def is_prime(n):\n    # TODO: return True if n is prime, else False\n    pass\n\nn = int(input())\nprint(\"Prime\" if is_prime(n) else \"Not Prime\")",
          constraints: ["n >= 2"],
          hints: ["Check divisibility from 2 up to n - 1, or up to sqrt(n) for efficiency"],
          solution:
            "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nn = int(input())\nprint(\"Prime\" if is_prime(n) else \"Not Prime\")",
          explanation: "Checking divisors only up to the square root is an efficient primality test.",
          marks: 20,
          xp: 30,
          retryLimit: 5,
          testCases: [tc("7", "Prime", false), tc("10", "Not Prime", true), tc("2", "Prime", true)],
        },
        {
          order: 4,
          timestampSeconds: 1200,
          type: "project",
          title: "Simple Interest Calculator",
          businessScenario: "A micro-loan app calculates interest and total repayment for a given principal, rate, and time.",
          problemStatement:
            "Define `simple_interest(p, r, t)` returning p*r*t/100. Read p, r, t. Print:\nInterest: ₹<value to 2 decimals>\nTotal Amount: ₹<value to 2 decimals>",
          learningObjective: "Combine a function with formatted financial output — this level's mini project.",
          expectedSkills: ["def", "Formatting"],
          difficulty: "Intermediate",
          starterCode:
            "def simple_interest(p, r, t):\n    # TODO\n    pass\n\np = float(input())\nr = float(input())\nt = float(input())\n\n# TODO: print Interest and Total Amount\n",
          constraints: ["Round both values to 2 decimal places"],
          hints: ["total = p + interest"],
          solution:
            'def simple_interest(p, r, t):\n    return p * r * t / 100\n\np = float(input())\nr = float(input())\nt = float(input())\ninterest = simple_interest(p, r, t)\nprint(f"Interest: ₹{interest:.2f}")\nprint(f"Total Amount: ₹{p + interest:.2f}")',
          explanation: "The function computes interest; the caller adds it to principal for the total.",
          marks: 25,
          xp: 35,
          retryLimit: 5,
          testCases: [
            tc("1000\n5\n2", "Interest: ₹100.00\nTotal Amount: ₹1100.00", false),
            tc("2000\n10\n3", "Interest: ₹600.00\nTotal Amount: ₹2600.00", true),
          ],
        },
      ],
    }),
    intermediate
  );

  addLevel(
    buildLevel({
      courseId,
      stageId: intermediate.id,
      number: 2,
      title: "Lists & Dictionaries",
      description: "Store and process collections of data.",
      objectives: ["Work with lists", "Look up values in dictionaries", "Aggregate data (sum, max, average)"],
      xpReward: 150,
      estimatedDuration: "24 min",
      videoUrl: SAMPLE_VIDEO,
      theoryExplanation:
        "Lists store ordered collections; dictionaries store key-value pairs for fast lookups. Together they model most real-world structured data — inventories, records, reports.",
      codeExamples: [
        { title: "List sum", code: "nums = [1, 2, 3]\nprint(sum(nums))", language: "python" },
        { title: "Dictionary lookup", code: 'prices = {"Mouse": 500}\nprint(prices["Mouse"])', language: "python" },
      ],
      bestPractices: ["Use `.get()` for dictionary lookups with a default", "Use built-ins like sum(), max() over manual loops"],
      commonMistakes: ["IndexError from out-of-range access", "KeyError from missing dictionary keys"],
      referenceLinks: [{ label: "Python Data Structures — Official Docs", url: "#" }],
      checkpoints: [
        {
          order: 1,
          timestampSeconds: 300,
          type: "concept",
          title: "Sum a List",
          businessScenario: "",
          problemStatement: "Read 5 space-separated integers on one line. Print their sum.",
          learningObjective: "Practice building and summing a list.",
          expectedSkills: ["Lists", "split()"],
          difficulty: "Intermediate",
          starterCode: "nums = list(map(int, input().split()))\n\n# TODO: print the sum\n",
          constraints: ["Exactly 5 integers"],
          hints: ["Use sum(nums)"],
          solution: "nums = list(map(int, input().split()))\nprint(sum(nums))",
          explanation: "split() breaks the line into tokens, map(int, ...) converts them, sum() totals them.",
          marks: 10,
          xp: 25,
          retryLimit: 5,
          testCases: [tc("1 2 3 4 5", "15", false), tc("10 20 30 40 50", "150", true)],
        },
        {
          order: 2,
          timestampSeconds: 600,
          type: "business",
          title: "Inventory Lookup",
          businessScenario: "A retail POS system needs to look up a product's price from the store's inventory.",
          problemStatement:
            'A dictionary is predefined: {"Laptop": 55000, "Mouse": 500, "Keyboard": 1200}. Read a product name and print its price, or `Not Found` if it does not exist.',
          learningObjective: "Perform a safe dictionary lookup with a fallback.",
          expectedSkills: ["Dictionaries", ".get()"],
          difficulty: "Intermediate",
          starterCode:
            'inventory = {"Laptop": 55000, "Mouse": 500, "Keyboard": 1200}\nproduct = input()\n\n# TODO: print the price or "Not Found"\n',
          constraints: [],
          hints: ["Use inventory.get(product, 'Not Found')"],
          solution:
            'inventory = {"Laptop": 55000, "Mouse": 500, "Keyboard": 1200}\nproduct = input()\nprint(inventory.get(product, "Not Found"))',
          explanation: ".get() avoids a KeyError and lets us provide a fallback value in one line.",
          marks: 15,
          xp: 25,
          retryLimit: 5,
          testCases: [
            tc("Mouse", "500", false),
            tc("Keyboard", "1200", true),
            tc("Monitor", "Not Found", true),
          ],
        },
        {
          order: 3,
          timestampSeconds: 900,
          type: "feature",
          title: "Find the Maximum",
          businessScenario: "A sensor logging tool needs the peak reading from a batch of values.",
          problemStatement: "Read an integer n, then n integers on the next line. Print the maximum value.",
          learningObjective: "Combine input parsing with an aggregate function.",
          expectedSkills: ["Lists", "max()"],
          difficulty: "Intermediate",
          starterCode: "n = int(input())\nvalues = list(map(int, input().split()))\n\n# TODO: print the maximum value\n",
          constraints: ["1 <= n <= 1000"],
          hints: ["Use max(values)"],
          solution: "n = int(input())\nvalues = list(map(int, input().split()))\nprint(max(values))",
          explanation: "max() scans the list once and returns the largest element.",
          marks: 20,
          xp: 30,
          retryLimit: 5,
          testCases: [tc("4\n3 7 2 9", "9", false), tc("3\n100 20 5", "100", true)],
        },
        {
          order: 4,
          timestampSeconds: 1200,
          type: "project",
          title: "Student Marks Report",
          businessScenario: "A results portal needs to list every student's marks and compute the class average.",
          problemStatement:
            "Read an integer n, then n lines each with `name marks`. Print each as `name: marks`, then print:\nAverage: <value to 2 decimals>",
          learningObjective: "Combine loops, lists, and formatted aggregate output — this level's mini project.",
          expectedSkills: ["Loops", "Lists", "Formatting"],
          difficulty: "Intermediate",
          starterCode:
            "n = int(input())\ntotal = 0\n\nfor _ in range(n):\n    parts = input().split()\n    name = parts[0]\n    marks = int(parts[1])\n    # TODO: print 'name: marks' and accumulate total\n\n# TODO: print the average\n",
          constraints: ["Round the average to 2 decimal places"],
          hints: ["Accumulate total inside the loop, then divide by n after"],
          solution:
            "n = int(input())\ntotal = 0\nfor _ in range(n):\n    parts = input().split()\n    name = parts[0]\n    marks = int(parts[1])\n    print(f\"{name}: {marks}\")\n    total += marks\nprint(f\"Average: {total / n:.2f}\")",
          explanation: "Each record is printed as it's read, while a running total powers the final average.",
          marks: 25,
          xp: 35,
          retryLimit: 5,
          testCases: [
            tc("3\nArun 80\nDivya 90\nKiran 70", "Arun: 80\nDivya: 90\nKiran: 70\nAverage: 80.00", false),
            tc("2\nMeena 60\nAshwin 100", "Meena: 60\nAshwin: 100\nAverage: 80.00", true),
          ],
        },
      ],
    }),
    intermediate
  );

  // ---------------- EXPERT STAGE ----------------
  const expert = stages[2];

  addLevel(
    buildLevel({
      courseId,
      stageId: expert.id,
      number: 1,
      title: "Object-Oriented Programming",
      description: "Model real-world entities using classes.",
      objectives: ["Define classes and constructors", "Add methods", "Create and use instances"],
      xpReward: 200,
      estimatedDuration: "28 min",
      videoUrl: SAMPLE_VIDEO,
      theoryExplanation:
        "Classes bundle data (attributes) and behavior (methods) into a single reusable blueprint. `__init__` initializes an instance's attributes when it's created; `self` refers to the specific instance a method is called on.",
      codeExamples: [
        {
          title: "A basic class",
          code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student("Karthik")\nprint(s.name)',
          language: "python",
        },
      ],
      bestPractices: ["Keep constructors focused on setting attributes", "Give methods a single clear responsibility"],
      commonMistakes: ["Forgetting `self` as the first method parameter", "Confusing class attributes with instance attributes"],
      referenceLinks: [{ label: "Python Classes — Official Docs", url: "#" }],
      checkpoints: [
        {
          order: 1,
          timestampSeconds: 300,
          type: "concept",
          title: "Student Class",
          businessScenario: "",
          problemStatement: "Define a `Student` class with a constructor storing `name`. Read a name, create an instance, and print:\nStudent: <name>",
          learningObjective: "Practice defining a class and constructing an instance.",
          expectedSkills: ["class", "__init__", "self"],
          difficulty: "Advanced",
          starterCode: "class Student:\n    def __init__(self, name):\n        # TODO: store name\n        pass\n\nname = input()\ns = Student(name)\nprint(f\"Student: {s.name}\")",
          constraints: [],
          hints: ["self.name = name"],
          solution: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\nname = input()\ns = Student(name)\nprint(f"Student: {s.name}")',
          explanation: "The constructor stores the passed-in name as an instance attribute via `self.name`.",
          marks: 10,
          xp: 30,
          retryLimit: 5,
          testCases: [tc("Karthik", "Student: Karthik", false), tc("Divya", "Student: Divya", true)],
        },
        {
          order: 2,
          timestampSeconds: 600,
          type: "business",
          title: "Bank Account Class",
          businessScenario: "A digital banking app models each customer's account as an object with deposit behavior.",
          problemStatement:
            "Define a `BankAccount` class with a constructor taking `balance`, and a `deposit(amount)` method that adds to the balance. Read an initial balance and a deposit amount, then print the new balance.",
          learningObjective: "Add behavior to a class via a method that mutates instance state.",
          expectedSkills: ["class", "Methods", "State"],
          difficulty: "Advanced",
          starterCode:
            "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(self, amount):\n        # TODO: add amount to balance\n        pass\n\nbalance = int(input())\namount = int(input())\naccount = BankAccount(balance)\naccount.deposit(amount)\nprint(account.balance)",
          constraints: [],
          hints: ["self.balance += amount"],
          solution:
            "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\nbalance = int(input())\namount = int(input())\naccount = BankAccount(balance)\naccount.deposit(amount)\nprint(account.balance)",
          explanation: "The method mutates `self.balance`, demonstrating encapsulated state changes.",
          marks: 15,
          xp: 30,
          retryLimit: 5,
          testCases: [tc("1000\n500", "1500", false), tc("2000\n1000", "3000", true)],
        },
        {
          order: 3,
          timestampSeconds: 900,
          type: "feature",
          title: "Rectangle Class",
          businessScenario: "A CAD tool computes area and perimeter for rectangular shapes drawn by the user.",
          problemStatement:
            "Define a `Rectangle` class with `length` and `width`, and methods `area()` and `perimeter()`. Read length and width, then print:\nArea: <value>\nPerimeter: <value>",
          learningObjective: "Add multiple computed methods to a class.",
          expectedSkills: ["class", "Methods"],
          difficulty: "Advanced",
          starterCode:
            "class Rectangle:\n    def __init__(self, length, width):\n        self.length = length\n        self.width = width\n\n    def area(self):\n        # TODO\n        pass\n\n    def perimeter(self):\n        # TODO\n        pass\n\nlength = int(input())\nwidth = int(input())\nr = Rectangle(length, width)\nprint(f\"Area: {r.area()}\")\nprint(f\"Perimeter: {r.perimeter()}\")",
          constraints: [],
          hints: ["area = length * width", "perimeter = 2 * (length + width)"],
          solution:
            "class Rectangle:\n    def __init__(self, length, width):\n        self.length = length\n        self.width = width\n\n    def area(self):\n        return self.length * self.width\n\n    def perimeter(self):\n        return 2 * (self.length + self.width)\n\nlength = int(input())\nwidth = int(input())\nr = Rectangle(length, width)\nprint(f\"Area: {r.area()}\")\nprint(f\"Perimeter: {r.perimeter()}\")",
          explanation: "Each method independently computes a derived value from the stored attributes.",
          marks: 20,
          xp: 35,
          retryLimit: 5,
          testCases: [
            tc("5\n3", "Area: 15\nPerimeter: 16", false),
            tc("10\n4", "Area: 40\nPerimeter: 28", true),
          ],
        },
        {
          order: 4,
          timestampSeconds: 1200,
          type: "project",
          title: "Employee Payslip System",
          businessScenario: "An HR payroll system generates a formatted payslip for each employee record.",
          problemStatement:
            "Define an `Employee` class with `name`, `basic`, `hra`, `da`, and a `net_pay()` method returning basic + hra + da. Read the four values, then print:\nName: <name>\nBasic: ₹<basic>\nHRA: ₹<hra>\nDA: ₹<da>\nNet Pay: ₹<net_pay>",
          learningObjective: "Combine constructors and methods into a complete OOP mini project.",
          expectedSkills: ["class", "Methods", "Formatting"],
          difficulty: "Advanced",
          starterCode:
            "class Employee:\n    def __init__(self, name, basic, hra, da):\n        self.name = name\n        self.basic = basic\n        self.hra = hra\n        self.da = da\n\n    def net_pay(self):\n        # TODO\n        pass\n\nname = input()\nbasic = int(input())\nhra = int(input())\nda = int(input())\n\n# TODO: create Employee and print the payslip\n",
          constraints: [],
          hints: ["net_pay = self.basic + self.hra + self.da"],
          solution:
            'class Employee:\n    def __init__(self, name, basic, hra, da):\n        self.name = name\n        self.basic = basic\n        self.hra = hra\n        self.da = da\n\n    def net_pay(self):\n        return self.basic + self.hra + self.da\n\nname = input()\nbasic = int(input())\nhra = int(input())\nda = int(input())\ne = Employee(name, basic, hra, da)\nprint(f"Name: {e.name}")\nprint(f"Basic: ₹{e.basic}")\nprint(f"HRA: ₹{e.hra}")\nprint(f"DA: ₹{e.da}")\nprint(f"Net Pay: ₹{e.net_pay()}")',
          explanation: "The Employee object bundles all payslip fields with the calculation that derives net pay.",
          marks: 25,
          xp: 40,
          retryLimit: 5,
          testCases: [
            tc(
              "Arun Kumar\n30000\n5000\n2000",
              "Name: Arun Kumar\nBasic: ₹30000\nHRA: ₹5000\nDA: ₹2000\nNet Pay: ₹37000",
              false
            ),
            tc(
              "Divya Shree\n40000\n8000\n3000",
              "Name: Divya Shree\nBasic: ₹40000\nHRA: ₹8000\nDA: ₹3000\nNet Pay: ₹51000",
              true
            ),
          ],
        },
      ],
    }),
    expert
  );

  addLevel(
    buildLevel({
      courseId,
      stageId: expert.id,
      number: 2,
      title: "Capstone: Billing System",
      description: "Build a complete real-world billing engine — this course's capstone project.",
      objectives: ["Combine everything learned", "Build a multi-step business calculation", "Produce a formatted invoice"],
      xpReward: 250,
      estimatedDuration: "30 min",
      videoUrl: SAMPLE_VIDEO,
      theoryExplanation:
        "A billing system chains several calculations together: subtotal, discount, tax, and final total. Structuring this as a sequence of clear steps — rather than one giant formula — keeps the logic readable and testable, exactly like production billing code.",
      codeExamples: [
        {
          title: "Chained calculation",
          code: "subtotal = price * qty\nafter_discount = subtotal - subtotal * discount / 100\nfinal = after_discount + after_discount * gst / 100",
          language: "python",
        },
      ],
      bestPractices: ["Name each intermediate value clearly", "Always round currency to 2 decimal places"],
      commonMistakes: ["Applying GST before the discount instead of after", "Losing precision by rounding too early"],
      referenceLinks: [{ label: "Working with Decimals in Python", url: "#" }],
      checkpoints: [
        {
          order: 1,
          timestampSeconds: 300,
          type: "concept",
          title: "Subtotal Calculator",
          businessScenario: "You are working as a software engineer for an online shopping company.",
          problemStatement: "Read price and quantity. Print:\nSubtotal: ₹<price * quantity>",
          learningObjective: "Compute the first step of a billing pipeline.",
          expectedSkills: ["Arithmetic"],
          difficulty: "Advanced",
          starterCode: "price = float(input())\nqty = int(input())\n\n# TODO: print the subtotal\n",
          constraints: [],
          hints: ["subtotal = price * qty"],
          solution: 'price = float(input())\nqty = int(input())\nprint(f"Subtotal: ₹{price * qty:.2f}")',
          explanation: "Subtotal is simply unit price multiplied by quantity.",
          marks: 10,
          xp: 30,
          retryLimit: 5,
          testCases: [tc("500\n2", "Subtotal: ₹1000.00", false), tc("250\n4", "Subtotal: ₹1000.00", true)],
        },
        {
          order: 2,
          timestampSeconds: 600,
          type: "business",
          title: "Apply Discount",
          businessScenario: "You are working as a software engineer for an online shopping company.",
          problemStatement: "Read a subtotal and a discount percentage. Print:\nDiscounted Amount: ₹<value to 2 decimals>",
          learningObjective: "Compute the second step of the billing pipeline.",
          expectedSkills: ["Arithmetic", "Formatting"],
          difficulty: "Advanced",
          starterCode: "subtotal = float(input())\ndiscount = float(input())\n\n# TODO: print the discounted amount\n",
          constraints: [],
          hints: ["discounted = subtotal - subtotal * discount / 100"],
          solution:
            'subtotal = float(input())\ndiscount = float(input())\ndiscounted = subtotal - subtotal * discount / 100\nprint(f"Discounted Amount: ₹{discounted:.2f}")',
          explanation: "Discount reduces the subtotal proportionally before tax is applied.",
          marks: 15,
          xp: 30,
          retryLimit: 5,
          testCases: [
            tc("1000\n10", "Discounted Amount: ₹900.00", false),
            tc("2000\n25", "Discounted Amount: ₹1500.00", true),
          ],
        },
        {
          order: 3,
          timestampSeconds: 900,
          type: "feature",
          title: "Apply GST",
          businessScenario: "You are working as a software engineer for an online shopping company.",
          problemStatement: "Read a discounted amount and a GST percentage. Print:\nFinal Amount: ₹<value to 2 decimals>",
          learningObjective: "Compute the final step of the billing pipeline.",
          expectedSkills: ["Arithmetic", "Formatting"],
          difficulty: "Advanced",
          starterCode: "amount = float(input())\ngst = float(input())\n\n# TODO: print the final amount after GST\n",
          constraints: [],
          hints: ["final = amount + amount * gst / 100"],
          solution:
            'amount = float(input())\ngst = float(input())\nfinal = amount + amount * gst / 100\nprint(f"Final Amount: ₹{final:.2f}")',
          explanation: "GST is added on top of the already-discounted amount.",
          marks: 20,
          xp: 35,
          retryLimit: 5,
          testCases: [
            tc("900\n18", "Final Amount: ₹1062.00", false),
            tc("1500\n12", "Final Amount: ₹1680.00", true),
          ],
        },
        {
          order: 4,
          timestampSeconds: 1200,
          type: "project",
          title: "Complete Billing System",
          businessScenario:
            "You are working as a software engineer for an online shopping company. Develop a billing system that calculates Subtotal, Discount, GST, and Final Amount.",
          problemStatement:
            "Read Price, Quantity, Discount %, and GST % (one per line). Print a full invoice:\nSubtotal: ₹<value>\nDiscount Amount: ₹<value>\nGST Amount: ₹<value>\nFinal Amount: ₹<value>\n(all values to 2 decimal places)",
          learningObjective: "Chain every prior checkpoint's logic into one production-style billing engine — the course capstone.",
          expectedSkills: ["Arithmetic", "Formatting", "Multi-step logic"],
          difficulty: "Advanced",
          starterCode:
            "price = float(input())\nqty = int(input())\ndiscount = float(input())\ngst = float(input())\n\n# TODO: compute subtotal, discount amount, gst amount, and final amount\n# TODO: print all four formatted lines\n",
          constraints: ["Round every currency value to 2 decimal places", "GST is applied after the discount"],
          hints: [
            "subtotal = price * qty",
            "discount_amount = subtotal * discount / 100",
            "gst_amount = (subtotal - discount_amount) * gst / 100",
            "final = subtotal - discount_amount + gst_amount",
          ],
          solution:
            'price = float(input())\nqty = int(input())\ndiscount = float(input())\ngst = float(input())\nsubtotal = price * qty\ndiscount_amount = subtotal * discount / 100\nafter_discount = subtotal - discount_amount\ngst_amount = after_discount * gst / 100\nfinal = after_discount + gst_amount\nprint(f"Subtotal: ₹{subtotal:.2f}")\nprint(f"Discount Amount: ₹{discount_amount:.2f}")\nprint(f"GST Amount: ₹{gst_amount:.2f}")\nprint(f"Final Amount: ₹{final:.2f}")',
          explanation: "This mirrors a real checkout engine: each intermediate value is computed once, then reported in the invoice.",
          marks: 30,
          xp: 50,
          retryLimit: 5,
          testCases: [
            tc(
              "500\n2\n10\n18",
              "Subtotal: ₹1000.00\nDiscount Amount: ₹100.00\nGST Amount: ₹162.00\nFinal Amount: ₹1062.00",
              false
            ),
            tc(
              "1000\n1\n5\n12",
              "Subtotal: ₹1000.00\nDiscount Amount: ₹50.00\nGST Amount: ₹114.00\nFinal Amount: ₹1064.00",
              true
            ),
          ],
        },
      ],
    }),
    expert
  );

  const enrollments = [
    {
      id: "enroll-1",
      userId: "user-student-demo",
      courseId,
      enrolledAt: now,
    },
  ];

  // Seed progress: Beginner Level 1 fully completed, Level 2 in progress (2/4 checkpoints done)
  const level1 = levels[0];
  const level2 = levels[1];
  const progress = [
    {
      userId: "user-student-demo",
      levelId: level1.id,
      courseId,
      stageId: beginner.id,
      videoWatched: true,
      checkpointsCompleted: checkpoints.filter((c) => c.levelId === level1.id).map((c) => c.id),
      completed: true,
      completedAt: now,
      xpEarned: level1.xpReward,
    },
    {
      userId: "user-student-demo",
      levelId: level2.id,
      courseId,
      stageId: beginner.id,
      videoWatched: false,
      checkpointsCompleted: checkpoints
        .filter((c) => c.levelId === level2.id)
        .slice(0, 2)
        .map((c) => c.id),
      completed: false,
      completedAt: null,
      xpEarned: 45,
    },
  ];

  return {
    users,
    courses: [course],
    stages,
    levels,
    videos,
    checkpoints,
    enrollments,
    progress,
    submissions: [],
    certificates: [],
  };
}

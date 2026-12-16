// Generated from week4_checked.json (every round compiled and run with javac/java 21). Do not edit by hand.
window.WWJD_WEEKS = window.WWJD_WEEKS || {};
window.WWJD_WEEKS[4] = [
 {
  "id": "w4-01",
  "idea": "intdiv",
  "file": "Thirds.java",
  "code": "public class Thirds {\n    public static void main(String[] args) {\n        int n = 50;\n        int steps = 0;\n        while (n > 1) {\n            n = n / 3;\n            steps++;\n        }\n        System.out.println(steps + \" \" + n);\n    }\n}\n",
  "why": "n / 3 with two ints drops the remainder on every pass (50, 16, 5, 1), so the loop stops after three passes with n at exactly 1. Python's / would keep the fractions and loop a fourth time.",
  "line": 6,
  "trace": [
   [
    3,
    {
     "n": "50"
    },
    "",
    {}
   ],
   [
    6,
    {
     "n": "16",
     "steps": "0"
    },
    "50 / 3 is 16; the remainder is dropped",
    {}
   ],
   [
    7,
    {
     "n": "16",
     "steps": "1"
    },
    "",
    {}
   ],
   [
    6,
    {
     "n": "5",
     "steps": "1"
    },
    "16 / 3 is 5",
    {}
   ],
   [
    6,
    {
     "n": "1",
     "steps": "2"
    },
    "5 / 3 is 1; steps becomes 3 next",
    {}
   ],
   [
    5,
    {
     "n": "1",
     "steps": "3"
    },
    "1 > 1 is false, so the loop ends",
    {}
   ],
   [
    9,
    {
     "n": "1",
     "steps": "3"
    },
    "screen: 3 1",
    {}
   ]
  ],
  "terminal": "$ javac Thirds.java\n$ java Thirds\n3 1",
  "compiled": true,
  "mode": "typed",
  "expected": "3 1"
 },
 {
  "id": "w4-02",
  "idea": "negdiv",
  "file": "Digits.java",
  "code": "public class Digits {\n    public static void main(String[] args) {\n        int n = -472;\n        int sum = 0;\n        while (n != 0) {\n            sum += n % 10;\n            n = n / 10;\n        }\n        System.out.println(sum);\n    }\n}\n",
  "why": "Java's % keeps the sign of the left number, so each digit comes out negative (-2, -7, -4) and they add to -13. In Python, -472 % 10 is 8.",
  "line": 6,
  "trace": [
   [
    3,
    {
     "n": "-472"
    },
    "",
    {}
   ],
   [
    6,
    {
     "n": "-472",
     "sum": "-2"
    },
    "-472 % 10 is -2",
    {}
   ],
   [
    7,
    {
     "n": "-47",
     "sum": "-2"
    },
    "/ cuts toward zero",
    {}
   ],
   [
    6,
    {
     "n": "-47",
     "sum": "-9"
    },
    "-47 % 10 is -7",
    {}
   ],
   [
    6,
    {
     "n": "-4",
     "sum": "-13"
    },
    "-4 % 10 is -4",
    {}
   ],
   [
    5,
    {
     "n": "0",
     "sum": "-13"
    },
    "-4 / 10 is 0, so the loop ends",
    {}
   ],
   [
    9,
    {
     "n": "0",
     "sum": "-13"
    },
    "screen: -13",
    {}
   ]
  ],
  "terminal": "$ javac Digits.java\n$ java Digits\n-13",
  "compiled": true,
  "mode": "typed",
  "expected": "-13",
  "numeric": true
 },
 {
  "id": "w4-03",
  "idea": "forparts",
  "file": "EveryOther.java",
  "code": "public class EveryOther {\n    public static void main(String[] args) {\n        int[] nums = {3, 8, 5, 10, 4};\n        int sum = 0;\n        for (int i = 1; i < nums.length; i += 2) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}\n",
  "why": "i starts at 1 and goes up by 2, so only indexes 1 and 3 are added: 8 + 10 is 18. The loop picks positions, not even values.",
  "line": 5,
  "trace": [
   [
    3,
    {
     "nums": "->A"
    },
    "",
    {
     "A": [
      "3",
      "8",
      "5",
      "10",
      "4"
     ]
    }
   ],
   [
    6,
    {
     "nums": "->A",
     "sum": "8",
     "i": "1"
    },
    "nums[1] is 8",
    {
     "A": [
      "3",
      "8",
      "5",
      "10",
      "4"
     ]
    }
   ],
   [
    6,
    {
     "nums": "->A",
     "sum": "18",
     "i": "3"
    },
    "nums[3] is 10",
    {
     "A": [
      "3",
      "8",
      "5",
      "10",
      "4"
     ]
    }
   ],
   [
    5,
    {
     "nums": "->A",
     "sum": "18",
     "i": "5"
    },
    "5 < 5 is false, so the loop ends",
    {
     "A": [
      "3",
      "8",
      "5",
      "10",
      "4"
     ]
    }
   ],
   [
    8,
    {
     "nums": "->A",
     "sum": "18"
    },
    "screen: 18",
    {
     "A": [
      "3",
      "8",
      "5",
      "10",
      "4"
     ]
    }
   ]
  ],
  "terminal": "$ javac EveryOther.java\n$ java EveryOther\n18",
  "compiled": true,
  "mode": "typed",
  "expected": "18",
  "python": "22",
  "habit": "common",
  "numeric": true
 },
 {
  "id": "w4-04",
  "idea": "intdiv",
  "file": "Mean.java",
  "code": "public class Mean {\n    public static double average(int[] nums) {\n        int sum = 0;\n        for (int n : nums) {\n            sum += n;\n        }\n        return sum / nums.length;\n    }\n\n    public static void main(String[] args) {\n        int[] grades = {90, 85, 80, 86};\n        System.out.println(average(grades));\n    }\n}\n",
  "why": "sum / nums.length is int / int, so 341 / 4 is 85 before the double return type turns it into 85.0. Write (double) sum / nums.length to keep the .25.",
  "line": 7,
  "trace": [
   [
    11,
    {
     "grades": "->A"
    },
    "",
    {
     "A": [
      "90",
      "85",
      "80",
      "86"
     ]
    }
   ],
   [
    12,
    {
     "grades": "->A"
    },
    "call average",
    {
     "A": [
      "90",
      "85",
      "80",
      "86"
     ]
    }
   ],
   [
    7,
    {
     "nums": "->A",
     "sum": "341"
    },
    "341 / 4 is 85 (int); returned as 85.0",
    {
     "A": [
      "90",
      "85",
      "80",
      "86"
     ]
    }
   ],
   [
    12,
    {
     "grades": "->A"
    },
    "back in main: screen: 85.0",
    {
     "A": [
      "90",
      "85",
      "80",
      "86"
     ]
    }
   ]
  ],
  "terminal": "$ javac Mean.java\n$ java Mean\n85.0",
  "compiled": true,
  "mode": "typed",
  "expected": "85.0",
  "python": "85.25"
 },
 {
  "id": "w4-05",
  "idea": "concat",
  "file": "Tags.java",
  "code": "public class Tags {\n    public static String label(int[] nums) {\n        String s = \"\";\n        for (int n : nums) {\n            s = s + n + 1;\n        }\n        return s;\n    }\n\n    public static void main(String[] args) {\n        int[] nums = {4, 5};\n        System.out.println(label(nums));\n    }\n}\n",
  "why": "s is a String, so + works left to right and glues text: \"\" + 4 + 1 is \"41\", then \"41\" + 5 + 1 is \"4151\". Write s + (n + 1) to add first.",
  "line": 5,
  "trace": [
   [
    11,
    {
     "nums": "->A"
    },
    "",
    {
     "A": [
      "4",
      "5"
     ]
    }
   ],
   [
    5,
    {
     "nums": "->A",
     "n": "4",
     "s": "\"41\""
    },
    "\"\" + 4 is \"4\", then + 1 is \"41\"",
    {
     "A": [
      "4",
      "5"
     ]
    }
   ],
   [
    5,
    {
     "nums": "->A",
     "n": "5",
     "s": "\"4151\""
    },
    "\"41\" + 5 is \"415\", then + 1 is \"4151\"",
    {
     "A": [
      "4",
      "5"
     ]
    }
   ],
   [
    7,
    {
     "nums": "->A",
     "s": "\"4151\""
    },
    "",
    {
     "A": [
      "4",
      "5"
     ]
    }
   ],
   [
    12,
    {
     "nums": "->A"
    },
    "screen: 4151",
    {
     "A": [
      "4",
      "5"
     ]
    }
   ]
  ],
  "terminal": "$ javac Tags.java\n$ java Tags\n4151",
  "compiled": true,
  "mode": "typed",
  "expected": "4151"
 },
 {
  "id": "w4-06",
  "idea": "chararith",
  "file": "Order.java",
  "code": "public class Order {\n    public static void main(String[] args) {\n        char first = 'J';\n        System.out.println(first + 1 + \"ava\");\n        System.out.println(\"ava\" + first + 1);\n    }\n}\n",
  "why": "+ works left to right. On the first line, 'J' + 1 is a char plus an int, which is number math (74 + 1 = 75) before any String appears. On the second line \"ava\" comes first, so 'J' and 1 are each glued on as text.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "first": "'J' (74)"
    },
    "",
    {}
   ],
   [
    4,
    {
     "first": "'J' (74)"
    },
    "74 + 1 is 75, then \"75\" + \"ava\": screen: 75ava",
    {}
   ],
   [
    5,
    {
     "first": "'J' (74)"
    },
    "\"ava\" + 'J' is \"avaJ\", then + 1: screen: avaJ1",
    {}
   ]
  ],
  "terminal": "$ javac Order.java\n$ java Order\n75ava\navaJ1",
  "compiled": true,
  "mode": "typed",
  "expected": "75ava\navaJ1"
 },
 {
  "id": "w4-07",
  "idea": "equals",
  "file": "Hello.java",
  "code": "public class Hello {\n    public static void main(String[] args) {\n        String a = \"Hello\";\n        String b = \"He\" + \"llo\";\n        String start = \"He\";\n        String c = start + \"llo\";\n        System.out.println(a == b);\n        System.out.println(a == c);\n        System.out.println(a.equals(c));\n    }\n}\n",
  "why": "\"He\" + \"llo\" is joined by javac before the program runs, so b is the very same String as a. start + \"llo\" builds a new String while the program runs, so == says false. == only works on Strings by luck; always use .equals.",
  "line": 6,
  "trace": [
   [
    3,
    {
     "a": "\"Hello\" (#1)"
    },
    "",
    {}
   ],
   [
    4,
    {
     "a": "\"Hello\" (#1)",
     "b": "\"Hello\" (#1)"
    },
    "javac joins the two literals, so b is the same String",
    {}
   ],
   [
    6,
    {
     "a": "\"Hello\" (#1)",
     "b": "\"Hello\" (#1)",
     "c": "\"Hello\" (#2)"
    },
    "built while running: a second String",
    {}
   ],
   [
    7,
    {
     "a": "\"Hello\" (#1)",
     "b": "\"Hello\" (#1)",
     "c": "\"Hello\" (#2)"
    },
    "same String: screen: true",
    {}
   ],
   [
    8,
    {
     "a": "\"Hello\" (#1)",
     "b": "\"Hello\" (#1)",
     "c": "\"Hello\" (#2)"
    },
    "different Strings: screen: false",
    {}
   ],
   [
    9,
    {
     "a": "\"Hello\" (#1)",
     "b": "\"Hello\" (#1)",
     "c": "\"Hello\" (#2)"
    },
    "same letters: screen: true",
    {}
   ]
  ],
  "terminal": "$ javac Hello.java\n$ java Hello\ntrue\nfalse\ntrue",
  "compiled": true,
  "mode": "typed",
  "expected": "true\nfalse\ntrue",
  "python": "True\nTrue\nTrue"
 },
 {
  "id": "w4-08",
  "idea": "equals",
  "file": "Votes.java",
  "code": "public class Votes {\n    public static int countYes(String[] answers) {\n        int count = 0;\n        for (String a : answers) {\n            if (a.substring(0, 1) == \"y\") {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        String[] answers = {\"yes\", \"yep\", \"no\"};\n        System.out.println(countYes(answers));\n    }\n}\n",
  "why": "substring builds a new String while the program runs, so == compares two different String objects and is false every time. a.substring(0, 1).equals(\"y\") would count 2.",
  "line": 5,
  "trace": [
   [
    13,
    {
     "answers": "->A"
    },
    "",
    {
     "A": [
      "\"yes\"",
      "\"yep\"",
      "\"no\""
     ]
    }
   ],
   [
    5,
    {
     "answers": "->A",
     "a": "\"yes\"",
     "count": "0"
    },
    "a new \"y\" is not the same String as the literal: false",
    {
     "A": [
      "\"yes\"",
      "\"yep\"",
      "\"no\""
     ]
    }
   ],
   [
    5,
    {
     "answers": "->A",
     "a": "\"yep\"",
     "count": "0"
    },
    "false again",
    {
     "A": [
      "\"yes\"",
      "\"yep\"",
      "\"no\""
     ]
    }
   ],
   [
    5,
    {
     "answers": "->A",
     "a": "\"no\"",
     "count": "0"
    },
    "false",
    {
     "A": [
      "\"yes\"",
      "\"yep\"",
      "\"no\""
     ]
    }
   ],
   [
    9,
    {
     "answers": "->A",
     "count": "0"
    },
    "",
    {
     "A": [
      "\"yes\"",
      "\"yep\"",
      "\"no\""
     ]
    }
   ],
   [
    14,
    {
     "answers": "->A"
    },
    "screen: 0",
    {
     "A": [
      "\"yes\"",
      "\"yep\"",
      "\"no\""
     ]
    }
   ]
  ],
  "terminal": "$ javac Votes.java\n$ java Votes\n0",
  "compiled": true,
  "mode": "typed",
  "expected": "0",
  "python": "2",
  "numeric": true
 },
 {
  "id": "w4-09",
  "idea": "substring",
  "file": "Pair.java",
  "code": "public class Pair {\n    public static void main(String[] args) {\n        String pair = \"red#blue\";\n        int at = pair.indexOf(\"#\");\n        String left = pair.substring(0, at);\n        String right = pair.substring(at);\n        System.out.println(left + \"/\" + right);\n    }\n}\n",
  "why": "indexOf gives 3, the index of the # itself, so substring(at) starts at the #. Use substring(at + 1) to skip it, just like Python's pair[at + 1:].",
  "line": 6,
  "trace": [
   [
    3,
    {
     "pair": "\"red#blue\""
    },
    "",
    {}
   ],
   [
    4,
    {
     "pair": "\"red#blue\"",
     "at": "3"
    },
    "r e d are 0 to 2, # is at 3",
    {}
   ],
   [
    5,
    {
     "pair": "\"red#blue\"",
     "at": "3",
     "left": "\"red\""
    },
    "indexes 0 to 2",
    {}
   ],
   [
    6,
    {
     "pair": "\"red#blue\"",
     "at": "3",
     "left": "\"red\"",
     "right": "\"#blue\""
    },
    "from index 3 to the end, # included",
    {}
   ],
   [
    7,
    {
     "left": "\"red\"",
     "right": "\"#blue\""
    },
    "screen: red/#blue",
    {}
   ]
  ],
  "terminal": "$ javac Pair.java\n$ java Pair\nred/#blue",
  "compiled": true,
  "mode": "typed",
  "expected": "red/#blue",
  "python": "red/blue",
  "habit": "common"
 },
 {
  "id": "w4-10",
  "idea": "substring",
  "file": "Clip.java",
  "code": "public class Clip {\n    public static void main(String[] args) {\n        String word = \"Java\";\n        System.out.println(word.substring(1, 9));\n    }\n}\n",
  "why": "Java checks that the end index is at most the length, 4, and stops with an exception. Python's slice word[1:9] would quietly give \"ava\".",
  "line": 4,
  "trace": [
   [
    3,
    {
     "word": "\"Java\""
    },
    "valid ends are 0 to 4",
    {}
   ],
   [
    4,
    {
     "word": "\"Java\""
    },
    "9 is past the end: Java stops with an exception",
    {}
   ]
  ],
  "terminal": "$ javac Clip.java\n$ java Clip\nException in thread \"main\" java.lang.StringIndexOutOfBoundsException: Range [1, 9) out of bounds for length 4\n\tat Clip.main(Clip.java:4)",
  "compiled": true,
  "mode": "typed",
  "expected": "CRASH",
  "python": "ava"
 },
 {
  "id": "w4-11",
  "idea": "elseif",
  "file": "Ticket.java",
  "code": "public class Ticket {\n    public static String price(int age) {\n        if (age < 65) {\n            return \"adult\";\n        } else if (age < 13) {\n            return \"child\";\n        } else {\n            return \"senior\";\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(price(8) + \" \" + price(70));\n    }\n}\n",
  "why": "Java takes the first test that is true, and 8 < 65 is true, so the child branch can never be reached. Put the age < 13 test first.",
  "line": 3,
  "trace": [
   [
    13,
    {},
    "call price(8)",
    {}
   ],
   [
    3,
    {
     "age": "8"
    },
    "8 < 65 is true",
    {}
   ],
   [
    4,
    {
     "age": "8"
    },
    "returns at once",
    {}
   ],
   [
    3,
    {
     "age": "70"
    },
    "for price(70): false",
    {}
   ],
   [
    5,
    {
     "age": "70"
    },
    "false",
    {}
   ],
   [
    8,
    {
     "age": "70"
    },
    "",
    {}
   ],
   [
    13,
    {},
    "screen: adult senior",
    {}
   ]
  ],
  "terminal": "$ javac Ticket.java\n$ java Ticket\nadult senior",
  "compiled": true,
  "mode": "typed",
  "expected": "adult senior",
  "python": "child senior",
  "habit": "common"
 },
 {
  "id": "w4-12",
  "idea": "elseif",
  "file": "Marks.java",
  "code": "public class Marks {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 6; i++) {\n            if (i % 2 == 0) {\n                System.out.print(\"E\");\n            } else if (i % 3 == 0) {\n                System.out.print(\"T\");\n            } else {\n                System.out.print(i);\n            }\n        }\n        System.out.println();\n    }\n}\n",
  "why": "Only one branch of an if / else if chain runs. 6 is even, so the first test takes it and the else if never checks 6 % 3; only 3 prints T.",
  "line": 6,
  "trace": [
   [
    4,
    {
     "i": "1"
    },
    "1 is odd, and 1 % 3 is not 0: prints 1",
    {}
   ],
   [
    5,
    {
     "i": "2"
    },
    "screen so far: 1E",
    {}
   ],
   [
    7,
    {
     "i": "3"
    },
    "3 is odd and 3 % 3 is 0: 1ET",
    {}
   ],
   [
    5,
    {
     "i": "4"
    },
    "1ETE",
    {}
   ],
   [
    9,
    {
     "i": "5"
    },
    "1ETE5",
    {}
   ],
   [
    5,
    {
     "i": "6"
    },
    "6 is even; the T test is skipped: 1ETE5E",
    {}
   ],
   [
    12,
    {},
    "ends the line",
    {}
   ]
  ],
  "terminal": "$ javac Marks.java\n$ java Marks\n1ETE5E",
  "compiled": true,
  "mode": "typed",
  "expected": "1ETE5E"
 },
 {
  "id": "w4-13",
  "idea": "nested",
  "file": "Quadrant.java",
  "code": "public class Quadrant {\n    public static String where(int x, int y) {\n        if (x > 0) {\n            if (y > 0) {\n                return \"I\";\n            }\n            return \"IV\";\n        } else if (y > 0) {\n            return \"II\";\n        }\n        return \"III\";\n    }\n\n    public static void main(String[] args) {\n        System.out.println(where(3, -2) + \" \" + where(-1, 0) + \" \" + where(0, 5));\n    }\n}\n",
  "why": "(3, -2) goes into the x > 0 block and falls past the inner if to IV. (-1, 0) and (0, 5) skip that block, and only (0, 5) passes y > 0, because 0 is not greater than 0.",
  "line": 7,
  "trace": [
   [
    3,
    {
     "x": "3",
     "y": "-2"
    },
    "true: go inside",
    {}
   ],
   [
    4,
    {
     "x": "3",
     "y": "-2"
    },
    "false: skip the inner block",
    {}
   ],
   [
    7,
    {
     "x": "3",
     "y": "-2"
    },
    "",
    {}
   ],
   [
    8,
    {
     "x": "-1",
     "y": "0"
    },
    "x > 0 false, y > 0 false",
    {}
   ],
   [
    11,
    {
     "x": "-1",
     "y": "0"
    },
    "",
    {}
   ],
   [
    8,
    {
     "x": "0",
     "y": "5"
    },
    "x > 0 false (0 is not positive), y > 0 true",
    {}
   ],
   [
    9,
    {
     "x": "0",
     "y": "5"
    },
    "",
    {}
   ],
   [
    15,
    {},
    "screen: IV III II",
    {}
   ]
  ],
  "terminal": "$ javac Quadrant.java\n$ java Quadrant\nIV III II",
  "compiled": true,
  "mode": "typed",
  "expected": "IV III II"
 },
 {
  "id": "w4-14",
  "idea": "println",
  "file": "Row.java",
  "code": "public class Row {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.print(i * i);\n            if (i < 3) {\n                System.out.print(\",\");\n            }\n        }\n        System.out.println();\n        System.out.print(\"done\");\n    }\n}\n",
  "why": "print adds nothing after its text, so 1,4,9 stays on one line. The empty println() ends that line, and done goes on the next.",
  "line": 9,
  "trace": [
   [
    4,
    {
     "i": "1"
    },
    "screen: 1",
    {}
   ],
   [
    6,
    {
     "i": "1"
    },
    "1,",
    {}
   ],
   [
    4,
    {
     "i": "2"
    },
    "1,4 then 1,4,",
    {}
   ],
   [
    4,
    {
     "i": "3"
    },
    "1,4,9 and 3 < 3 is false, so no comma",
    {}
   ],
   [
    9,
    {},
    "ends the line",
    {}
   ],
   [
    10,
    {},
    "second line: done",
    {}
   ]
  ],
  "terminal": "$ javac Row.java\n$ java Row\n1,4,9\ndone",
  "compiled": true,
  "mode": "typed",
  "expected": "1,4,9\ndone"
 },
 {
  "id": "w4-15",
  "idea": "scope",
  "file": "Best.java",
  "code": "public class Best {\n    public static void main(String[] args) {\n        int[] marks = {70, 85, 90};\n        for (int i = 0; i < marks.length; i++) {\n            int best = marks[i];\n        }\n        System.out.println(best);\n    }\n}\n",
  "why": "best is declared inside the loop's braces, so it no longer exists after the loop; declare it before the loop to use it later. Python has no block scope, so it would print 90.",
  "line": 7,
  "trace": [],
  "terminal": "$ javac Best.java\nBest.java:7: error: cannot find symbol\n        System.out.println(best);\n                           ^\n  symbol:   variable best\n  location: class Best\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "python": "90"
 },
 {
  "id": "w4-16",
  "idea": "missingret",
  "file": "Sign.java",
  "code": "public class Sign {\n    public static String sign(int n) {\n        if (n > 0) {\n            return \"positive\";\n        } else if (n < 0) {\n            return \"negative\";\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(sign(0));\n    }\n}\n",
  "why": "When n is 0 neither branch runs, and the method could reach its end without a return, so javac refuses it (missing return statement). Python would quietly return None.",
  "line": 5,
  "trace": [],
  "terminal": "$ javac Sign.java\nSign.java:8: error: missing return statement\n    }\n    ^\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "python": "None"
 },
 {
  "id": "w4-17",
  "idea": "header",
  "file": "Square.java",
  "code": "public class Square {\n    public static int square(int x) {\n        return x * x;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(square(2.5));\n    }\n}\n",
  "why": "The header promises an int parameter, and Java won't squeeze the double 2.5 into an int on its own (possible lossy conversion). Python has no such promise and would print 6.25.",
  "line": 7,
  "trace": [],
  "terminal": "$ javac Square.java\nSquare.java:7: error: incompatible types: possible lossy conversion from double to int\n        System.out.println(square(2.5));\n                                  ^\nNote: Some messages have been simplified; recompile with -Xdiags:verbose to get full output\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "python": "6.25"
 },
 {
  "id": "w4-18",
  "idea": "return",
  "file": "Tally.java",
  "code": "public class Tally {\n    public static int total(int[] nums) {\n        int sum = 0;\n        for (int n : nums) {\n            sum += n;\n        }\n        System.out.println(sum);\n        return sum * 2;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int t = total(a);\n        System.out.println(t);\n    }\n}\n",
  "why": "total prints 6 on its way through, then hands back 12, which main stores in t and prints. Printing and returning are two different jobs.",
  "line": 7,
  "trace": [
   [
    12,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    13,
    {
     "a": "->A"
    },
    "call total",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    7,
    {
     "nums": "->A",
     "sum": "6"
    },
    "screen: 6",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    8,
    {
     "nums": "->A",
     "sum": "6"
    },
    "hands back 12",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    14,
    {
     "a": "->A",
     "t": "12"
    },
    "screen: 12",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Tally.java\n$ java Tally\n6\n12",
  "compiled": true,
  "mode": "typed",
  "expected": "6\n12",
  "python": "12",
  "habit": "common"
 },
 {
  "id": "w4-19",
  "idea": "search",
  "file": "Find.java",
  "code": "public class Find {\n    public static int find(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == target) {\n                return i;\n            }\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {7, 3, 9, 3};\n        System.out.println(find(a, 3) + find(a, 5));\n    }\n}\n",
  "why": "find returns the first index where 3 sits (1), and -1 when 5 is missing. Both are ints, so + adds them: 1 + -1 is 0.",
  "line": 8,
  "trace": [
   [
    12,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "7",
      "3",
      "9",
      "3"
     ]
    }
   ],
   [
    5,
    {
     "arr": "->A",
     "target": "3",
     "i": "1"
    },
    "first 3 is at index 1; the loop stops here",
    {
     "A": [
      "7",
      "3",
      "9",
      "3"
     ]
    }
   ],
   [
    8,
    {
     "arr": "->A",
     "target": "5"
    },
    "no 5 anywhere",
    {
     "A": [
      "7",
      "3",
      "9",
      "3"
     ]
    }
   ],
   [
    13,
    {
     "a": "->A"
    },
    "1 + -1 is 0: screen: 0",
    {
     "A": [
      "7",
      "3",
      "9",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Find.java\n$ java Find\n0",
  "compiled": true,
  "mode": "typed",
  "expected": "0",
  "numeric": true
 },
 {
  "id": "w4-20",
  "idea": "earlyreturn",
  "file": "AllPositive.java",
  "code": "public class AllPositive {\n    public static boolean allPositive(int[] arr) {\n        for (int n : arr) {\n            if (n > 0) {\n                return true;\n            } else {\n                return false;\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {4, -1, 7};\n        System.out.println(allPositive(a));\n    }\n}\n",
  "why": "Both branches return on the very first number, 4, so the loop never looks at -1. Return false inside the loop only when a number fails, and return true after the loop.",
  "line": 5,
  "trace": [
   [
    14,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "4",
      "-1",
      "7"
     ]
    }
   ],
   [
    4,
    {
     "arr": "->A",
     "n": "4"
    },
    "4 > 0 is true",
    {
     "A": [
      "4",
      "-1",
      "7"
     ]
    }
   ],
   [
    5,
    {
     "arr": "->A",
     "n": "4"
    },
    "the method ends here, after one number",
    {
     "A": [
      "4",
      "-1",
      "7"
     ]
    }
   ],
   [
    15,
    {
     "a": "->A"
    },
    "screen: true",
    {
     "A": [
      "4",
      "-1",
      "7"
     ]
    }
   ]
  ],
  "terminal": "$ javac AllPositive.java\n$ java AllPositive\ntrue",
  "compiled": true,
  "mode": "typed",
  "expected": "true",
  "python": "false",
  "habit": "common"
 },
 {
  "id": "w4-21",
  "idea": "passarr",
  "file": "Swap.java",
  "code": "public class Swap {\n    public static void swap(int[] arr, int x, int y) {\n        int temp = arr[x];\n        arr[x] = arr[y];\n        arr[y] = temp;\n        y = 0;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {5, 6, 7};\n        int i = 2;\n        swap(a, 0, i);\n        System.out.println(a[0] + \" \" + a[2] + \" \" + i);\n    }\n}\n",
  "why": "The method changes the array main shares with it, so the swap sticks. But y is its own copy of i, so y = 0 leaves main's i at 2.",
  "line": 6,
  "trace": [
   [
    10,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "5",
      "6",
      "7"
     ]
    }
   ],
   [
    12,
    {
     "a": "->A",
     "i": "2"
    },
    "arr gets a copy of the reference; y gets a copy of 2",
    {
     "A": [
      "5",
      "6",
      "7"
     ]
    }
   ],
   [
    5,
    {
     "arr": "->A",
     "x": "0",
     "y": "2",
     "temp": "5"
    },
    "after the swap",
    {
     "A": [
      "7",
      "6",
      "5"
     ]
    }
   ],
   [
    6,
    {
     "arr": "->A",
     "x": "0",
     "y": "0",
     "temp": "5"
    },
    "only the method's copy changes",
    {
     "A": [
      "7",
      "6",
      "5"
     ]
    }
   ],
   [
    13,
    {
     "a": "->A",
     "i": "2"
    },
    "screen: 7 5 2",
    {
     "A": [
      "7",
      "6",
      "5"
     ]
    }
   ]
  ],
  "terminal": "$ javac Swap.java\n$ java Swap\n7 5 2",
  "compiled": true,
  "mode": "typed",
  "expected": "7 5 2",
  "python": "7 5 0",
  "habit": "common"
 },
 {
  "id": "w4-22",
  "idea": "alias",
  "file": "Twice.java",
  "code": "public class Twice {\n    public static int[] doubled(int[] arr) {\n        for (int i = 0; i < arr.length; i++) {\n            arr[i] = arr[i] * 2;\n        }\n        return arr;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = doubled(a);\n        b[0] = 0;\n        System.out.println(a[0] + \" \" + a[1]);\n    }\n}\n",
  "why": "doubled changes main's array and hands back the same reference, so b and a are two names for one array, and b[0] = 0 changes a[0] too.",
  "line": 6,
  "trace": [
   [
    10,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    4,
    {
     "arr": "->A"
    },
    "after the loop, main's array is doubled",
    {
     "A": [
      "2",
      "4",
      "6"
     ]
    }
   ],
   [
    6,
    {
     "arr": "->A"
    },
    "hands back the same reference",
    {
     "A": [
      "2",
      "4",
      "6"
     ]
    }
   ],
   [
    11,
    {
     "a": "->A",
     "b": "->A"
    },
    "b points at a's array",
    {
     "A": [
      "2",
      "4",
      "6"
     ]
    }
   ],
   [
    12,
    {
     "a": "->A",
     "b": "->A"
    },
    "",
    {
     "A": [
      "0",
      "4",
      "6"
     ]
    }
   ],
   [
    13,
    {
     "a": "->A",
     "b": "->A"
    },
    "screen: 0 4",
    {
     "A": [
      "0",
      "4",
      "6"
     ]
    }
   ]
  ],
  "terminal": "$ javac Twice.java\n$ java Twice\n0 4",
  "compiled": true,
  "mode": "typed",
  "expected": "0 4",
  "python": "2 4",
  "habit": "common"
 },
 {
  "id": "w4-23",
  "idea": "bounds",
  "file": "Backwards.java",
  "code": "public class Backwards {\n    public static void backwards(int[] arr) {\n        for (int i = arr.length; i >= 0; i--) {\n            System.out.print(arr[i] + \" \");\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        backwards(a);\n    }\n}\n",
  "why": "i starts at arr.length, which is 3, one past the last index, so the very first arr[i] crashes before anything prints. Start at arr.length - 1.",
  "line": 3,
  "trace": [
   [
    9,
    {
     "a": "->A"
    },
    "valid indexes are 0 to 2",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    3,
    {
     "arr": "->A",
     "i": "3"
    },
    "i starts at 3",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    4,
    {
     "arr": "->A",
     "i": "3"
    },
    "arr[3] does not exist: crash before any output",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Backwards.java\n$ java Backwards\nException in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3\n\tat Backwards.backwards(Backwards.java:4)\n\tat Backwards.main(Backwards.java:10)",
  "compiled": true,
  "mode": "typed",
  "expected": "CRASH",
  "python": "3 2 1",
  "habit": "common"
 },
 {
  "id": "w4-24",
  "idea": "traces",
  "file": "Middle.java",
  "code": "public class Middle {\n    public static int middle(int[] arr) {\n        return arr[arr.length / 2];\n    }\n\n    public static void main(String[] args) {\n        int[] scores = {};\n        System.out.println(\"Middle: \" + middle(scores));\n    }\n}\n",
  "why": "The message ends with \"for length 0\": scores is an empty array, so even index 0 does not exist. Check arr.length > 0 before reading from it.",
  "line": 3,
  "trace": [
   [
    7,
    {
     "scores": "->A"
    },
    "an array with no slots",
    {
     "A": []
    }
   ],
   [
    3,
    {
     "arr": "->A"
    },
    "0 / 2 is 0, but there is no index 0: crash",
    {
     "A": []
    }
   ]
  ],
  "terminal": "$ javac Middle.java\n$ java Middle\nException in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 0 out of bounds for length 0\n\tat Middle.middle(Middle.java:3)\n\tat Middle.main(Middle.java:8)",
  "compiled": true,
  "mode": "typed",
  "expected": "0",
  "ask": "It crashed with the message below. Type the length of the array that middle was given (number only).",
  "show_first": true,
  "numeric": true
 }
];

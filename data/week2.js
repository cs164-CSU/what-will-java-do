// Generated from week2_checked.json (every round compiled and run with javac/java 21). Do not edit by hand.
window.WWJD_WEEKS = window.WWJD_WEEKS || {};
window.WWJD_WEEKS[2] = [
 {
  "id": "w2-01",
  "idea": "semicolon",
  "family": "cond",
  "file": "Check.java",
  "code": "public class Check {\n    public static void main(String[] args) {\n        int x = -5;\n        if (x > 0); {\n            System.out.println(\"positive\");\n        }\n        System.out.println(\"done\");\n    }\n}\n",
  "choices": [
   "done",
   "positive\ndone",
   "Compile error",
   "positive"
  ],
  "answer": 1,
  "why": "The ; right after if (x > 0) is the whole if statement, so the block in braces is not part of it and always runs.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "x": "-5"
    },
    ""
   ],
   [
    4,
    {
     "x": "-5"
    },
    "-5 > 0 is false, but the if ends at the ; and does nothing"
   ],
   [
    5,
    {
     "x": "-5"
    },
    "the braces are a plain block, so it runs: screen: positive"
   ],
   [
    7,
    {
     "x": "-5"
    },
    "screen: done"
   ]
  ],
  "terminal": "$ javac Check.java\n$ java Check\npositive\ndone",
  "compiled": true
 },
 {
  "id": "w2-02",
  "idea": "braces",
  "family": "cond",
  "file": "Weather.java",
  "code": "public class Weather {\n    public static void main(String[] args) {\n        int temp = 50;\n        if (temp > 80)\n            System.out.println(\"Hot\");\n            System.out.println(\"Wear sunscreen\");\n        System.out.println(\"Bye\");\n    }\n}\n",
  "choices": [
   "Bye",
   "Wear sunscreen\nBye",
   "Hot\nWear sunscreen\nBye",
   "Compile error"
  ],
  "answer": 1,
  "why": "Without braces an if controls only the one statement after it, and Java ignores indentation, so Wear sunscreen prints whatever the temperature.",
  "line": 6,
  "trace": [
   [
    3,
    {
     "temp": "50"
    },
    ""
   ],
   [
    4,
    {
     "temp": "50"
    },
    "50 > 80 is false, so skip line 5 only"
   ],
   [
    6,
    {
     "temp": "50"
    },
    "not part of the if: screen: Wear sunscreen"
   ],
   [
    7,
    {
     "temp": "50"
    },
    "screen: Bye"
   ]
  ],
  "terminal": "$ javac Weather.java\n$ java Weather\nWear sunscreen\nBye",
  "compiled": true
 },
 {
  "id": "w2-03",
  "idea": "truthy",
  "family": "cond",
  "file": "Inbox.java",
  "code": "public class Inbox {\n    public static void main(String[] args) {\n        int unread = 3;\n        if (unread) {\n            System.out.println(\"You have mail\");\n        }\n    }\n}\n",
  "choices": [
   "You have mail",
   "Nothing prints",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "Java has no truthiness: an if needs a true or false value, and unread is an int, so write if (unread != 0).",
  "line": 4,
  "trace": [],
  "terminal": "$ javac Inbox.java\nInbox.java:4: error: incompatible types: int cannot be converted to boolean\n        if (unread) {\n            ^\n1 error",
  "compiled": false
 },
 {
  "id": "w2-04",
  "idea": "chained",
  "family": "cond",
  "file": "Range.java",
  "code": "public class Range {\n    public static void main(String[] args) {\n        int x = 3;\n        if (1 < x < 5) {\n            System.out.println(\"in range\");\n        }\n    }\n}\n",
  "choices": [
   "in range",
   "Nothing prints",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "Java works out 1 < x first and gets true, then can't compare true < 5, so you need 1 < x && x < 5.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac Range.java\nRange.java:4: error: bad operand types for binary operator '<'\n        if (1 < x < 5) {\n                  ^\n  first type:  boolean\n  second type: int\n1 error",
  "compiled": false
 },
 {
  "id": "w2-05",
  "idea": "elseif",
  "family": "cond",
  "file": "Grade.java",
  "code": "public class Grade {\n    public static void main(String[] args) {\n        int score = 95;\n        if (score >= 70) {\n            System.out.println(\"C\");\n        } else if (score >= 90) {\n            System.out.println(\"A\");\n        } else {\n            System.out.println(\"F\");\n        }\n    }\n}\n",
  "choices": [
   "A",
   "C",
   "C\nA",
   "F"
  ],
  "answer": 1,
  "why": "Java checks the conditions top to bottom and runs only the first one that is true, so 95 stops at score >= 70 and never reaches the A.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "score": "95"
    },
    ""
   ],
   [
    4,
    {
     "score": "95"
    },
    "95 >= 70 is true"
   ],
   [
    5,
    {
     "score": "95"
    },
    "screen: C, and the rest of the chain is skipped"
   ]
  ],
  "terminal": "$ javac Grade.java\n$ java Grade\nC",
  "compiled": true
 },
 {
  "id": "w2-06",
  "idea": "forparts",
  "family": "loops",
  "file": "Countdown.java",
  "code": "public class Countdown {\n    public static void main(String[] args) {\n        for (int i = 3; i > 0; i--) {\n            System.out.print(i + \" \");\n        }\n        System.out.println(\"Liftoff!\");\n    }\n}\n",
  "choices": [
   "3 2 1 0 Liftoff!",
   "3 2 1 Liftoff!",
   "2 1 0 Liftoff!",
   "3 2 1 0"
  ],
  "answer": 1,
  "why": "The test i > 0 runs before every pass, so when i reaches 0 the loop stops without printing it.",
  "line": 3,
  "trace": [
   [
    3,
    {
     "i": "3"
    },
    "3 > 0 is true"
   ],
   [
    4,
    {
     "i": "3"
    },
    "screen: 3 "
   ],
   [
    3,
    {
     "i": "2"
    },
    "i-- then 2 > 0 is true"
   ],
   [
    4,
    {
     "i": "2"
    },
    "screen: 3 2 "
   ],
   [
    3,
    {
     "i": "1"
    },
    "i-- then 1 > 0 is true"
   ],
   [
    4,
    {
     "i": "1"
    },
    "screen: 3 2 1 "
   ],
   [
    3,
    {
     "i": "0"
    },
    "i-- then 0 > 0 is false, so the loop ends"
   ],
   [
    6,
    {},
    "screen: 3 2 1 Liftoff!"
   ]
  ],
  "terminal": "$ javac Countdown.java\n$ java Countdown\n3 2 1 Liftoff!",
  "compiled": true
 },
 {
  "id": "w2-07",
  "idea": "accum",
  "family": "loops",
  "file": "Powers.java",
  "code": "public class Powers {\n    public static int power(int base, int exp) {\n        int result = 0;\n        for (int i = 0; i < exp; i++) {\n            result = result * base;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(power(2, 3));\n    }\n}\n",
  "choices": [
   "8",
   "0",
   "6",
   "1"
  ],
  "answer": 1,
  "why": "result starts at 0, and 0 times anything is 0, so a product has to start at 1.",
  "line": 3,
  "trace": [
   [
    11,
    {},
    "call power(2, 3)"
   ],
   [
    3,
    {
     "base": "2",
     "exp": "3",
     "result": "0"
    },
    ""
   ],
   [
    5,
    {
     "base": "2",
     "exp": "3",
     "result": "0",
     "i": "0"
    },
    "0 * 2 is 0"
   ],
   [
    5,
    {
     "base": "2",
     "exp": "3",
     "result": "0",
     "i": "1"
    },
    "0 * 2 is 0"
   ],
   [
    5,
    {
     "base": "2",
     "exp": "3",
     "result": "0",
     "i": "2"
    },
    "0 * 2 is 0"
   ],
   [
    7,
    {
     "base": "2",
     "exp": "3",
     "result": "0"
    },
    "returns 0 to main"
   ],
   [
    11,
    {},
    "screen: 0"
   ]
  ],
  "terminal": "$ javac Powers.java\n$ java Powers\n0",
  "compiled": true
 },
 {
  "id": "w2-08",
  "idea": "dowhile",
  "family": "loops",
  "file": "Tries.java",
  "code": "public class Tries {\n    public static void main(String[] args) {\n        int tries = 5;\n        do {\n            System.out.println(\"Try \" + tries);\n            tries++;\n        } while (tries < 3);\n        System.out.println(\"Stop\");\n    }\n}\n",
  "choices": [
   "Stop",
   "Try 5\nStop",
   "Try 5\nTry 6\nStop",
   "Compile error"
  ],
  "answer": 1,
  "why": "A do-while runs its body once before it checks the condition, so Try 5 prints even though 5 < 3 is false.",
  "line": 7,
  "trace": [
   [
    3,
    {
     "tries": "5"
    },
    ""
   ],
   [
    5,
    {
     "tries": "5"
    },
    "the body runs first: screen: Try 5"
   ],
   [
    6,
    {
     "tries": "6"
    },
    ""
   ],
   [
    7,
    {
     "tries": "6"
    },
    "6 < 3 is false, so the loop ends"
   ],
   [
    8,
    {
     "tries": "6"
    },
    "screen: Stop"
   ]
  ],
  "terminal": "$ javac Tries.java\n$ java Tries\nTry 5\nStop",
  "compiled": true
 },
 {
  "id": "w2-09",
  "idea": "nested",
  "family": "loops",
  "file": "Stars.java",
  "code": "public class Stars {\n    public static void main(String[] args) {\n        for (int row = 1; row <= 2; row++) {\n            for (int col = 1; col <= 3; col++) {\n                System.out.print(\"*\");\n            }\n            System.out.println();\n        }\n    }\n}\n",
  "choices": [
   "***\n***",
   "**\n**\n**",
   "******",
   "***"
  ],
  "answer": 0,
  "why": "The inner loop runs all 3 times for each pass of the outer loop, and println() ends the row after each one, so there are 2 rows of 3.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "row": "1"
    },
    ""
   ],
   [
    5,
    {
     "row": "1",
     "col": "1"
    },
    "screen: *"
   ],
   [
    5,
    {
     "row": "1",
     "col": "2"
    },
    "screen: **"
   ],
   [
    5,
    {
     "row": "1",
     "col": "3"
    },
    "screen: ***"
   ],
   [
    7,
    {
     "row": "1"
    },
    "new line"
   ],
   [
    5,
    {
     "row": "2",
     "col": "3"
    },
    "row 2 prints *** the same way"
   ],
   [
    7,
    {
     "row": "2"
    },
    "new line, then row 3 <= 2 is false"
   ]
  ],
  "terminal": "$ javac Stars.java\n$ java Stars\n***\n***",
  "compiled": true
 },
 {
  "id": "w2-10",
  "idea": "scope",
  "family": "scope",
  "file": "LoopVar.java",
  "code": "public class LoopVar {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            System.out.println(\"hi\");\n        }\n        System.out.println(i);\n    }\n}\n",
  "choices": [
   "hi\nhi\nhi\n3",
   "hi\nhi\nhi\n2",
   "hi\nhi\nhi",
   "Compile error"
  ],
  "answer": 3,
  "why": "i is declared in the for loop, so it exists only inside the loop, and line 6 can't see it; Python would print 2.",
  "line": 6,
  "trace": [],
  "terminal": "$ javac LoopVar.java\nLoopVar.java:6: error: cannot find symbol\n        System.out.println(i);\n                           ^\n  symbol:   variable i\n  location: class LoopVar\n1 error",
  "compiled": false
 },
 {
  "id": "w2-11",
  "idea": "scope",
  "family": "scope",
  "file": "Label.java",
  "code": "public class Label {\n    public static void main(String[] args) {\n        int age = 20;\n        if (age >= 18) {\n            String label = \"adult\";\n        }\n        System.out.println(label);\n    }\n}\n",
  "choices": [
   "adult",
   "null",
   "Nothing prints",
   "Compile error"
  ],
  "answer": 3,
  "why": "label is declared inside the if's braces, so it is gone after the closing brace; declare it before the if to use it later.",
  "line": 7,
  "trace": [],
  "terminal": "$ javac Label.java\nLabel.java:7: error: cannot find symbol\n        System.out.println(label);\n                           ^\n  symbol:   variable label\n  location: class Label\n1 error",
  "compiled": false
 },
 {
  "id": "w2-12",
  "idea": "final",
  "family": "scope",
  "file": "Limits.java",
  "code": "public class Limits {\n    static final int MAX = 10;\n\n    public static void main(String[] args) {\n        MAX = 20;\n        System.out.println(MAX);\n    }\n}\n",
  "choices": [
   "20",
   "10",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "final means MAX can never be given a new value, so javac rejects the assignment; in Python ALL_CAPS is only a naming habit.",
  "line": 5,
  "trace": [],
  "terminal": "$ javac Limits.java\nLimits.java:5: error: cannot assign a value to static final variable MAX\n        MAX = 20;\n        ^\n1 error",
  "compiled": false
 },
 {
  "id": "w2-13",
  "idea": "equals",
  "family": "strings",
  "file": "Compare.java",
  "code": "public class Compare {\n    public static void main(String[] args) {\n        String a = \"hi\";\n        String b = new String(\"hi\");\n        System.out.println(a == b);\n        System.out.println(a.equals(b));\n    }\n}\n",
  "choices": [
   "true\ntrue",
   "false\ntrue",
   "true\nfalse",
   "Compile error"
  ],
  "answer": 1,
  "why": "== asks whether a and b are the same String object, and new String makes a second one; .equals compares the letters.",
  "line": 5,
  "trace": [
   [
    3,
    {
     "a": "\"hi\""
    },
    ""
   ],
   [
    4,
    {
     "a": "\"hi\"",
     "b": "\"hi\""
    },
    "b is a new, separate String object"
   ],
   [
    5,
    {
     "a": "\"hi\"",
     "b": "\"hi\""
    },
    "different objects: screen: false"
   ],
   [
    6,
    {
     "a": "\"hi\"",
     "b": "\"hi\""
    },
    "same letters: screen: true"
   ]
  ],
  "terminal": "$ javac Compare.java\n$ java Compare\nfalse\ntrue",
  "compiled": true
 },
 {
  "id": "w2-14",
  "idea": "equals",
  "family": "strings",
  "file": "Confirm.java",
  "code": "import java.util.Scanner;\n\npublic class Confirm {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        String answer = in.nextLine();\n        if (answer == \"yes\") {\n            System.out.println(\"Great\");\n        } else {\n            System.out.println(\"Okay then\");\n        }\n    }\n}\n",
  "scenario": "When the program runs, the user types yes and presses Enter. The choices show only what the program prints.",
  "choices": [
   "Great",
   "Okay then",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 1,
  "why": "The typed yes is a new String object, so == says false even though the letters match; answer.equals(\"yes\") is the fix.",
  "line": 7,
  "trace": [
   [
    5,
    {},
    ""
   ],
   [
    6,
    {
     "answer": "\"yes\""
    },
    "read from the keyboard: a new String object"
   ],
   [
    7,
    {
     "answer": "\"yes\""
    },
    "== compares objects, not letters: false"
   ],
   [
    10,
    {
     "answer": "\"yes\""
    },
    "screen: Okay then"
   ]
  ],
  "terminal": "$ javac Confirm.java\n$ java Confirm\nOkay then",
  "compiled": true
 },
 {
  "id": "w2-15",
  "idea": "immutable",
  "family": "strings",
  "file": "Shout.java",
  "code": "public class Shout {\n    public static void main(String[] args) {\n        String name = \"ada\";\n        name.toUpperCase();\n        System.out.println(name);\n    }\n}\n",
  "choices": [
   "ADA",
   "ada",
   "Ada",
   "Compile error"
  ],
  "answer": 1,
  "why": "Strings can't be changed, so toUpperCase hands back a new String, and line 4 throws it away; write name = name.toUpperCase();.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "name": "\"ada\""
    },
    ""
   ],
   [
    4,
    {
     "name": "\"ada\""
    },
    "a new String \"ADA\" is made, then thrown away"
   ],
   [
    5,
    {
     "name": "\"ada\""
    },
    "screen: ada"
   ]
  ],
  "terminal": "$ javac Shout.java\n$ java Shout\nada",
  "compiled": true
 },
 {
  "id": "w2-16",
  "idea": "substring",
  "family": "strings",
  "file": "Slice.java",
  "code": "public class Slice {\n    public static void main(String[] args) {\n        String word = \"computer\";\n        System.out.println(word.substring(3, 6));\n    }\n}\n",
  "choices": [
   "put",
   "pute",
   "mput",
   "mpu"
  ],
  "answer": 0,
  "why": "substring(3, 6) starts at index 3 and stops before index 6, the same characters as Python's word[3:6].",
  "line": 4,
  "trace": [
   [
    3,
    {
     "word": "\"computer\""
    },
    "indexes: c0 o1 m2 p3 u4 t5 e6 r7"
   ],
   [
    4,
    {
     "word": "\"computer\""
    },
    "indexes 3, 4, 5: screen: put"
   ]
  ],
  "terminal": "$ javac Slice.java\n$ java Slice\nput",
  "compiled": true
 },
 {
  "id": "w2-17",
  "idea": "index",
  "family": "strings",
  "file": "LastLetter.java",
  "code": "public class LastLetter {\n    public static void main(String[] args) {\n        String word = \"Java\";\n        System.out.println(word.charAt(-1));\n    }\n}\n",
  "choices": [
   "a",
   "J",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 3,
  "why": "Java has no negative indexes, but javac can't know the number is bad, so it compiles and then crashes; use word.charAt(word.length() - 1).",
  "line": 4,
  "trace": [
   [
    3,
    {
     "word": "\"Java\""
    },
    "valid indexes are 0 to 3"
   ],
   [
    4,
    {
     "word": "\"Java\""
    },
    "charAt(-1) is out of range, so Java stops with an exception"
   ]
  ],
  "terminal": "$ javac LastLetter.java\n$ java LastLetter\nException in thread \"main\" java.lang.StringIndexOutOfBoundsException: Index -1 out of bounds for length 4\n\tat LastLetter.main(LastLetter.java:4)",
  "compiled": true
 },
 {
  "id": "w2-24",
  "idea": "strmethods",
  "family": "strings",
  "file": "FirstLetter.java",
  "code": "public class FirstLetter {\n    public static void main(String[] args) {\n        String word = \"Java\";\n        System.out.println(word[0]);\n    }\n}\n",
  "choices": [
   "J",
   "74",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "Java Strings have no [ ] indexing, since brackets are only for arrays; word.charAt(0) gets the first letter.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac FirstLetter.java\nFirstLetter.java:4: error: array required, but String found\n        System.out.println(word[0]);\n                               ^\n1 error",
  "compiled": false
 },
 {
  "id": "w2-18",
  "idea": "strmethods",
  "family": "strings",
  "file": "Size.java",
  "code": "public class Size {\n    public static void main(String[] args) {\n        String word = \"hello\";\n        System.out.println(len(word));\n    }\n}\n",
  "choices": [
   "5",
   "4",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "Java has no len function: a String's length is word.length(), a method you call on the String.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac Size.java\nSize.java:4: error: cannot find symbol\n        System.out.println(len(word));\n                           ^\n  symbol:   method len(String)\n  location: class Size\n1 error",
  "compiled": false
 },
 {
  "id": "w2-19",
  "idea": "chararith",
  "family": "strings",
  "file": "NextLetter.java",
  "code": "public class NextLetter {\n    public static void main(String[] args) {\n        char c = 'a';\n        System.out.println(c + 1);\n    }\n}\n",
  "choices": [
   "b",
   "98",
   "a1",
   "Compile error"
  ],
  "answer": 1,
  "why": "A char is a number underneath ('a' is 97), so c + 1 is int math and gives 98; (char) (c + 1) would give b.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "c": "'a'"
    },
    "'a' is stored as 97"
   ],
   [
    4,
    {
     "c": "'a'"
    },
    "97 + 1 is 98 (an int): screen: 98"
   ]
  ],
  "terminal": "$ javac NextLetter.java\n$ java NextLetter\n98",
  "compiled": true
 },
 {
  "id": "w2-20",
  "idea": "chararith",
  "family": "strings",
  "file": "Letters.java",
  "code": "public class Letters {\n    public static void main(String[] args) {\n        System.out.println(\"a\" + 'b' + 'c');\n        System.out.println('b' + 'c' + \"a\");\n    }\n}\n",
  "choices": [
   "abc\nbca",
   "abc\n197a",
   "197a\nabc",
   "Compile error"
  ],
  "answer": 1,
  "why": "+ goes left to right: with \"a\" first every char joins as text, but 'b' + 'c' first is char math (98 + 99 = 197) before \"a\" joins.",
  "line": 4,
  "trace": [
   [
    3,
    {},
    "\"a\" + 'b' is \"ab\", then + 'c' is \"abc\""
   ],
   [
    4,
    {},
    "'b' + 'c' is 98 + 99 = 197 (an int)"
   ],
   [
    4,
    {},
    "197 + \"a\" is \"197a\""
   ]
  ],
  "terminal": "$ javac Letters.java\n$ java Letters\nabc\n197a",
  "compiled": true
 },
 {
  "id": "w2-21",
  "idea": "scanner",
  "family": "scanner",
  "file": "Signup.java",
  "code": "import java.util.Scanner;\n\npublic class Signup {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int age = in.nextInt();\n        String name = in.nextLine();\n        System.out.println(\"Hi, \" + name + \"!\");\n        System.out.println(\"Age: \" + age);\n    }\n}\n",
  "scenario": "When the program runs, the user types 19 and presses Enter. They plan to type Sam next. The choices show only what the program prints.",
  "choices": [
   "Hi, Sam!\nAge: 19",
   "Hi, !\nAge: 19",
   "Hi, 19!\nAge: 19",
   "Compile error"
  ],
  "answer": 1,
  "why": "nextInt reads 19 but leaves the Enter behind, so nextLine reads the rest of that same line, which is empty, and never waits for Sam.",
  "line": 7,
  "trace": [
   [
    5,
    {},
    ""
   ],
   [
    6,
    {
     "age": "19"
    },
    "reads 19; the Enter is still waiting"
   ],
   [
    7,
    {
     "age": "19",
     "name": "\"\""
    },
    "reads up to that Enter: an empty line"
   ],
   [
    8,
    {
     "age": "19",
     "name": "\"\""
    },
    "screen: Hi, !"
   ],
   [
    9,
    {
     "age": "19",
     "name": "\"\""
    },
    "screen: Age: 19"
   ]
  ],
  "terminal": "$ javac Signup.java\n$ java Signup\nHi, !\nAge: 19",
  "compiled": true
 },
 {
  "id": "w2-22",
  "idea": "scanner",
  "family": "scanner",
  "file": "Welcome.java",
  "code": "import java.util.Scanner;\n\npublic class Welcome {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        String name = in.next();\n        System.out.println(\"Welcome, \" + name);\n    }\n}\n",
  "scenario": "When the program runs, the user types Ada Lovelace and presses Enter. The choices show only what the program prints.",
  "choices": [
   "Welcome, Ada Lovelace",
   "Welcome, Ada",
   "Welcome, Lovelace",
   "Compile error"
  ],
  "answer": 1,
  "why": "next() reads one word and stops at the space; nextLine() reads the whole line, like Python's input().",
  "line": 6,
  "trace": [
   [
    5,
    {},
    ""
   ],
   [
    6,
    {
     "name": "\"Ada\""
    },
    "next() stops at the space; Lovelace is left unread"
   ],
   [
    7,
    {
     "name": "\"Ada\""
    },
    "screen: Welcome, Ada"
   ]
  ],
  "terminal": "$ javac Welcome.java\n$ java Welcome\nWelcome, Ada",
  "compiled": true
 },
 {
  "id": "w2-23",
  "idea": "switch",
  "family": "switch",
  "file": "Days.java",
  "code": "public class Days {\n    public static void main(String[] args) {\n        int day = 2;\n        switch (day) {\n            case 1:\n                System.out.println(\"Mon\");\n            case 2:\n                System.out.println(\"Tue\");\n            case 3:\n                System.out.println(\"Wed\");\n                break;\n            default:\n                System.out.println(\"Other\");\n        }\n    }\n}\n",
  "choices": [
   "Tue",
   "Tue\nWed",
   "Tue\nWed\nOther",
   "Mon\nTue\nWed"
  ],
  "answer": 1,
  "why": "switch jumps to case 2 and keeps running down into case 3 until it reaches a break, so Wed prints too.",
  "line": 7,
  "trace": [
   [
    3,
    {
     "day": "2"
    },
    ""
   ],
   [
    4,
    {
     "day": "2"
    },
    "jump to case 2"
   ],
   [
    8,
    {
     "day": "2"
    },
    "screen: Tue; no break, so keep going"
   ],
   [
    10,
    {
     "day": "2"
    },
    "screen: Wed"
   ],
   [
    11,
    {
     "day": "2"
    },
    "break leaves the switch"
   ]
  ],
  "terminal": "$ javac Days.java\n$ java Days\nTue\nWed",
  "compiled": true
 }
];

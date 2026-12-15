// Generated from week1_checked.json (every round compiled and run with javac/java 21). Do not edit by hand.
window.WWJD_WEEKS = window.WWJD_WEEKS || {};
window.WWJD_WEEKS[1] = [
 {
  "id": "w1-01",
  "idea": "intdiv",
  "family": "arith",
  "file": "Pizza.java",
  "code": "public class Pizza {\n    public static void main(String[] args) {\n        int slices = 17;\n        int people = 5;\n        System.out.println(slices / people);\n    }\n}\n",
  "choices": [
   "3.4",
   "3",
   "4",
   "3.0"
  ],
  "answer": 1,
  "why": "Both numbers are ints, so / does integer division and drops the .4, where Python's / would give 3.4.",
  "line": 5,
  "trace": [
   [
    3,
    {
     "slices": "17"
    },
    ""
   ],
   [
    4,
    {
     "slices": "17",
     "people": "5"
    },
    ""
   ],
   [
    5,
    {
     "slices": "17",
     "people": "5"
    },
    "slices / people is int / int, which gives 3"
   ]
  ],
  "terminal": "$ javac Pizza.java\n$ java Pizza\n3",
  "compiled": true
 },
 {
  "id": "w1-02",
  "idea": "intdiv",
  "family": "arith",
  "file": "Average.java",
  "code": "public class Average {\n    public static void main(String[] args) {\n        int total = 7;\n        double avg = total / 2;\n        System.out.println(avg);\n    }\n}\n",
  "choices": [
   "3.5",
   "3.0",
   "3",
   "Compile error"
  ],
  "answer": 1,
  "why": "total / 2 is int / int, so Java works out 3 first and only then stores it in the double, which prints as 3.0.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "total": "7"
    },
    ""
   ],
   [
    4,
    {
     "total": "7",
     "avg": "3.0"
    },
    "total / 2 is 3 (int), then stored as 3.0"
   ],
   [
    5,
    {
     "total": "7",
     "avg": "3.0"
    },
    ""
   ]
  ],
  "terminal": "$ javac Average.java\n$ java Average\n3.0",
  "compiled": true
 },
 {
  "id": "w1-03",
  "idea": "intdiv",
  "family": "arith",
  "file": "Recipe.java",
  "code": "public class Recipe {\n    public static void main(String[] args) {\n        System.out.println(10 / 4 * 2.0);\n    }\n}\n",
  "choices": [
   "5.0",
   "4.0",
   "4",
   "5"
  ],
  "answer": 1,
  "why": "Java goes left to right: 10 / 4 is integer division and gives 2, then 2 * 2.0 gives 4.0.",
  "line": 3,
  "trace": [
   [
    3,
    {},
    "10 / 4 is 2 (both ints)"
   ],
   [
    3,
    {},
    "2 * 2.0 is 4.0 (one double makes it a double)"
   ]
  ],
  "terminal": "$ javac Recipe.java\n$ java Recipe\n4.0",
  "compiled": true
 },
 {
  "id": "w1-04",
  "idea": "negdiv",
  "family": "arith",
  "file": "Negatives.java",
  "code": "public class Negatives {\n    public static void main(String[] args) {\n        System.out.println(-17 / 5);\n        System.out.println(-17 % 5);\n    }\n}\n",
  "choices": [
   "-4\n3",
   "-3\n-2",
   "-3\n3",
   "-4\n-2"
  ],
  "answer": 1,
  "why": "Java's / cuts toward zero (-3) and % keeps the sign of the left number (-2), while Python rounds down and gives -4 and 3.",
  "line": 3,
  "trace": [
   [
    3,
    {},
    "-17 / 5 is -3.4, cut toward zero to -3"
   ],
   [
    4,
    {},
    "-17 % 5 is what's left over: -17 - (-3 * 5) = -2"
   ]
  ],
  "terminal": "$ javac Negatives.java\n$ java Negatives\n-3\n-2",
  "compiled": true
 },
 {
  "id": "w1-05",
  "idea": "narrow",
  "family": "types",
  "file": "Thermostat.java",
  "code": "public class Thermostat {\n    public static void main(String[] args) {\n        int temp = 68.5;\n        System.out.println(temp);\n    }\n}\n",
  "choices": [
   "68.5",
   "68",
   "69",
   "Compile error"
  ],
  "answer": 3,
  "why": "An int holds only whole numbers, so javac refuses to quietly drop the .5 and stops before anything runs.",
  "line": 3,
  "trace": [],
  "terminal": "$ javac Thermostat.java\nThermostat.java:3: error: incompatible types: possible lossy conversion from double to int\n        int temp = 68.5;\n                   ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-06",
  "idea": "cast",
  "family": "types",
  "file": "Price.java",
  "code": "public class Price {\n    public static void main(String[] args) {\n        double price = 9.99;\n        int dollars = (int) price;\n        System.out.println(dollars);\n    }\n}\n",
  "choices": [
   "10",
   "9",
   "9.99",
   "Compile error"
  ],
  "answer": 1,
  "why": "The (int) cast tells Java you accept losing the decimal part, and it chops it off rather than rounding.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "price": "9.99"
    },
    ""
   ],
   [
    4,
    {
     "price": "9.99",
     "dollars": "9"
    },
    "(int) chops off .99"
   ],
   [
    5,
    {
     "price": "9.99",
     "dollars": "9"
    },
    ""
   ]
  ],
  "terminal": "$ javac Price.java\n$ java Price\n9",
  "compiled": true
 },
 {
  "id": "w1-24",
  "idea": "cast",
  "family": "types",
  "file": "Half.java",
  "code": "public class Half {\n    public static void main(String[] args) {\n        System.out.println((double) (7 / 2));\n        System.out.println((double) 7 / 2);\n    }\n}\n",
  "choices": [
   "3.5\n3.5",
   "3.0\n3.5",
   "3.0\n3.0",
   "3.5\n3.0"
  ],
  "answer": 1,
  "why": "Parentheses run first, so on line 3 Java does 7 / 2 as integer division (3) before the cast, while on line 4 the cast turns 7 into 7.0 first and 7.0 / 2 is 3.5.",
  "line": 3,
  "trace": [
   [
    3,
    {},
    "(7 / 2) runs first: int / int is 3"
   ],
   [
    3,
    {},
    "(double) 3 is 3.0, screen: 3.0"
   ],
   [
    4,
    {},
    "(double) 7 is 7.0, then 7.0 / 2 is 3.5, screen: 3.5"
   ]
  ],
  "terminal": "$ javac Half.java\n$ java Half\n3.0\n3.5",
  "compiled": true
 },
 {
  "id": "w1-07",
  "idea": "promise",
  "family": "types",
  "file": "Age.java",
  "code": "public class Age {\n    public static void main(String[] args) {\n        int age = \"19\";\n        System.out.println(age + 1);\n    }\n}\n",
  "choices": [
   "20",
   "191",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "age promised to hold an int, and \"19\" in quotes is a String, so javac stops before the program ever runs.",
  "line": 3,
  "trace": [],
  "terminal": "$ javac Age.java\nAge.java:3: error: incompatible types: String cannot be converted to int\n        int age = \"19\";\n                  ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-25",
  "idea": "charstr",
  "family": "types",
  "file": "Initial.java",
  "code": "public class Initial {\n    public static void main(String[] args) {\n        char first = \"E\";\n        System.out.println(first);\n    }\n}\n",
  "choices": [
   "E",
   "69",
   "Compile error",
   "It runs, then crashes"
  ],
  "answer": 2,
  "why": "A char holds one character in single quotes, like 'E', and \"E\" in double quotes is a String, so javac won't put it in a char even though it is one letter long.",
  "line": 3,
  "trace": [],
  "terminal": "$ javac Initial.java\nInitial.java:3: error: incompatible types: String cannot be converted to char\n        char first = \"E\";\n                     ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-23",
  "idea": "redeclare",
  "family": "types",
  "file": "Score.java",
  "code": "public class Score {\n    public static void main(String[] args) {\n        int x = 5;\n        int x = 6;\n        System.out.println(x);\n    }\n}\n",
  "choices": [
   "6",
   "5",
   "11",
   "Compile error"
  ],
  "answer": 3,
  "why": "Writing int in front of x declares a new variable, and main already has an x, so javac stops; to change x, write x = 6; with no type.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac Score.java\nScore.java:4: error: variable x is already defined in method main(String[])\n        int x = 6;\n            ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-09",
  "idea": "concat",
  "family": "print",
  "file": "Receipt.java",
  "code": "public class Receipt {\n    public static void main(String[] args) {\n        int apples = 5;\n        int pears = 3;\n        System.out.println(\"Total: \" + apples + pears);\n    }\n}\n",
  "choices": [
   "Total: 8",
   "Total: 53",
   "Total: 5 3",
   "Compile error"
  ],
  "answer": 1,
  "why": "+ works left to right, and once a String is on the left each number is joined on as text, so 5 and then 3 are added to the end.",
  "line": 5,
  "trace": [
   [
    3,
    {
     "apples": "5"
    },
    ""
   ],
   [
    4,
    {
     "apples": "5",
     "pears": "3"
    },
    ""
   ],
   [
    5,
    {
     "apples": "5",
     "pears": "3"
    },
    "\"Total: \" + 5 is \"Total: 5\", then + 3 is \"Total: 53\""
   ]
  ],
  "terminal": "$ javac Receipt.java\n$ java Receipt\nTotal: 53",
  "compiled": true
 },
 {
  "id": "w1-10",
  "idea": "concat",
  "family": "print",
  "file": "Fruit.java",
  "code": "public class Fruit {\n    public static void main(String[] args) {\n        int apples = 5;\n        int pears = 3;\n        System.out.println(apples + pears + \" pieces of fruit\");\n    }\n}\n",
  "choices": [
   "53 pieces of fruit",
   "8 pieces of fruit",
   "5 3 pieces of fruit",
   "Compile error"
  ],
  "answer": 1,
  "why": "+ works left to right, so apples + pears is two ints added to 8 before the String joins in.",
  "line": 5,
  "trace": [
   [
    3,
    {
     "apples": "5"
    },
    ""
   ],
   [
    4,
    {
     "apples": "5",
     "pears": "3"
    },
    ""
   ],
   [
    5,
    {
     "apples": "5",
     "pears": "3"
    },
    "5 + 3 is 8, then 8 + \" pieces of fruit\" is \"8 pieces of fruit\""
   ]
  ],
  "terminal": "$ javac Fruit.java\n$ java Fruit\n8 pieces of fruit",
  "compiled": true
 },
 {
  "id": "w1-11",
  "idea": "println",
  "family": "print",
  "file": "Banner.java",
  "code": "public class Banner {\n    public static void main(String[] args) {\n        System.out.print(\"Hello\");\n        System.out.print(\"World\");\n        System.out.println(\"!\");\n        System.out.println(\"Bye\");\n    }\n}\n",
  "choices": [
   "Hello World !\nBye",
   "HelloWorld!\nBye",
   "Hello\nWorld\n!\nBye",
   "HelloWorld!Bye"
  ],
  "answer": 1,
  "why": "print adds nothing after its text, not even a space, and only println ends the line.",
  "line": 3,
  "trace": [
   [
    3,
    {},
    "screen: Hello"
   ],
   [
    4,
    {},
    "screen: HelloWorld"
   ],
   [
    5,
    {},
    "screen: HelloWorld! and a new line"
   ],
   [
    6,
    {},
    "screen: Bye and a new line"
   ]
  ],
  "terminal": "$ javac Banner.java\n$ java Banner\nHelloWorld!\nBye",
  "compiled": true
 },
 {
  "id": "w1-12",
  "idea": "bool",
  "family": "print",
  "file": "Passing.java",
  "code": "public class Passing {\n    public static void main(String[] args) {\n        int score = 72;\n        System.out.println(score > 60);\n        System.out.println(score > 60 && score < 70);\n    }\n}\n",
  "choices": [
   "True\nFalse",
   "true\nfalse",
   "1\n0",
   "Compile error"
  ],
  "answer": 1,
  "why": "Java writes booleans in lowercase, true and false, and && is true only when both sides are true.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "score": "72"
    },
    ""
   ],
   [
    4,
    {
     "score": "72"
    },
    "72 > 60 is true"
   ],
   [
    5,
    {
     "score": "72"
    },
    "72 > 60 is true, 72 < 70 is false, so && gives false"
   ]
  ],
  "terminal": "$ javac Passing.java\n$ java Passing\ntrue\nfalse",
  "compiled": true
 },
 {
  "id": "w1-13",
  "idea": "return",
  "family": "methods",
  "file": "Doubler.java",
  "code": "public class Doubler {\n    public static int doubleIt(int n) {\n        return n * 2;\n    }\n\n    public static void main(String[] args) {\n        doubleIt(6);\n        System.out.println(\"done\");\n    }\n}\n",
  "choices": [
   "12\ndone",
   "done",
   "12",
   "Compile error"
  ],
  "answer": 1,
  "why": "doubleIt hands 12 back to main, but main never prints or saves it, so the 12 is thrown away.",
  "line": 7,
  "trace": [
   [
    7,
    {},
    "call doubleIt(6)"
   ],
   [
    3,
    {
     "n": "6"
    },
    "returns 12 to main"
   ],
   [
    7,
    {},
    "the 12 is not printed or saved"
   ],
   [
    8,
    {},
    "screen: done"
   ]
  ],
  "terminal": "$ javac Doubler.java\n$ java Doubler\ndone",
  "compiled": true
 },
 {
  "id": "w1-14",
  "idea": "return",
  "family": "methods",
  "file": "Shower.java",
  "code": "public class Shower {\n    public static void showDouble(int n) {\n        System.out.println(n * 2);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(showDouble(4));\n    }\n}\n",
  "choices": [
   "8",
   "8\nNone",
   "8\n0",
   "Compile error"
  ],
  "answer": 3,
  "why": "showDouble is void, so it hands nothing back, and javac won't let println print a value that doesn't exist.",
  "line": 7,
  "trace": [],
  "terminal": "$ javac Shower.java\nShower.java:7: error: 'void' type not allowed here\n        System.out.println(showDouble(4));\n                                     ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-15",
  "idea": "header",
  "family": "methods",
  "file": "Area.java",
  "code": "public class Area {\n    public static int area(int width, int height) {\n        int result = width * height;\n        System.out.println(result);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(area(3, 4));\n    }\n}\n",
  "choices": [
   "12",
   "12\n12",
   "12\nNone",
   "Compile error"
  ],
  "answer": 3,
  "why": "The header promises to hand back an int, but area only prints the result and never returns it, so javac rejects the method before anything runs.",
  "line": 5,
  "trace": [],
  "terminal": "$ javac Area.java\nArea.java:5: error: missing return statement\n    }\n    ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-16",
  "idea": "header",
  "family": "methods",
  "file": "Tripler.java",
  "code": "public class Tripler {\n    public int triple(int n) {\n        return n * 3;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(triple(4));\n    }\n}\n",
  "choices": [
   "12",
   "Compile error",
   "Nothing prints",
   "It runs, then crashes"
  ],
  "answer": 1,
  "why": "main is static, so the methods it calls in Unit 1 must be static too, and triple is missing the word static.",
  "line": 7,
  "trace": [],
  "terminal": "$ javac Tripler.java\nTripler.java:7: error: non-static method triple(int) cannot be referenced from a static context\n        System.out.println(triple(4));\n                           ^\n1 error",
  "compiled": false
 },
 {
  "id": "w1-17",
  "idea": "header",
  "family": "methods",
  "file": "Greet.java",
  "code": "public class Greet {\n    public static void greet(String name) {\n        System.out.println(\"Hi, \" + name);\n    }\n\n    public static void main(String[] args) {\n        greet();\n    }\n}\n",
  "choices": [
   "Hi, ",
   "Hi, null",
   "Compile error",
   "Nothing prints"
  ],
  "answer": 2,
  "why": "greet promises to take one String, and Java has no default parameter values, so a call with nothing in the parentheses doesn't match.",
  "line": 7,
  "trace": [],
  "terminal": "$ javac Greet.java\nGreet.java:7: error: method greet in class Greet cannot be applied to given types;\n        greet();\n        ^\n  required: String\n  found:    no arguments\n  reason: actual and formal argument lists differ in length\n1 error",
  "compiled": false
 },
 {
  "id": "w1-18",
  "idea": "overload",
  "family": "methods",
  "file": "Show.java",
  "code": "public class Show {\n    public static void show(int n) {\n        System.out.println(\"int \" + n);\n    }\n\n    public static void show(double n) {\n        System.out.println(\"double \" + n);\n    }\n\n    public static void main(String[] args) {\n        show(5);\n        show(5.0);\n    }\n}\n",
  "choices": [
   "int 5\ndouble 5.0",
   "double 5\ndouble 5.0",
   "int 5\nint 5",
   "Compile error"
  ],
  "answer": 0,
  "why": "Two methods can share a name when their parameter types differ, and Java runs the one that matches each call, where in Python the second def would replace the first.",
  "line": 11,
  "trace": [
   [
    11,
    {},
    "5 is an int, so call show(int n)"
   ],
   [
    3,
    {
     "n": "5"
    },
    "screen: int 5"
   ],
   [
    12,
    {},
    "5.0 is a double, so call show(double n)"
   ],
   [
    7,
    {
     "n": "5.0"
    },
    "screen: double 5.0"
   ]
  ],
  "terminal": "$ javac Show.java\n$ java Show\nint 5\ndouble 5.0",
  "compiled": true
 },
 {
  "id": "w1-19",
  "idea": "incr",
  "family": "arith",
  "file": "Steps.java",
  "code": "public class Steps {\n    public static void main(String[] args) {\n        int x = 3;\n        int y = x++ + 1;\n        System.out.println(x + \" \" + y);\n    }\n}\n",
  "choices": [
   "4 5",
   "4 4",
   "3 4",
   "Compile error"
  ],
  "answer": 1,
  "why": "x++ uses the old value of x (3) in the sum and adds 1 to x afterward, so y is 4 and x is 4.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "x": "3"
    },
    ""
   ],
   [
    4,
    {
     "x": "4",
     "y": "4"
    },
    "x++ gives 3 to the sum, then x becomes 4; 3 + 1 is 4"
   ],
   [
    5,
    {
     "x": "4",
     "y": "4"
    },
    ""
   ]
  ],
  "terminal": "$ javac Steps.java\n$ java Steps\n4 4",
  "compiled": true
 },
 {
  "id": "w1-20",
  "idea": "caret",
  "family": "arith",
  "file": "Power.java",
  "code": "public class Power {\n    public static void main(String[] args) {\n        int result = 2 ^ 3;\n        System.out.println(result);\n    }\n}\n",
  "choices": [
   "8",
   "1",
   "6",
   "Compile error"
  ],
  "answer": 1,
  "why": "Java has no ** operator, and ^ is exclusive or (XOR), just as it is in Python, so 2 ^ 3 combines the bits and gives 1; use Math.pow(2, 3) or a loop for powers.",
  "line": 3,
  "trace": [
   [
    3,
    {
     "result": "1"
    },
    "2 is 010 and 3 is 011 in binary; ^ keeps the bits that differ: 001"
   ],
   [
    4,
    {
     "result": "1"
    },
    ""
   ]
  ],
  "terminal": "$ javac Power.java\n$ java Power\n1",
  "compiled": true
 },
 {
  "id": "w1-21",
  "idea": "compile-run",
  "family": "compile-run",
  "file": "Greeting.java",
  "code": "public class Greeting {\n    public static void main(String[] args) {\n        System.out.println(\"Version 2\");\n    }\n}\n",
  "scenario": "You compiled Greeting.java with javac when line 3 printed \"Version 1\". Then you changed it to the code below, saved, and ran java Greeting without running javac again.",
  "choices": [
   "Version 1",
   "Version 2",
   "Compile error",
   "Error: Could not find or load main class Greeting"
  ],
  "answer": 0,
  "why": "java runs Greeting.class, and that file still holds the old Version 1 code until javac compiles your change.",
  "line": 3,
  "trace": [
   [
    3,
    {},
    "Greeting.java now says Version 2, but javac has not run since the edit"
   ],
   [
    3,
    {},
    "java Greeting runs Greeting.class, which still holds Version 1 from the earlier javac"
   ],
   [
    3,
    {},
    "screen: Version 1"
   ]
  ],
  "terminal": "$ java Greeting\nVersion 1",
  "compiled": true
 },
 {
  "id": "w1-22",
  "idea": "compile-run",
  "family": "compile-run",
  "file": "Hello.java",
  "code": "public class Greeting {\n    public static void main(String[] args) {\n        System.out.println(\"Hi\");\n    }\n}\n",
  "scenario": "This code is saved in a file named Hello.java. You compile it with javac Hello.java.",
  "choices": [
   "It compiles, and java Hello prints Hi",
   "It compiles, and java Greeting prints Hi",
   "Compile error",
   "It compiles, but java Hello crashes"
  ],
  "answer": 2,
  "why": "A public class must be saved in a file with exactly its name, so Greeting has to live in Greeting.java.",
  "line": 1,
  "trace": [],
  "terminal": "$ javac Hello.java\nHello.java:1: error: class Greeting is public, should be declared in a file named Greeting.java\npublic class Greeting {\n       ^\n1 error",
  "compiled": false
 }
];

// Generated from week3_checked.json (every round compiled and run with javac/java 21). Do not edit by hand.
window.WWJD_WEEKS = window.WWJD_WEEKS || {};
window.WWJD_WEEKS[3] = [
 {
  "id": "w3-01",
  "idea": "defaults",
  "file": "Scores.java",
  "code": "import java.util.Arrays;\n\npublic class Scores {\n    public static void main(String[] args) {\n        int[] scores = new int[4];\n        scores[1] = 7;\n        System.out.println(Arrays.toString(scores));\n    }\n}\n",
  "why": "new int[4] makes four slots that all start at 0, so only slot 1 changes; Arrays.toString prints them with commas and spaces.",
  "line": 5,
  "trace": [
   [
    5,
    {
     "scores": "->A"
    },
    "four slots, all 0",
    {
     "A": [
      "0",
      "0",
      "0",
      "0"
     ]
    }
   ],
   [
    6,
    {
     "scores": "->A"
    },
    "slot 1 becomes 7",
    {
     "A": [
      "0",
      "7",
      "0",
      "0"
     ]
    }
   ],
   [
    7,
    {
     "scores": "->A"
    },
    "screen: [0, 7, 0, 0]",
    {
     "A": [
      "0",
      "7",
      "0",
      "0"
     ]
    }
   ]
  ],
  "terminal": "$ javac Scores.java\n$ java Scores\n[0, 7, 0, 0]",
  "compiled": true,
  "mode": "typed",
  "expected": "[0, 7, 0, 0]",
  "python": "[None, 7, None, None]"
 },
 {
  "id": "w3-02",
  "idea": "defaults",
  "file": "Guests.java",
  "code": "public class Guests {\n    public static void main(String[] args) {\n        String[] names = new String[3];\n        names[0] = \"Ana\";\n        System.out.println(names[0] + \" and \" + names[1]);\n    }\n}\n",
  "why": "A new String array starts full of null, Java's version of None, and + turns null into the text null instead of failing.",
  "line": 3,
  "trace": [
   [
    3,
    {
     "names": "->A"
    },
    "three slots, all null",
    {
     "A": [
      "null",
      "null",
      "null"
     ]
    }
   ],
   [
    4,
    {
     "names": "->A"
    },
    "",
    {
     "A": [
      "\"Ana\"",
      "null",
      "null"
     ]
    }
   ],
   [
    5,
    {
     "names": "->A"
    },
    "names[1] is still null: screen: Ana and null",
    {
     "A": [
      "\"Ana\"",
      "null",
      "null"
     ]
    }
   ]
  ],
  "terminal": "$ javac Guests.java\n$ java Guests\nAna and null",
  "compiled": true,
  "mode": "typed",
  "expected": "Ana and null",
  "python": "Ana and None"
 },
 {
  "id": "w3-03",
  "idea": "length",
  "file": "Count.java",
  "code": "public class Count {\n    public static void main(String[] args) {\n        int[] nums = {4, 8, 15};\n        System.out.println(nums.length());\n    }\n}\n",
  "why": "An array's size is nums.length with no parentheses; length() with parentheses is the String method.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac Count.java\nCount.java:4: error: cannot find symbol\n        System.out.println(nums.length());\n                               ^\n  symbol:   method length()\n  location: variable nums of type int[]\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR"
 },
 {
  "id": "w3-04",
  "idea": "length",
  "file": "Words.java",
  "code": "public class Words {\n    public static void main(String[] args) {\n        String[] words = {\"hi\", \"there\"};\n        System.out.println(words.length + words[1].length());\n    }\n}\n",
  "why": "words.length is how many Strings the array holds (2), and words[1].length() is how many letters \"there\" has (5).",
  "line": 4,
  "trace": [
   [
    3,
    {
     "words": "->A"
    },
    "",
    {
     "A": [
      "\"hi\"",
      "\"there\""
     ]
    }
   ],
   [
    4,
    {
     "words": "->A"
    },
    "2 + 5 is 7: screen: 7",
    {
     "A": [
      "\"hi\"",
      "\"there\""
     ]
    }
   ]
  ],
  "terminal": "$ javac Words.java\n$ java Words\n7",
  "compiled": true,
  "mode": "typed",
  "expected": "7"
 },
 {
  "id": "w3-05",
  "idea": "fixedsize",
  "file": "Grow.java",
  "code": "public class Grow {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        nums.append(4);\n        System.out.println(nums.length);\n    }\n}\n",
  "why": "A Java array's length is fixed when it is made, and arrays have no append; ArrayList, which can grow, comes in Unit 2.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac Grow.java\nGrow.java:4: error: cannot find symbol\n        nums.append(4);\n            ^\n  symbol:   method append(int)\n  location: variable nums of type int[]\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "python": "4"
 },
 {
  "id": "w3-06",
  "idea": "fixedsize",
  "file": "Mixed.java",
  "code": "public class Mixed {\n    public static void main(String[] args) {\n        int[] row = {1, \"two\", 3};\n        System.out.println(row[1]);\n    }\n}\n",
  "why": "Every element of an int[] must be an int, so \"two\" can't go in; a Python list can mix types, a Java array can't.",
  "line": 3,
  "trace": [],
  "terminal": "$ javac Mixed.java\nMixed.java:3: error: incompatible types: String cannot be converted to int\n        int[] row = {1, \"two\", 3};\n                        ^\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "python": "two"
 },
 {
  "id": "w3-07",
  "idea": "bounds",
  "file": "AddFour.java",
  "code": "public class AddFour {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        nums[3] = 4;\n        System.out.println(nums[3]);\n    }\n}\n",
  "why": "nums has slots 0 to 2 and can't grow, so nums[3] is out of bounds; javac can't tell, so it crashes when it runs.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "nums": "->A"
    },
    "valid indexes are 0, 1, 2",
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
     "nums": "->A"
    },
    "there is no slot 3, so Java stops with an exception",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac AddFour.java\n$ java AddFour\nException in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3\n\tat AddFour.main(AddFour.java:4)",
  "compiled": true,
  "mode": "typed",
  "expected": "CRASH"
 },
 {
  "id": "w3-08",
  "idea": "bounds",
  "file": "Temps.java",
  "code": "public class Temps {\n    public static void main(String[] args) {\n        int[] temps = {61, 64, 70};\n        System.out.println(temps[-1]);\n    }\n}\n",
  "why": "Java has no negative indexes, so temps[-1] crashes; the last element is temps[temps.length - 1].",
  "line": 4,
  "trace": [
   [
    3,
    {
     "temps": "->A"
    },
    "valid indexes are 0, 1, 2",
    {
     "A": [
      "61",
      "64",
      "70"
     ]
    }
   ],
   [
    4,
    {
     "temps": "->A"
    },
    "-1 is not a valid index, so Java stops with an exception",
    {
     "A": [
      "61",
      "64",
      "70"
     ]
    }
   ]
  ],
  "terminal": "$ javac Temps.java\n$ java Temps\nException in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index -1 out of bounds for length 3\n\tat Temps.main(Temps.java:4)",
  "compiled": true,
  "mode": "typed",
  "expected": "CRASH",
  "python": "70"
 },
 {
  "id": "w3-09",
  "idea": "bounds",
  "file": "Latest.java",
  "code": "public class Latest {\n    public static void main(String[] args) {\n        int[] temps = {61, 64, 70};\n        System.out.println(\"Latest: \" + temps[temps.length - 1]);\n    }\n}\n",
  "why": "temps.length is 3, so temps.length - 1 is 2, the last valid index.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "temps": "->A"
    },
    "",
    {
     "A": [
      "61",
      "64",
      "70"
     ]
    }
   ],
   [
    4,
    {
     "temps": "->A"
    },
    "3 - 1 is 2, and temps[2] is 70: screen: Latest: 70",
    {
     "A": [
      "61",
      "64",
      "70"
     ]
    }
   ]
  ],
  "terminal": "$ javac Latest.java\n$ java Latest\nLatest: 70",
  "compiled": true,
  "mode": "typed",
  "expected": "Latest: 70"
 },
 {
  "id": "w3-10",
  "idea": "printarr",
  "file": "Show.java",
  "code": "public class Show {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        System.out.println(nums);\n    }\n}\n",
  "why": "println of an array prints its type code [I and a number for where it lives, not its contents; use Arrays.toString(nums).",
  "line": 4,
  "trace": [
   [
    3,
    {
     "nums": "->A"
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
     "nums": "->A"
    },
    "prints the reference, not the numbers: screen: [I@ and a hex number",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Show.java\n$ java Show\n[I@2a139a55",
  "compiled": true,
  "mode": "typed",
  "expected": "[I@2a139a55",
  "accept": "^\\[I@[0-9a-f]+$",
  "python": "[1, 2, 3]",
  "note": "The part after @ changes from run to run, so any [I@ followed by letters and digits counts."
 },
 {
  "id": "w3-11",
  "idea": "printarr",
  "file": "ShowAll.java",
  "code": "public class ShowAll {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3};\n        System.out.println(Arrays.toString(nums));\n    }\n}\n",
  "why": "Arrays lives in java.util, so the file needs import java.util.Arrays; at the top, the way Python needs an import.",
  "line": 4,
  "trace": [],
  "terminal": "$ javac ShowAll.java\nShowAll.java:4: error: cannot find symbol\n        System.out.println(Arrays.toString(nums));\n                           ^\n  symbol:   variable Arrays\n  location: class ShowAll\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "python": "[1, 2, 3]"
 },
 {
  "id": "w3-12",
  "idea": "maxstart",
  "file": "Warmest.java",
  "code": "public class Warmest {\n    public static void main(String[] args) {\n        int[] temps = {-5, -2, -9};\n        int max = 0;\n        for (int t : temps) {\n            if (t > max) {\n                max = t;\n            }\n        }\n        System.out.println(\"Warmest: \" + max);\n    }\n}\n",
  "why": "No temperature is above 0, so max never changes; start max at temps[0] instead.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "temps": "->A"
    },
    "",
    {
     "A": [
      "-5",
      "-2",
      "-9"
     ]
    }
   ],
   [
    4,
    {
     "temps": "->A",
     "max": "0"
    },
    "",
    {
     "A": [
      "-5",
      "-2",
      "-9"
     ]
    }
   ],
   [
    6,
    {
     "temps": "->A",
     "max": "0",
     "t": "-5"
    },
    "-5 > 0 is false",
    {
     "A": [
      "-5",
      "-2",
      "-9"
     ]
    }
   ],
   [
    6,
    {
     "temps": "->A",
     "max": "0",
     "t": "-2"
    },
    "-2 > 0 is false",
    {
     "A": [
      "-5",
      "-2",
      "-9"
     ]
    }
   ],
   [
    6,
    {
     "temps": "->A",
     "max": "0",
     "t": "-9"
    },
    "-9 > 0 is false",
    {
     "A": [
      "-5",
      "-2",
      "-9"
     ]
    }
   ],
   [
    10,
    {
     "temps": "->A",
     "max": "0"
    },
    "screen: Warmest: 0",
    {
     "A": [
      "-5",
      "-2",
      "-9"
     ]
    }
   ]
  ],
  "terminal": "$ javac Warmest.java\n$ java Warmest\nWarmest: 0",
  "compiled": true,
  "mode": "typed",
  "expected": "Warmest: 0"
 },
 {
  "id": "w3-13",
  "idea": "foreach",
  "file": "Wipe.java",
  "code": "import java.util.Arrays;\n\npublic class Wipe {\n    public static void main(String[] args) {\n        int[] nums = {3, 1, 4};\n        for (int x : nums) {\n            x = 0;\n        }\n        System.out.println(Arrays.toString(nums));\n    }\n}\n",
  "why": "The loop variable x is a copy of each element, so setting it to 0 leaves the array alone; use an index loop, nums[i] = 0, to change it.",
  "line": 7,
  "trace": [
   [
    5,
    {
     "nums": "->A"
    },
    "",
    {
     "A": [
      "3",
      "1",
      "4"
     ]
    }
   ],
   [
    7,
    {
     "nums": "->A",
     "x": "0"
    },
    "x was a copy of 3; only the copy changes",
    {
     "A": [
      "3",
      "1",
      "4"
     ]
    }
   ],
   [
    7,
    {
     "nums": "->A",
     "x": "0"
    },
    "x was a copy of 1",
    {
     "A": [
      "3",
      "1",
      "4"
     ]
    }
   ],
   [
    7,
    {
     "nums": "->A",
     "x": "0"
    },
    "x was a copy of 4",
    {
     "A": [
      "3",
      "1",
      "4"
     ]
    }
   ],
   [
    9,
    {
     "nums": "->A"
    },
    "screen: [3, 1, 4]",
    {
     "A": [
      "3",
      "1",
      "4"
     ]
    }
   ]
  ],
  "terminal": "$ javac Wipe.java\n$ java Wipe\n[3, 1, 4]",
  "compiled": true,
  "mode": "typed",
  "expected": "[3, 1, 4]",
  "python": "[0, 0, 0]",
  "habit": "common"
 },
 {
  "id": "w3-14",
  "idea": "alias",
  "file": "Alias.java",
  "code": "public class Alias {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = a;\n        b[0] = 9;\n        System.out.println(a[0]);\n    }\n}\n",
  "why": "b = a copies the reference, not the array, so a and b are two names for one array.",
  "line": 4,
  "trace": [
   [
    3,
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
     "a": "->A",
     "b": "->A"
    },
    "b points at the same array as a",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    5,
    {
     "a": "->A",
     "b": "->A"
    },
    "changes the one array both names share",
    {
     "A": [
      "9",
      "2",
      "3"
     ]
    }
   ],
   [
    6,
    {
     "a": "->A",
     "b": "->A"
    },
    "screen: 9",
    {
     "A": [
      "9",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Alias.java\n$ java Alias\n9",
  "compiled": true,
  "mode": "typed",
  "expected": "9"
 },
 {
  "id": "w3-15",
  "idea": "copy",
  "file": "Copy.java",
  "code": "public class Copy {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] copy = new int[a.length];\n        for (int i = 0; i < a.length; i++) {\n            copy[i] = a[i];\n        }\n        copy[0] = 9;\n        System.out.println(a[0] + \" \" + copy[0]);\n    }\n}\n",
  "why": "new int[a.length] makes a second array and the loop copies each number into it, so changing copy leaves a alone.",
  "line": 4,
  "trace": [
   [
    3,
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
     "a": "->A",
     "copy": "->B"
    },
    "a second array of 3 zeros",
    {
     "A": [
      "1",
      "2",
      "3"
     ],
     "B": [
      "0",
      "0",
      "0"
     ]
    }
   ],
   [
    6,
    {
     "a": "->A",
     "copy": "->B"
    },
    "after the loop, B holds the same numbers",
    {
     "A": [
      "1",
      "2",
      "3"
     ],
     "B": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    8,
    {
     "a": "->A",
     "copy": "->B"
    },
    "only B changes",
    {
     "A": [
      "1",
      "2",
      "3"
     ],
     "B": [
      "9",
      "2",
      "3"
     ]
    }
   ],
   [
    9,
    {
     "a": "->A",
     "copy": "->B"
    },
    "screen: 1 9",
    {
     "A": [
      "1",
      "2",
      "3"
     ],
     "B": [
      "9",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Copy.java\n$ java Copy\n1 9",
  "compiled": true,
  "mode": "typed",
  "expected": "1 9"
 },
 {
  "id": "w3-16",
  "idea": "arrayeq",
  "file": "Same.java",
  "code": "public class Same {\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        int[] b = {1, 2};\n        int[] c = a;\n        System.out.println(a == b);\n        System.out.println(a == c);\n    }\n}\n",
  "why": "== on arrays asks whether two names point at the same array: b is a second array with the same numbers, but c is a itself; Arrays.equals(a, b) compares contents.",
  "line": 6,
  "trace": [
   [
    3,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "1",
      "2"
     ]
    }
   ],
   [
    4,
    {
     "a": "->A",
     "b": "->B"
    },
    "a second array with the same numbers",
    {
     "A": [
      "1",
      "2"
     ],
     "B": [
      "1",
      "2"
     ]
    }
   ],
   [
    5,
    {
     "a": "->A",
     "b": "->B",
     "c": "->A"
    },
    "c points at a's array",
    {
     "A": [
      "1",
      "2"
     ],
     "B": [
      "1",
      "2"
     ]
    }
   ],
   [
    6,
    {
     "a": "->A",
     "b": "->B",
     "c": "->A"
    },
    "different arrays: screen: false",
    {
     "A": [
      "1",
      "2"
     ],
     "B": [
      "1",
      "2"
     ]
    }
   ],
   [
    7,
    {
     "a": "->A",
     "b": "->B",
     "c": "->A"
    },
    "same array: screen: true",
    {
     "A": [
      "1",
      "2"
     ],
     "B": [
      "1",
      "2"
     ]
    }
   ]
  ],
  "terminal": "$ javac Same.java\n$ java Same\nfalse\ntrue",
  "compiled": true,
  "mode": "typed",
  "expected": "false\ntrue",
  "python": "True\nTrue"
 },
 {
  "id": "w3-17",
  "idea": "passarr",
  "file": "DoubleFirst.java",
  "code": "public class DoubleFirst {\n    public static void doubleFirst(int[] arr) {\n        arr[0] = arr[0] * 2;\n    }\n\n    public static void main(String[] args) {\n        int[] n = {5, 6};\n        doubleFirst(n);\n        System.out.println(n[0]);\n    }\n}\n",
  "why": "The method gets a copy of the reference, which still points at main's array, so the change shows up in main.",
  "line": 3,
  "trace": [
   [
    7,
    {
     "n": "->A"
    },
    "",
    {
     "A": [
      "5",
      "6"
     ]
    }
   ],
   [
    8,
    {
     "n": "->A"
    },
    "call doubleFirst with a copy of the reference",
    {
     "A": [
      "5",
      "6"
     ]
    }
   ],
   [
    3,
    {
     "arr": "->A"
    },
    "arr points at main's array",
    {
     "A": [
      "10",
      "6"
     ]
    }
   ],
   [
    9,
    {
     "n": "->A"
    },
    "back in main: screen: 10",
    {
     "A": [
      "10",
      "6"
     ]
    }
   ]
  ],
  "terminal": "$ javac DoubleFirst.java\n$ java DoubleFirst\n10",
  "compiled": true,
  "mode": "typed",
  "expected": "10"
 },
 {
  "id": "w3-18",
  "idea": "reassign",
  "file": "Reset.java",
  "code": "import java.util.Arrays;\n\npublic class Reset {\n    public static void reset(int[] arr) {\n        arr = new int[2];\n    }\n\n    public static void main(String[] args) {\n        int[] n = {5, 6};\n        reset(n);\n        System.out.println(Arrays.toString(n));\n    }\n}\n",
  "why": "arr = new int[2] points only the method's copy of the reference at a new array; main's n still points at the old one.",
  "line": 5,
  "trace": [
   [
    9,
    {
     "n": "->A"
    },
    "",
    {
     "A": [
      "5",
      "6"
     ]
    }
   ],
   [
    10,
    {
     "n": "->A"
    },
    "call reset with a copy of the reference",
    {
     "A": [
      "5",
      "6"
     ]
    }
   ],
   [
    5,
    {
     "arr": "->B"
    },
    "arr now points at a new array; n is untouched",
    {
     "A": [
      "5",
      "6"
     ],
     "B": [
      "0",
      "0"
     ]
    }
   ],
   [
    11,
    {
     "n": "->A"
    },
    "back in main: screen: [5, 6]",
    {
     "A": [
      "5",
      "6"
     ]
    }
   ]
  ],
  "terminal": "$ javac Reset.java\n$ java Reset\n[5, 6]",
  "compiled": true,
  "mode": "typed",
  "expected": "[5, 6]",
  "python": "[0, 0]",
  "habit": "common"
 },
 {
  "id": "w3-19",
  "idea": "passint",
  "file": "Counter.java",
  "code": "public class Counter {\n    public static void addOne(int count) {\n        count = count + 1;\n    }\n\n    public static void main(String[] args) {\n        int count = 3;\n        addOne(count);\n        System.out.println(count);\n    }\n}\n",
  "why": "An int argument is copied into the parameter, so the method changes its own copy; have it return the new value and write count = addOne(count);.",
  "line": 3,
  "trace": [
   [
    7,
    {
     "count": "3"
    },
    "",
    {}
   ],
   [
    8,
    {
     "count": "3"
    },
    "call addOne with a copy of 3",
    {}
   ],
   [
    3,
    {
     "count (in addOne)": "4"
    },
    "only addOne's copy changes",
    {}
   ],
   [
    9,
    {
     "count": "3"
    },
    "back in main: screen: 3",
    {}
   ]
  ],
  "terminal": "$ javac Counter.java\n$ java Counter\n3",
  "compiled": true,
  "mode": "typed",
  "expected": "3",
  "python": "4",
  "habit": "common"
 },
 {
  "id": "w3-20",
  "idea": "returnarr",
  "file": "Bigger.java",
  "code": "public class Bigger {\n    public static int[] grow(int[] arr) {\n        int[] bigger = new int[arr.length + 1];\n        for (int i = 0; i < arr.length; i++) {\n            bigger[i] = arr[i];\n        }\n        return bigger;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        grow(a);\n        System.out.println(a.length);\n    }\n}\n",
  "why": "grow builds a new, longer array and returns it, but main never catches it; a = grow(a); would keep it.",
  "line": 12,
  "trace": [
   [
    11,
    {
     "a": "->A"
    },
    "",
    {
     "A": [
      "1",
      "2"
     ]
    }
   ],
   [
    12,
    {
     "a": "->A"
    },
    "call grow",
    {
     "A": [
      "1",
      "2"
     ]
    }
   ],
   [
    3,
    {
     "arr": "->A",
     "bigger": "->B"
    },
    "a new array of 3 zeros",
    {
     "A": [
      "1",
      "2"
     ],
     "B": [
      "0",
      "0",
      "0"
     ]
    }
   ],
   [
    7,
    {
     "arr": "->A",
     "bigger": "->B"
    },
    "after the loop B is 1, 2, 0; it is handed back",
    {
     "A": [
      "1",
      "2"
     ],
     "B": [
      "1",
      "2",
      "0"
     ]
    }
   ],
   [
    13,
    {
     "a": "->A"
    },
    "main ignored the returned array: screen: 2",
    {
     "A": [
      "1",
      "2"
     ]
    }
   ]
  ],
  "terminal": "$ javac Bigger.java\n$ java Bigger\n2",
  "compiled": true,
  "mode": "typed",
  "expected": "2",
  "python": "3",
  "habit": "common"
 },
 {
  "id": "w3-21",
  "idea": "reassign",
  "file": "Mix.java",
  "code": "import java.util.Arrays;\n\npublic class Mix {\n    public static void mix(int[] arr) {\n        arr[0] = 100;\n        arr = new int[3];\n        arr[1] = 200;\n    }\n\n    public static void main(String[] args) {\n        int[] d = {1, 2, 3};\n        mix(d);\n        System.out.println(Arrays.toString(d));\n    }\n}\n",
  "why": "arr[0] = 100 changes main's array, then arr points at a new array, so arr[1] = 200 changes only that new one.",
  "line": 6,
  "trace": [
   [
    11,
    {
     "d": "->A"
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
    12,
    {
     "d": "->A"
    },
    "call mix with a copy of the reference",
    {
     "A": [
      "1",
      "2",
      "3"
     ]
    }
   ],
   [
    5,
    {
     "arr": "->A"
    },
    "changes main's array",
    {
     "A": [
      "100",
      "2",
      "3"
     ]
    }
   ],
   [
    6,
    {
     "arr": "->B"
    },
    "arr now points at a new array",
    {
     "A": [
      "100",
      "2",
      "3"
     ],
     "B": [
      "0",
      "0",
      "0"
     ]
    }
   ],
   [
    7,
    {
     "arr": "->B"
    },
    "changes only the new array",
    {
     "A": [
      "100",
      "2",
      "3"
     ],
     "B": [
      "0",
      "200",
      "0"
     ]
    }
   ],
   [
    13,
    {
     "d": "->A"
    },
    "back in main: screen: [100, 2, 3]",
    {
     "A": [
      "100",
      "2",
      "3"
     ]
    }
   ]
  ],
  "terminal": "$ javac Mix.java\n$ java Mix\n[100, 2, 3]",
  "compiled": true,
  "mode": "typed",
  "expected": "[100, 2, 3]",
  "python": "[100, 200, 3]",
  "habit": "common"
 },
 {
  "id": "w3-22",
  "idea": "nullarr",
  "file": "Empty.java",
  "code": "public class Empty {\n    public static void main(String[] args) {\n        int[] data = null;\n        System.out.println(data.length);\n    }\n}\n",
  "why": "null means data points at no array at all, so asking for data.length crashes with a NullPointerException, much like asking None for something in Python.",
  "line": 4,
  "trace": [
   [
    3,
    {
     "data": "null"
    },
    "data points at no array",
    {}
   ],
   [
    4,
    {
     "data": "null"
    },
    "there is no array to ask, so Java stops with an exception",
    {}
   ]
  ],
  "terminal": "$ javac Empty.java\n$ java Empty\nException in thread \"main\" java.lang.NullPointerException: Cannot read the array length because \"<local1>\" is null\n\tat Empty.main(Empty.java:4)",
  "compiled": true,
  "mode": "typed",
  "expected": "CRASH",
  "note": "Your editor may show \"data\" in place of \"<local1>\": plain javac leaves variable names out of the class file unless you compile with -g."
 },
 {
  "id": "w3-23",
  "idea": "traces",
  "file": "LastScore.java",
  "code": "public class LastScore {\n    public static int lastScore(int[] scores) {\n        return scores[scores.length];\n    }\n\n    public static void main(String[] args) {\n        int[] scores = {88, 92, 75};\n        System.out.println(\"Last: \" + lastScore(scores));\n    }\n}\n",
  "why": "Java lists the most recent call first, so the top at line, LastScore.java:3, is where it broke; Python's traceback puts that line at the bottom.",
  "line": 3,
  "trace": [],
  "terminal": "$ javac LastScore.java\n$ java LastScore\nException in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3\n\tat LastScore.lastScore(LastScore.java:3)\n\tat LastScore.main(LastScore.java:8)",
  "compiled": true,
  "mode": "typed",
  "expected": "3",
  "python": "8",
  "python_note": "Python prints the most recent call last, at the bottom; Java prints it first.",
  "ask": "It crashed with the message below. Type the line number where the bad index was used (number only).",
  "show_first": true,
  "numeric": true
 },
 {
  "id": "w3-24",
  "idea": "traces",
  "file": "Total.java",
  "code": "public class Total {\n    public static void main(String[] args) {\n        int[] nums = {4, 8, 15, 16};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println(sum);\n    }\n}\n",
  "why": "The message names the bad index: i reached 4, which equals nums.length. Java points at line 6, where nums[i] is used, but the bug is the test on line 5, which should be i < nums.length.",
  "line": 5,
  "trace": [
   [
    3,
    {
     "nums": "->A"
    },
    "valid indexes are 0 to 3",
    {
     "A": [
      "4",
      "8",
      "15",
      "16"
     ]
    }
   ],
   [
    6,
    {
     "nums": "->A",
     "sum": "43",
     "i": "3"
    },
    "after i = 3, sum is 43",
    {
     "A": [
      "4",
      "8",
      "15",
      "16"
     ]
    }
   ],
   [
    5,
    {
     "nums": "->A",
     "sum": "43",
     "i": "4"
    },
    "4 <= 4 is true, so the loop runs again",
    {
     "A": [
      "4",
      "8",
      "15",
      "16"
     ]
    }
   ],
   [
    6,
    {
     "nums": "->A",
     "sum": "43",
     "i": "4"
    },
    "nums[4] does not exist: crash",
    {
     "A": [
      "4",
      "8",
      "15",
      "16"
     ]
    }
   ]
  ],
  "terminal": "$ javac Total.java\n$ java Total\nException in thread \"main\" java.lang.ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4\n\tat Total.main(Total.java:6)",
  "compiled": true,
  "mode": "typed",
  "expected": "4",
  "ask": "It crashed with the message below. Type the value i had when it crashed (number only).",
  "show_first": true,
  "numeric": true
 }
];

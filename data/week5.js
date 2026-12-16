// Generated from week5_checked.json (every round compiled and run with javac/java 21). Do not edit by hand.
window.WWJD_WEEKS = window.WWJD_WEEKS || {};
window.WWJD_WEEKS[5] = [
 {
  "id": "w5-01",
  "idea": "chain",
  "file": "Bulb.java",
  "code": "public class Bulb {\n    private int watts;\n\n    public Bulb() {\n        this(60);\n        System.out.println(\"no-arg done\");\n    }\n\n    public Bulb(int watts) {\n        this.watts = watts;\n        System.out.println(\"set \" + watts);\n    }\n\n    public static void main(String[] args) {\n        Bulb desk = new Bulb();\n        System.out.println(desk.watts);\n    }\n}\n",
  "why": "this(60) hands the work to the other constructor right away, so Bulb(int) prints first. Only when it finishes does Bulb() carry on to its own println.",
  "line": 5,
  "trace": [
   [
    15,
    {},
    "no arguments, so Java runs Bulb()",
    {}
   ],
   [
    5,
    {
     "this": "->A"
    },
    "first line of Bulb(): run Bulb(int) with 60",
    {
     "A": {
      "cls": "Bulb",
      "f": {
       "watts": "0"
      }
     }
    }
   ],
   [
    10,
    {
     "this": "->A",
     "watts": "60"
    },
    "the field gets the parameter's 60",
    {
     "A": {
      "cls": "Bulb",
      "f": {
       "watts": "60"
      }
     }
    }
   ],
   [
    11,
    {
     "this": "->A",
     "watts": "60"
    },
    "screen: set 60",
    {
     "A": {
      "cls": "Bulb",
      "f": {
       "watts": "60"
      }
     }
    }
   ],
   [
    6,
    {
     "this": "->A"
    },
    "back in Bulb() after this(60): screen: no-arg done",
    {
     "A": {
      "cls": "Bulb",
      "f": {
       "watts": "60"
      }
     }
    }
   ],
   [
    16,
    {
     "desk": "->A"
    },
    "screen: 60",
    {
     "A": {
      "cls": "Bulb",
      "f": {
       "watts": "60"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Bulb.java\n$ java Bulb\nset 60\nno-arg done\n60",
  "compiled": true,
  "mode": "typed",
  "expected": "set 60\nno-arg done\n60",
  "files": [
   {
    "name": "Bulb.java",
    "lines": 18
   }
  ],
  "python": "no-arg done\nset 60\n60",
  "habit": "common"
 },
 {
  "id": "w5-02",
  "idea": "fielddefaults",
  "file": "Plant.java",
  "code": "public class Plant {\n    private String name;\n    private int height;\n    private double water;\n    private boolean potted;\n\n    public static void main(String[] args) {\n        Plant p = new Plant();\n        System.out.println(p.name + \" \" + p.height);\n        System.out.println(p.water + \" \" + p.potted);\n    }\n}\n",
  "why": "Fields start with default values: null for a String, 0 for an int, 0.0 for a double, false for a boolean. Plant has no constructor, so Java supplies an empty one. In Python, reading an attribute that was never set crashes. main is inside Plant, so it can read Plant's private fields.",
  "line": 8,
  "trace": [
   [
    8,
    {
     "p": "->A"
    },
    "no constructor written, so Java's empty one runs; every field gets its default",
    {
     "A": {
      "cls": "Plant",
      "f": {
       "name": "null",
       "height": "0",
       "water": "0.0",
       "potted": "false"
      }
     }
    }
   ],
   [
    9,
    {
     "p": "->A"
    },
    "screen: null 0",
    {
     "A": {
      "cls": "Plant",
      "f": {
       "name": "null",
       "height": "0",
       "water": "0.0",
       "potted": "false"
      }
     }
    }
   ],
   [
    10,
    {
     "p": "->A"
    },
    "screen: 0.0 false",
    {
     "A": {
      "cls": "Plant",
      "f": {
       "name": "null",
       "height": "0",
       "water": "0.0",
       "potted": "false"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Plant.java\n$ java Plant\nnull 0\n0.0 false",
  "compiled": true,
  "mode": "typed",
  "expected": "null 0\n0.0 false",
  "files": [
   {
    "name": "Plant.java",
    "lines": 12
   }
  ],
  "python": "CRASH"
 },
 {
  "id": "w5-03",
  "idea": "initorder",
  "file": "Kettle.java",
  "code": "public class Kettle {\n    private int level = 5;\n\n    public Kettle() {\n        System.out.println(level);\n        level = 1;\n    }\n\n    public static void main(String[] args) {\n        Kettle k = new Kettle();\n        System.out.println(k.level);\n    }\n}\n",
  "why": "A field's starting value (= 5) is set before the constructor's body runs, so the constructor sees 5. Then it changes level to 1. main is inside Kettle, so it can read Kettle's private fields.",
  "line": 2,
  "trace": [
   [
    10,
    {},
    "a new Kettle is made",
    {}
   ],
   [
    2,
    {
     "this": "->A"
    },
    "field starting values run first",
    {
     "A": {
      "cls": "Kettle",
      "f": {
       "level": "5"
      }
     }
    }
   ],
   [
    5,
    {
     "this": "->A"
    },
    "screen: 5",
    {
     "A": {
      "cls": "Kettle",
      "f": {
       "level": "5"
      }
     }
    }
   ],
   [
    6,
    {
     "this": "->A"
    },
    "",
    {
     "A": {
      "cls": "Kettle",
      "f": {
       "level": "1"
      }
     }
    }
   ],
   [
    11,
    {
     "k": "->A"
    },
    "screen: 1",
    {
     "A": {
      "cls": "Kettle",
      "f": {
       "level": "1"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Kettle.java\n$ java Kettle\n5\n1",
  "compiled": true,
  "mode": "typed",
  "expected": "5\n1",
  "files": [
   {
    "name": "Kettle.java",
    "lines": 13
   }
  ],
  "python": "0\n1",
  "habit": "common"
 },
 {
  "id": "w5-04",
  "idea": "overload",
  "file": "Bin.java",
  "code": "public class Bin {\n    private String label;\n\n    public Bin(int size) {\n        label = \"int \" + size;\n    }\n\n    public Bin(double size) {\n        label = \"double \" + size;\n    }\n\n    public static void main(String[] args) {\n        Bin a = new Bin(7 / 2);\n        Bin b = new Bin(7 / 2.0);\n        System.out.println(a.label);\n        System.out.println(b.label);\n    }\n}\n",
  "why": "7 / 2 is int division, so it is the int 3, and Java picks the constructor that takes an int. 7 / 2.0 is the double 3.5, so the other constructor runs. Python's / would give 3.5 both times.",
  "line": 13,
  "trace": [
   [
    13,
    {
     "a": "->A"
    },
    "7 / 2 is the int 3, so Bin(int) runs",
    {
     "A": {
      "cls": "Bin",
      "f": {
       "label": "\"int 3\""
      }
     }
    }
   ],
   [
    14,
    {
     "a": "->A",
     "b": "->B"
    },
    "7 / 2.0 is the double 3.5, so Bin(double) runs",
    {
     "A": {
      "cls": "Bin",
      "f": {
       "label": "\"int 3\""
      }
     },
     "B": {
      "cls": "Bin",
      "f": {
       "label": "\"double 3.5\""
      }
     }
    }
   ],
   [
    15,
    {
     "a": "->A",
     "b": "->B"
    },
    "screen: int 3",
    {
     "A": {
      "cls": "Bin",
      "f": {
       "label": "\"int 3\""
      }
     },
     "B": {
      "cls": "Bin",
      "f": {
       "label": "\"double 3.5\""
      }
     }
    }
   ],
   [
    16,
    {
     "a": "->A",
     "b": "->B"
    },
    "screen: double 3.5",
    {
     "A": {
      "cls": "Bin",
      "f": {
       "label": "\"int 3\""
      }
     },
     "B": {
      "cls": "Bin",
      "f": {
       "label": "\"double 3.5\""
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Bin.java\n$ java Bin\nint 3\ndouble 3.5",
  "compiled": true,
  "mode": "typed",
  "expected": "int 3\ndouble 3.5",
  "files": [
   {
    "name": "Bin.java",
    "lines": 18
   }
  ],
  "python": "double 3.5\ndouble 3.5"
 },
 {
  "id": "w5-05",
  "idea": "new",
  "file": "Dog.java",
  "code": "public class Dog {\n    private String name;\n\n    public Dog(String name) {\n        this.name = name;\n    }\n\n    public static void main(String[] args) {\n        Dog d = Dog(\"Rex\");\n        System.out.println(d.name);\n    }\n}\n",
  "why": "Java makes an object only with new: new Dog(\"Rex\"). Without new, javac looks for a method called Dog and finds none. Python makes objects by calling the class name.",
  "line": 9,
  "trace": [
   [
    9,
    {},
    "no new, so javac looks for a method named Dog: cannot find symbol",
    {}
   ]
  ],
  "terminal": "$ javac Dog.java\nDog.java:9: error: cannot find symbol\n        Dog d = Dog(\"Rex\");\n                ^\n  symbol:   method Dog(String)\n  location: class Dog\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "files": [
   {
    "name": "Dog.java",
    "lines": 12
   }
  ],
  "python": "Rex"
 },
 {
  "id": "w5-06",
  "idea": "declarefields",
  "file": "Lantern.java",
  "code": "public class Lantern {\n    public Lantern(int hours) {\n        this.hours = hours;\n    }\n\n    public static void main(String[] args) {\n        Lantern l = new Lantern(8);\n        System.out.println(l.hours);\n    }\n}\n",
  "why": "A Java class has to declare its fields up top, like private int hours;. Assigning this.hours does not create one. In Python, self.hours = hours makes the attribute on the spot.",
  "line": 3,
  "trace": [
   [
    3,
    {},
    "Lantern declares no field called hours: cannot find symbol",
    {}
   ]
  ],
  "terminal": "$ javac Lantern.java\nLantern.java:3: error: cannot find symbol\n        this.hours = hours;\n            ^\n  symbol: variable hours\nLantern.java:8: error: cannot find symbol\n        System.out.println(l.hours);\n                            ^\n  symbol:   variable hours\n  location: variable l of type Lantern\n2 errors",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "files": [
   {
    "name": "Lantern.java",
    "lines": 10
   }
  ],
  "python": "8"
 },
 {
  "id": "w5-07",
  "idea": "static",
  "file": "Voucher.java",
  "code": "public class Voucher {\n    private static int next = 100;\n    private int id;\n\n    public Voucher() {\n        id = next++;\n    }\n\n    public static void main(String[] args) {\n        Voucher a = new Voucher();\n        Voucher b = new Voucher();\n        Voucher c = new Voucher();\n        System.out.println(a.id + \" \" + c.id + \" \" + next);\n    }\n}\n",
  "why": "There is one next for the whole class. next++ hands over the old value and then adds 1, so the vouchers get 100, 101 and 102, and next ends at 103.",
  "line": 6,
  "trace": [
   [
    2,
    {},
    "one shared next, before any Voucher exists",
    {
     "Voucher": {
      "cls": "Voucher",
      "static": true,
      "f": {
       "next": "100"
      }
     }
    }
   ],
   [
    10,
    {
     "a": "->A"
    },
    "a gets 100; next becomes 101",
    {
     "Voucher": {
      "cls": "Voucher",
      "static": true,
      "f": {
       "next": "101"
      }
     },
     "A": {
      "cls": "Voucher",
      "f": {
       "id": "100"
      }
     }
    }
   ],
   [
    11,
    {
     "a": "->A",
     "b": "->B"
    },
    "b gets 101; next becomes 102",
    {
     "Voucher": {
      "cls": "Voucher",
      "static": true,
      "f": {
       "next": "102"
      }
     },
     "A": {
      "cls": "Voucher",
      "f": {
       "id": "100"
      }
     },
     "B": {
      "cls": "Voucher",
      "f": {
       "id": "101"
      }
     }
    }
   ],
   [
    12,
    {
     "a": "->A",
     "b": "->B",
     "c": "->C"
    },
    "c gets 102; next becomes 103",
    {
     "Voucher": {
      "cls": "Voucher",
      "static": true,
      "f": {
       "next": "103"
      }
     },
     "A": {
      "cls": "Voucher",
      "f": {
       "id": "100"
      }
     },
     "B": {
      "cls": "Voucher",
      "f": {
       "id": "101"
      }
     },
     "C": {
      "cls": "Voucher",
      "f": {
       "id": "102"
      }
     }
    }
   ],
   [
    13,
    {
     "a": "->A",
     "b": "->B",
     "c": "->C"
    },
    "screen: 100 102 103",
    {
     "Voucher": {
      "cls": "Voucher",
      "static": true,
      "f": {
       "next": "103"
      }
     },
     "A": {
      "cls": "Voucher",
      "f": {
       "id": "100"
      }
     },
     "B": {
      "cls": "Voucher",
      "f": {
       "id": "101"
      }
     },
     "C": {
      "cls": "Voucher",
      "f": {
       "id": "102"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Voucher.java\n$ java Voucher\n100 102 103",
  "compiled": true,
  "mode": "typed",
  "expected": "100 102 103",
  "files": [
   {
    "name": "Voucher.java",
    "lines": 15
   }
  ],
  "python": "101 103 103",
  "habit": "common"
 },
 {
  "id": "w5-08",
  "idea": "staticctx",
  "file": "Shelf.java",
  "code": "public class Shelf {\n    private int books;\n    private static int shelves = 0;\n\n    public Shelf(int books) {\n        this.books = books;\n        shelves++;\n    }\n\n    public static int average() {\n        return books / shelves;\n    }\n\n    public static void main(String[] args) {\n        new Shelf(10);\n        new Shelf(4);\n        System.out.println(Shelf.average());\n    }\n}\n",
  "why": "average is static, so it runs for the class, not for one shelf. Every Shelf has its own books, and a static method has no object to read it from.",
  "line": 11,
  "trace": [
   [
    11,
    {},
    "static method: there is no this, so books belongs to no shelf here",
    {}
   ]
  ],
  "terminal": "$ javac Shelf.java\nShelf.java:11: error: non-static variable books cannot be referenced from a static context\n        return books / shelves;\n               ^\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "files": [
   {
    "name": "Shelf.java",
    "lines": 19
   }
  ],
  "python": "7",
  "habit": "plain"
 },
 {
  "id": "w5-09",
  "idea": "setter",
  "file": "Fridge.java",
  "code": "public class Fridge {\n    private int temp;\n\n    public Fridge(int temp) {\n        this.temp = temp;\n    }\n\n    public void setTemp(int temp) {\n        if (temp >= 33 && temp <= 42) {\n            this.temp = temp;\n        }\n    }\n\n    public int getTemp() {\n        return temp;\n    }\n\n    public static void main(String[] args) {\n        Fridge t = new Fridge(55);\n        t.setTemp(20);\n        System.out.println(t.getTemp());\n        t.setTemp(37);\n        System.out.println(t.getTemp());\n    }\n}\n",
  "why": "Only setTemp checks the range. The constructor stores 55 without a check, and setTemp(20) is turned away, so 55 stays until 37 is accepted. A constructor that calls setTemp would close that gap.",
  "line": 19,
  "trace": [
   [
    19,
    {
     "t": "->A"
    },
    "the constructor stores 55 with no check",
    {
     "A": {
      "cls": "Fridge",
      "f": {
       "temp": "55"
      }
     }
    }
   ],
   [
    20,
    {
     "t": "->A"
    },
    "20 is below 33, so the if skips the assignment",
    {
     "A": {
      "cls": "Fridge",
      "f": {
       "temp": "55"
      }
     }
    }
   ],
   [
    22,
    {
     "t": "->A"
    },
    "37 is in range, so temp changes",
    {
     "A": {
      "cls": "Fridge",
      "f": {
       "temp": "37"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Fridge.java\n$ java Fridge\n55\n37",
  "compiled": true,
  "mode": "typed",
  "expected": "55\n37",
  "files": [
   {
    "name": "Fridge.java",
    "lines": 25
   }
  ],
  "python": "33\n37",
  "habit": "common"
 },
 {
  "id": "w5-10",
  "idea": "getter",
  "file": "Frame.java",
  "code": "public class Frame {\n    private int width;\n    private int height;\n\n    public Frame(int width, int height) {\n        this.width = width;\n        this.height = height;\n    }\n\n    public int getWidth() {\n        return height;\n    }\n\n    public int getHeight() {\n        return height;\n    }\n\n    public static void main(String[] args) {\n        Frame f = new Frame(8, 5);\n        System.out.println(f.getWidth() * 2 + f.getHeight() * 2);\n    }\n}\n",
  "why": "Read the body, not the name: getWidth returns height. Both calls give 5, so the sum is 5 * 2 + 5 * 2.",
  "line": 10,
  "trace": [
   [
    19,
    {
     "f": "->A"
    },
    "",
    {
     "A": {
      "cls": "Frame",
      "f": {
       "width": "8",
       "height": "5"
      }
     }
    }
   ],
   [
    10,
    {
     "this": "->A"
    },
    "getWidth's body returns height, which is 5",
    {
     "A": {
      "cls": "Frame",
      "f": {
       "width": "8",
       "height": "5"
      }
     }
    }
   ],
   [
    20,
    {
     "f": "->A"
    },
    "5 * 2 + 5 * 2 is 20",
    {
     "A": {
      "cls": "Frame",
      "f": {
       "width": "8",
       "height": "5"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Frame.java\n$ java Frame\n20",
  "compiled": true,
  "mode": "typed",
  "expected": "20",
  "files": [
   {
    "name": "Frame.java",
    "lines": 22
   }
  ],
  "python": "26",
  "habit": "common",
  "numeric": true
 },
 {
  "id": "w5-11",
  "idea": "header",
  "file": "Song.java",
  "code": "public class Song {\n    private String title;\n    private int seconds;\n\n    public Song(String title, int seconds) {\n        this.title = title;\n        this.seconds = seconds;\n    }\n\n    public int getTitle() {\n        return title;\n    }\n\n    public static void main(String[] args) {\n        Song s = new Song(\"Rain\", 200);\n        System.out.println(s.getTitle());\n    }\n}\n",
  "why": "The header promises an int, but title is a String, so javac stops. Python has no return type to keep, so it would print Rain.",
  "line": 11,
  "trace": [
   [
    11,
    {},
    "the header says int; title is a String: incompatible types",
    {}
   ]
  ],
  "terminal": "$ javac Song.java\nSong.java:11: error: incompatible types: String cannot be converted to int\n        return title;\n               ^\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "files": [
   {
    "name": "Song.java",
    "lines": 18
   }
  ],
  "python": "Rain"
 },
 {
  "id": "w5-12",
  "idea": "callparens",
  "file": "Book.java",
  "code": "public class Book {\n    private String title;\n\n    public Book(String title) {\n        this.title = title;\n    }\n\n    public String getTitle() {\n        return title;\n    }\n\n    public static void main(String[] args) {\n        Book b = new Book(\"Dune\");\n        System.out.println(b.getTitle);\n    }\n}\n",
  "why": "Without () Java reads getTitle as a field name, and Book has no field called getTitle. Python would print a description of the method instead of calling it.",
  "line": 14,
  "trace": [
   [
    14,
    {},
    "no (), so javac looks for a field called getTitle: cannot find symbol",
    {}
   ]
  ],
  "terminal": "$ javac Book.java\nBook.java:14: error: cannot find symbol\n        System.out.println(b.getTitle);\n                            ^\n  symbol:   variable getTitle\n  location: variable b of type Book\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "files": [
   {
    "name": "Book.java",
    "lines": 16
   }
  ],
  "python": "<bound method Book.getTitle of ...>"
 },
 {
  "id": "w5-13",
  "idea": "tostring",
  "file": "Seat.java",
  "code": "public class Seat {\n    private String row;\n    private int num;\n\n    public Seat(String row, int num) {\n        this.row = row;\n        this.num = num;\n    }\n\n    public String toString() {\n        return row + num;\n    }\n\n    public static void main(String[] args) {\n        Seat mine = new Seat(\"C\", 12);\n        Seat yours = null;\n        System.out.println(\"Mine: \" + mine);\n        System.out.println(\"Yours: \" + yours);\n    }\n}\n",
  "why": "+ with a String calls toString on an object, giving C12. For null there is no object, and + writes the word null instead of crashing. Calling yours.toString() would crash. In Python, \"Yours: \" + None crashes.",
  "line": 18,
  "trace": [
   [
    15,
    {
     "mine": "->A"
    },
    "",
    {
     "A": {
      "cls": "Seat",
      "f": {
       "row": "\"C\"",
       "num": "12"
      }
     }
    }
   ],
   [
    16,
    {
     "mine": "->A",
     "yours": "null"
    },
    "yours points at no Seat",
    {
     "A": {
      "cls": "Seat",
      "f": {
       "row": "\"C\"",
       "num": "12"
      }
     }
    }
   ],
   [
    17,
    {
     "mine": "->A",
     "yours": "null"
    },
    "+ calls toString: screen: Mine: C12",
    {
     "A": {
      "cls": "Seat",
      "f": {
       "row": "\"C\"",
       "num": "12"
      }
     }
    }
   ],
   [
    18,
    {
     "mine": "->A",
     "yours": "null"
    },
    "+ writes null for no object: screen: Yours: null",
    {
     "A": {
      "cls": "Seat",
      "f": {
       "row": "\"C\"",
       "num": "12"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Seat.java\n$ java Seat\nMine: C12\nYours: null",
  "compiled": true,
  "mode": "typed",
  "expected": "Mine: C12\nYours: null",
  "files": [
   {
    "name": "Seat.java",
    "lines": 20
   }
  ],
  "python": "CRASH"
 },
 {
  "id": "w5-14",
  "idea": "objequals",
  "file": "Point.java",
  "code": "public class Point {\n    private int x;\n    private int y;\n\n    public Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    public static void main(String[] args) {\n        Point a = new Point(2, 3);\n        Point b = new Point(2, 3);\n        Point c = a;\n        System.out.println(a.equals(b));\n        System.out.println(a.equals(c));\n    }\n}\n",
  "why": "Point never writes its own equals, so it gets the built-in one, which only asks whether both are the same object. a and b hold the same numbers but are two objects; c is a.",
  "line": 14,
  "trace": [
   [
    11,
    {
     "a": "->A"
    },
    "",
    {
     "A": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     }
    }
   ],
   [
    12,
    {
     "a": "->A",
     "b": "->B"
    },
    "a second object with the same numbers",
    {
     "A": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     },
     "B": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     }
    }
   ],
   [
    13,
    {
     "a": "->A",
     "b": "->B",
     "c": "->A"
    },
    "no new object: c points at a's Point",
    {
     "A": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     },
     "B": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     }
    }
   ],
   [
    14,
    {
     "a": "->A",
     "b": "->B",
     "c": "->A"
    },
    "built-in equals: same object? No. screen: false",
    {
     "A": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     },
     "B": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     }
    }
   ],
   [
    15,
    {
     "a": "->A",
     "b": "->B",
     "c": "->A"
    },
    "same object: screen: true",
    {
     "A": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     },
     "B": {
      "cls": "Point",
      "f": {
       "x": "2",
       "y": "3"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Point.java\n$ java Point\nfalse\ntrue",
  "compiled": true,
  "mode": "typed",
  "expected": "false\ntrue",
  "files": [
   {
    "name": "Point.java",
    "lines": 17
   }
  ],
  "python": "true\ntrue",
  "habit": "common"
 },
 {
  "id": "w5-15",
  "idea": "returnobj",
  "file": "Money.java",
  "code": "public class Money {\n    private int cents;\n\n    public Money(int cents) {\n        this.cents = cents;\n    }\n\n    public Money plus(Money other) {\n        return new Money(cents + other.cents);\n    }\n\n    public String toString() {\n        return \"$\" + cents / 100 + \".\" + cents % 100;\n    }\n\n    public static void main(String[] args) {\n        Money wallet = new Money(450);\n        Money tip = new Money(75);\n        wallet.plus(tip);\n        System.out.println(wallet);\n        Money total = wallet.plus(tip);\n        System.out.println(total);\n    }\n}\n",
  "why": "plus makes a new Money and returns it; it never changes wallet. The first call's result is thrown away, so wallet still holds $4.50. Catching the result in total keeps it.",
  "line": 19,
  "trace": [
   [
    17,
    {
     "wallet": "->A"
    },
    "",
    {
     "A": {
      "cls": "Money",
      "f": {
       "cents": "450"
      }
     }
    }
   ],
   [
    18,
    {
     "wallet": "->A",
     "tip": "->B"
    },
    "",
    {
     "A": {
      "cls": "Money",
      "f": {
       "cents": "450"
      }
     },
     "B": {
      "cls": "Money",
      "f": {
       "cents": "75"
      }
     }
    }
   ],
   [
    19,
    {
     "wallet": "->A",
     "tip": "->B"
    },
    "a new Money(525) is made and nobody keeps it",
    {
     "A": {
      "cls": "Money",
      "f": {
       "cents": "450"
      }
     },
     "B": {
      "cls": "Money",
      "f": {
       "cents": "75"
      }
     }
    }
   ],
   [
    20,
    {
     "wallet": "->A",
     "tip": "->B"
    },
    "screen: $4.50",
    {
     "A": {
      "cls": "Money",
      "f": {
       "cents": "450"
      }
     },
     "B": {
      "cls": "Money",
      "f": {
       "cents": "75"
      }
     }
    }
   ],
   [
    21,
    {
     "wallet": "->A",
     "tip": "->B",
     "total": "->C"
    },
    "this time the new Money is kept",
    {
     "A": {
      "cls": "Money",
      "f": {
       "cents": "450"
      }
     },
     "B": {
      "cls": "Money",
      "f": {
       "cents": "75"
      }
     },
     "C": {
      "cls": "Money",
      "f": {
       "cents": "525"
      }
     }
    }
   ],
   [
    22,
    {
     "wallet": "->A",
     "tip": "->B",
     "total": "->C"
    },
    "screen: $5.25",
    {
     "A": {
      "cls": "Money",
      "f": {
       "cents": "450"
      }
     },
     "B": {
      "cls": "Money",
      "f": {
       "cents": "75"
      }
     },
     "C": {
      "cls": "Money",
      "f": {
       "cents": "525"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Money.java\n$ java Money\n$4.50\n$5.25",
  "compiled": true,
  "mode": "typed",
  "expected": "$4.50\n$5.25",
  "files": [
   {
    "name": "Money.java",
    "lines": 24
   }
  ],
  "python": "$5.25\n$6.00",
  "habit": "common"
 },
 {
  "id": "w5-16",
  "idea": "returnthis",
  "file": "Meter.java",
  "code": "public class Meter {\n    private int total;\n\n    public Meter add(int n) {\n        total += n;\n        return this;\n    }\n\n    public static void main(String[] args) {\n        Meter m = new Meter();\n        m.add(2).add(3);\n        Meter copy = m.add(1);\n        copy.add(10);\n        System.out.println(m.total + \" \" + copy.total);\n    }\n}\n",
  "why": "add returns this, the same Meter it was called on, not a copy. So copy is a second name for m, and adding 10 through copy changes the one Meter both names share.",
  "line": 6,
  "trace": [
   [
    10,
    {
     "m": "->A"
    },
    "total starts at 0",
    {
     "A": {
      "cls": "Meter",
      "f": {
       "total": "0"
      }
     }
    }
   ],
   [
    11,
    {
     "m": "->A"
    },
    "add(2) returns m itself, so .add(3) also works on m",
    {
     "A": {
      "cls": "Meter",
      "f": {
       "total": "5"
      }
     }
    }
   ],
   [
    12,
    {
     "m": "->A",
     "copy": "->A"
    },
    "add returns this: copy points at the same Meter",
    {
     "A": {
      "cls": "Meter",
      "f": {
       "total": "6"
      }
     }
    }
   ],
   [
    13,
    {
     "m": "->A",
     "copy": "->A"
    },
    "",
    {
     "A": {
      "cls": "Meter",
      "f": {
       "total": "16"
      }
     }
    }
   ],
   [
    14,
    {
     "m": "->A",
     "copy": "->A"
    },
    "screen: 16 16",
    {
     "A": {
      "cls": "Meter",
      "f": {
       "total": "16"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Meter.java\n$ java Meter\n16 16",
  "compiled": true,
  "mode": "typed",
  "expected": "16 16",
  "files": [
   {
    "name": "Meter.java",
    "lines": 16
   }
  ],
  "python": "6 16",
  "habit": "common"
 },
 {
  "id": "w5-17",
  "idea": "thisother",
  "file": "Account.java",
  "code": "public class Account {\n    private int balance;\n\n    public Account(int balance) {\n        this.balance = balance;\n    }\n\n    public void sendTo(Account other, int amount) {\n        balance -= amount;\n        other.balance += amount;\n    }\n\n    public static void main(String[] args) {\n        Account a = new Account(50);\n        Account b = new Account(10);\n        a.sendTo(b, 20);\n        b.sendTo(b, 5);\n        System.out.println(a.balance + \" \" + b.balance);\n    }\n}\n",
  "why": "In b.sendTo(b, 5), this and other are the same Account. It loses 5 and then gets the same 5 back.",
  "line": 17,
  "trace": [
   [
    14,
    {
     "a": "->A"
    },
    "",
    {
     "A": {
      "cls": "Account",
      "f": {
       "balance": "50"
      }
     }
    }
   ],
   [
    15,
    {
     "a": "->A",
     "b": "->B"
    },
    "",
    {
     "A": {
      "cls": "Account",
      "f": {
       "balance": "50"
      }
     },
     "B": {
      "cls": "Account",
      "f": {
       "balance": "10"
      }
     }
    }
   ],
   [
    16,
    {
     "a": "->A",
     "b": "->B"
    },
    "a loses 20, b gets 20",
    {
     "A": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     },
     "B": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     }
    }
   ],
   [
    9,
    {
     "this": "->B",
     "other": "->B",
     "amount": "5"
    },
    "inside b.sendTo(b, 5): this and other are both b",
    {
     "A": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     },
     "B": {
      "cls": "Account",
      "f": {
       "balance": "25"
      }
     }
    }
   ],
   [
    10,
    {
     "this": "->B",
     "other": "->B",
     "amount": "5"
    },
    "the same 5 goes back into the same Account",
    {
     "A": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     },
     "B": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     }
    }
   ],
   [
    18,
    {
     "a": "->A",
     "b": "->B"
    },
    "screen: 30 30",
    {
     "A": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     },
     "B": {
      "cls": "Account",
      "f": {
       "balance": "30"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Account.java\n$ java Account\n30 30",
  "compiled": true,
  "mode": "typed",
  "expected": "30 30",
  "files": [
   {
    "name": "Account.java",
    "lines": 20
   }
  ],
  "python": "30 25",
  "habit": "common"
 },
 {
  "id": "w5-18",
  "idea": "roundup",
  "file": "Party.java",
  "code": "public class Party {\n    private int guests;\n\n    public Party(int guests) {\n        this.guests = guests;\n    }\n\n    public int getGuests() {\n        return guests;\n    }\n\n    public static double tablesNeeded(Party p) {\n        return Math.ceil(p.getGuests() / 6);\n    }\n\n    public static void main(String[] args) {\n        Party p = new Party(20);\n        System.out.println(tablesNeeded(p));\n    }\n}\n",
  "why": "p.getGuests() / 6 is int division, so 20 / 6 is already 3 before Math.ceil sees it, and ceil of 3 is 3.0. Divide by 6.0 to keep the fraction. In Python, 20 / 6 keeps the fraction, so math.ceil gives 4.",
  "line": 13,
  "trace": [
   [
    17,
    {
     "p": "->A"
    },
    "",
    {
     "A": {
      "cls": "Party",
      "f": {
       "guests": "20"
      }
     }
    }
   ],
   [
    13,
    {
     "p": "->A"
    },
    "20 / 6 is 3 (int), then Math.ceil(3) is 3.0",
    {
     "A": {
      "cls": "Party",
      "f": {
       "guests": "20"
      }
     }
    }
   ],
   [
    18,
    {
     "p": "->A"
    },
    "screen: 3.0",
    {
     "A": {
      "cls": "Party",
      "f": {
       "guests": "20"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Party.java\n$ java Party\n3.0",
  "compiled": true,
  "mode": "typed",
  "expected": "3.0",
  "files": [
   {
    "name": "Party.java",
    "lines": 20
   }
  ],
  "python": "4"
 },
 {
  "id": "w5-19",
  "idea": "nullobj",
  "file": "Card.java",
  "code": "public class Card {\n    private String suit;\n\n    public Card(String suit) {\n        this.suit = suit;\n    }\n\n    public static Card pick(char code) {\n        if (code == 'H') {\n            return new Card(\"Hearts\");\n        }\n        return null;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(pick('H').suit);\n        System.out.println(pick('S').suit);\n    }\n}\n",
  "why": "pick('S') returns null, which is no Card at all, so reading .suit from it crashes after Hearts prints. The message names the call that gave back null.",
  "line": 17,
  "trace": [
   [
    16,
    {},
    "pick returns a new Card: screen: Hearts",
    {
     "A": {
      "cls": "Card",
      "f": {
       "suit": "\"Hearts\""
      }
     }
    }
   ],
   [
    12,
    {
     "code": "'S'"
    },
    "no Card for 'S'",
    {
     "A": {
      "cls": "Card",
      "f": {
       "suit": "\"Hearts\""
      }
     }
    }
   ],
   [
    17,
    {},
    "null has no fields: crash",
    {
     "A": {
      "cls": "Card",
      "f": {
       "suit": "\"Hearts\""
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Card.java\n$ java Card\nHearts\nException in thread \"main\" java.lang.NullPointerException: Cannot read field \"suit\" because the return value of \"Card.pick(char)\" is null\n\tat Card.main(Card.java:17)",
  "compiled": true,
  "mode": "typed",
  "expected": "CRASH",
  "files": [
   {
    "name": "Card.java",
    "lines": 19
   }
  ],
  "python": "Hearts\nnull",
  "habit": "common"
 },
 {
  "id": "w5-20",
  "idea": "roundup",
  "file": "Trip.java + Main.java",
  "code": "public class Trip {\n    private int riders;\n\n    public Trip(int riders) {\n        this.riders = riders;\n    }\n\n    public int getRiders() {\n        return riders;\n    }\n}\npublic class Main {\n    public static int vansNeeded(Trip t) {\n        return (t.getRiders() + 11) / 12;\n    }\n\n    public static void main(String[] args) {\n        Trip small = new Trip(12);\n        Trip big = new Trip(25);\n        System.out.println(vansNeeded(small) + \" \" + vansNeeded(big));\n    }\n}\n",
  "why": "Adding 11 before dividing by 12 rounds up with ints: 23 / 12 is 1 and 36 / 12 is 3. Twelve riders fit in one van; 25 need three.",
  "line": 14,
  "trace": [
   [
    18,
    {
     "small": "->A"
    },
    "",
    {
     "A": {
      "cls": "Trip",
      "f": {
       "riders": "12"
      }
     }
    }
   ],
   [
    19,
    {
     "small": "->A",
     "big": "->B"
    },
    "",
    {
     "A": {
      "cls": "Trip",
      "f": {
       "riders": "12"
      }
     },
     "B": {
      "cls": "Trip",
      "f": {
       "riders": "25"
      }
     }
    }
   ],
   [
    14,
    {
     "t": "->A"
    },
    "(12 + 11) / 12 is 23 / 12, which is 1",
    {
     "A": {
      "cls": "Trip",
      "f": {
       "riders": "12"
      }
     },
     "B": {
      "cls": "Trip",
      "f": {
       "riders": "25"
      }
     }
    }
   ],
   [
    14,
    {
     "t": "->B"
    },
    "(25 + 11) / 12 is 36 / 12, which is 3",
    {
     "A": {
      "cls": "Trip",
      "f": {
       "riders": "12"
      }
     },
     "B": {
      "cls": "Trip",
      "f": {
       "riders": "25"
      }
     }
    }
   ],
   [
    20,
    {
     "small": "->A",
     "big": "->B"
    },
    "screen: 1 3",
    {
     "A": {
      "cls": "Trip",
      "f": {
       "riders": "12"
      }
     },
     "B": {
      "cls": "Trip",
      "f": {
       "riders": "25"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Trip.java Main.java\n$ java Main\n1 3",
  "compiled": true,
  "mode": "typed",
  "expected": "1 3",
  "files": [
   {
    "name": "Trip.java",
    "lines": 11
   },
   {
    "name": "Main.java",
    "lines": 11
   }
  ],
  "python": "2 3",
  "habit": "common"
 },
 {
  "id": "w5-21",
  "idea": "private",
  "file": "Fare.java + Main.java",
  "code": "public class Fare {\n    private int price;\n\n    public Fare(int price) {\n        this.price = price;\n    }\n\n    public boolean cheaperThan(Fare other) {\n        return price < other.price;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Fare a = new Fare(30);\n        Fare b = new Fare(45);\n        System.out.println(a.cheaperThan(b));\n        System.out.println(b.cheaperThan(a));\n    }\n}\n",
  "why": "private means only code inside Fare.java can use price, and cheaperThan is inside Fare. So it may read other.price, even though other is a different Fare. Main could not.",
  "line": 9,
  "trace": [
   [
    14,
    {
     "a": "->A"
    },
    "",
    {
     "A": {
      "cls": "Fare",
      "f": {
       "price": "30"
      }
     }
    }
   ],
   [
    15,
    {
     "a": "->A",
     "b": "->B"
    },
    "",
    {
     "A": {
      "cls": "Fare",
      "f": {
       "price": "30"
      }
     },
     "B": {
      "cls": "Fare",
      "f": {
       "price": "45"
      }
     }
    }
   ],
   [
    9,
    {
     "this": "->A",
     "other": "->B"
    },
    "code in Fare may read any Fare's price: 30 < 45 is true",
    {
     "A": {
      "cls": "Fare",
      "f": {
       "price": "30"
      }
     },
     "B": {
      "cls": "Fare",
      "f": {
       "price": "45"
      }
     }
    }
   ],
   [
    17,
    {
     "a": "->A",
     "b": "->B"
    },
    "45 < 30 is false",
    {
     "A": {
      "cls": "Fare",
      "f": {
       "price": "30"
      }
     },
     "B": {
      "cls": "Fare",
      "f": {
       "price": "45"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Fare.java Main.java\n$ java Main\ntrue\nfalse",
  "compiled": true,
  "mode": "typed",
  "expected": "true\nfalse",
  "files": [
   {
    "name": "Fare.java",
    "lines": 11
   },
   {
    "name": "Main.java",
    "lines": 8
   }
  ],
  "python": "COMPILE_ERROR",
  "habit": "common"
 },
 {
  "id": "w5-22",
  "idea": "private",
  "file": "Stopwatch.java + Main.java",
  "code": "public class Stopwatch {\n    private int seconds;\n\n    public void tick() {\n        seconds++;\n    }\n\n    private String pad(int n) {\n        if (n < 10) {\n            return \"0\" + n;\n        }\n        return \"\" + n;\n    }\n\n    public String show() {\n        return seconds / 60 + \":\" + pad(seconds % 60);\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Stopwatch w = new Stopwatch();\n        w.tick();\n        System.out.println(w.show());\n        System.out.println(w.pad(7));\n    }\n}\n",
  "why": "pad is private, so only code inside Stopwatch.java can call it. show may use it; Main may not, and javac stops before anything runs. Python has no private, so it would run both lines.",
  "line": 24,
  "trace": [
   [
    24,
    {},
    "Main is outside Stopwatch: pad(int) has private access",
    {}
   ]
  ],
  "terminal": "$ javac Stopwatch.java Main.java\nMain.java:6: error: pad(int) has private access in Stopwatch\n        System.out.println(w.pad(7));\n                            ^\n1 error",
  "compiled": false,
  "mode": "typed",
  "expected": "COMPILE_ERROR",
  "files": [
   {
    "name": "Stopwatch.java",
    "lines": 18
   },
   {
    "name": "Main.java",
    "lines": 8
   }
  ],
  "python": "0:01\n07"
 },
 {
  "id": "w5-23",
  "idea": "parse",
  "file": "Item.java + Main.java",
  "code": "public class Item {\n    private String name;\n    private double price;\n\n    public Item(String name, double price) {\n        this.name = name;\n        this.price = price;\n    }\n\n    public static Item fromText(String text) {\n        int colon = text.indexOf(\":\");\n        if (colon < 0) {\n            return null;\n        }\n        String name = text.substring(0, colon);\n        double price = Double.parseDouble(text.substring(colon + 1));\n        return new Item(name, price);\n    }\n\n    public String toString() {\n        return name + \" $\" + price;\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Item a = Item.fromText(\"Tea:3.5\");\n        Item b = Item.fromText(\"Cake 4\");\n        System.out.println(a);\n        System.out.println(b);\n    }\n}\n",
  "why": "\"Cake 4\" has no colon, so fromText returns null instead of an Item. println shows a null reference as the word null, with no crash. Python calls it None.",
  "line": 13,
  "trace": [
   [
    11,
    {
     "text": "\"Tea:3.5\"",
     "colon": "3"
    },
    "",
    {}
   ],
   [
    17,
    {
     "name": "\"Tea\"",
     "price": "3.5"
    },
    "Double.parseDouble turns \"3.5\" into the double 3.5",
    {
     "A": {
      "cls": "Item",
      "f": {
       "name": "\"Tea\"",
       "price": "3.5"
      }
     }
    }
   ],
   [
    26,
    {
     "a": "->A"
    },
    "",
    {
     "A": {
      "cls": "Item",
      "f": {
       "name": "\"Tea\"",
       "price": "3.5"
      }
     }
    }
   ],
   [
    13,
    {
     "text": "\"Cake 4\"",
     "colon": "-1"
    },
    "no colon, so no Item is made",
    {
     "A": {
      "cls": "Item",
      "f": {
       "name": "\"Tea\"",
       "price": "3.5"
      }
     }
    }
   ],
   [
    27,
    {
     "a": "->A",
     "b": "null"
    },
    "",
    {
     "A": {
      "cls": "Item",
      "f": {
       "name": "\"Tea\"",
       "price": "3.5"
      }
     }
    }
   ],
   [
    28,
    {
     "a": "->A",
     "b": "null"
    },
    "println calls toString: screen: Tea $3.5",
    {
     "A": {
      "cls": "Item",
      "f": {
       "name": "\"Tea\"",
       "price": "3.5"
      }
     }
    }
   ],
   [
    29,
    {
     "a": "->A",
     "b": "null"
    },
    "screen: null",
    {
     "A": {
      "cls": "Item",
      "f": {
       "name": "\"Tea\"",
       "price": "3.5"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Item.java Main.java\n$ java Main\nTea $3.5\nnull",
  "compiled": true,
  "mode": "typed",
  "expected": "Tea $3.5\nnull",
  "files": [
   {
    "name": "Item.java",
    "lines": 23
   },
   {
    "name": "Main.java",
    "lines": 8
   }
  ],
  "python": "Tea $3.5\nNone"
 },
 {
  "id": "w5-24",
  "idea": "leak",
  "file": "Gradebook.java + Main.java",
  "code": "public class Gradebook {\n    private int[] scores;\n\n    public Gradebook(int[] scores) {\n        this.scores = scores;\n    }\n\n    public int[] getScores() {\n        return scores;\n    }\n\n    public int first() {\n        return scores[0];\n    }\n}\npublic class Main {\n    public static void main(String[] args) {\n        int[] marks = {70, 85};\n        Gradebook g = new Gradebook(marks);\n        int[] s = g.getScores();\n        s[0] = 100;\n        marks[1] = 0;\n        System.out.println(g.first() + \" \" + g.getScores()[1]);\n    }\n}\n",
  "why": "private keeps other classes from naming the field, but the field holds a reference. The Gradebook, marks and s all point at one array, so both changes show. Copying the array in the constructor and getter would stop that.",
  "line": 20,
  "trace": [
   [
    18,
    {
     "marks": "->A"
    },
    "",
    {
     "A": [
      "70",
      "85"
     ]
    }
   ],
   [
    19,
    {
     "marks": "->A",
     "g": "->B"
    },
    "the field stores the same array, not a copy",
    {
     "A": [
      "70",
      "85"
     ],
     "B": {
      "cls": "Gradebook",
      "f": {
       "scores": "->A"
      }
     }
    }
   ],
   [
    20,
    {
     "marks": "->A",
     "g": "->B",
     "s": "->A"
    },
    "the getter hands out that same reference",
    {
     "A": [
      "70",
      "85"
     ],
     "B": {
      "cls": "Gradebook",
      "f": {
       "scores": "->A"
      }
     }
    }
   ],
   [
    21,
    {
     "marks": "->A",
     "g": "->B",
     "s": "->A"
    },
    "",
    {
     "A": [
      "100",
      "85"
     ],
     "B": {
      "cls": "Gradebook",
      "f": {
       "scores": "->A"
      }
     }
    }
   ],
   [
    22,
    {
     "marks": "->A",
     "g": "->B",
     "s": "->A"
    },
    "",
    {
     "A": [
      "100",
      "0"
     ],
     "B": {
      "cls": "Gradebook",
      "f": {
       "scores": "->A"
      }
     }
    }
   ],
   [
    23,
    {
     "marks": "->A",
     "g": "->B",
     "s": "->A"
    },
    "screen: 100 0",
    {
     "A": [
      "100",
      "0"
     ],
     "B": {
      "cls": "Gradebook",
      "f": {
       "scores": "->A"
      }
     }
    }
   ]
  ],
  "terminal": "$ javac Gradebook.java Main.java\n$ java Main\n100 0",
  "compiled": true,
  "mode": "typed",
  "expected": "100 0",
  "files": [
   {
    "name": "Gradebook.java",
    "lines": 15
   },
   {
    "name": "Main.java",
    "lines": 10
   }
  ],
  "python": "70 85",
  "habit": "common"
 }
];

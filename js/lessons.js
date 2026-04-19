/* ── Lesson content definitions ── */
const LESSONS = {
  intro: {
    title: 'Introduction to Swift',
    subtitle: 'Swift is a powerful, expressive language built by Apple for iOS, macOS, watchOS, tvOS, and server-side development.',
    next: 'variables',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">What is Swift?</h2>
  <p class="lesson-p">Swift is a modern, type-safe programming language created by Apple in 2014. It is designed to be fast, safe, and expressive — replacing Objective-C as the primary language for Apple platform development. Swift is also open source and runs on Linux and Windows.</p>
  <div class="lesson-note"><strong>Note</strong><p>Swift consistently ranks among the most loved programming languages in developer surveys. It has a friendly, readable syntax while offering the performance of C.</p></div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Your First Swift Program</h2>
  <p class="lesson-p">The simplest Swift program prints a line of text:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">print("Hello, World!")</code>
  </div>
  <p class="lesson-p">That's it — no main function, no imports needed. Swift is clean by design.</p>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Why Learn Swift?</h2>
  <table class="lesson-table">
    <thead><tr><th>Feature</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td>Type Safety</td><td>Catches type errors at compile time, not runtime</td></tr>
      <tr><td>Performance</td><td>Compiled language, comparable to C in speed</td></tr>
      <tr><td>Modern Syntax</td><td>Readable, concise, and expressive</td></tr>
      <tr><td>Open Source</td><td>Active community, runs on Linux &amp; Windows</td></tr>
      <tr><td>Interoperability</td><td>Works seamlessly with Objective-C</td></tr>
    </tbody>
  </table>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Swift Compilation Model</h2>
  <p class="lesson-p">Swift is a <strong>compiled</strong> language. Swift source files (<code class="lesson-inline-code">.swift</code>) are compiled by the Swift compiler (swiftc) into native machine code. The playground on this site compiles and runs your code in the cloud.</p>
  <div class="lesson-tip"><strong>Tip</strong><p>Open the <a href="playground.html" style="color:var(--google-blue)">Playground</a> and experiment with Swift code right now — no installation required!</p></div>
</div>
`
  },

  variables: {
    title: 'Variables & Constants',
    subtitle: 'Swift uses var for mutable values and let for immutable constants — a key safety feature.',
    prev: 'intro',
    next: 'types',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">var vs let</h2>
  <p class="lesson-p">Swift has two ways to store values:</p>
  <ul style="margin:0 0 12px 20px;line-height:1.8;color:#3c4043;font-size:15px">
    <li><code class="lesson-inline-code">let</code> — a <strong>constant</strong>; once set, its value cannot change</li>
    <li><code class="lesson-inline-code">var</code> — a <strong>variable</strong>; its value can change over time</li>
  </ul>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let name = "Swift"        // constant – cannot be reassigned
var version = 5.10       // variable – can change
var year: Int = 2024     // explicit type annotation

version = 5.9            // ✅ OK, it's a var
// name = "Objective-C"  // ❌ error: cannot assign to let</code>
  </div>
  <div class="lesson-tip"><strong>Best Practice</strong><p>Prefer <code class="lesson-inline-code">let</code> by default. Switch to <code class="lesson-inline-code">var</code> only when you need mutation. This makes code safer and easier to reason about.</p></div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Type Inference</h2>
  <p class="lesson-p">Swift is a <em>statically typed</em> language, but it can infer types automatically so you don't always have to write them out:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let score = 100          // inferred as Int
let price = 9.99         // inferred as Double
let greeting = "Hello"   // inferred as String
let flag = true          // inferred as Bool

// Or be explicit:
let count: Int = 42
let ratio: Double = 3.14</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">String Interpolation</h2>
  <p class="lesson-p">Embed values in strings using <code class="lesson-inline-code">\\(expression)</code>:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let name = "Alice"
let age = 30
print("\\(name) is \\(age) years old.")
print("Next year she will be \\(age + 1).")</code>
  </div>
</div>
`
  },

  types: {
    title: 'Data Types',
    subtitle: 'Swift has a rich set of built-in types designed to be both safe and performant.',
    prev: 'variables',
    next: 'strings',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Primitive Types</h2>
  <table class="lesson-table">
    <thead><tr><th>Type</th><th>Description</th><th>Example</th></tr></thead>
    <tbody>
      <tr><td><code class="lesson-inline-code">Int</code></td><td>Whole numbers</td><td><code class="lesson-inline-code">42</code>, <code class="lesson-inline-code">-7</code></td></tr>
      <tr><td><code class="lesson-inline-code">Double</code></td><td>64-bit floating point</td><td><code class="lesson-inline-code">3.14</code>, <code class="lesson-inline-code">-0.5</code></td></tr>
      <tr><td><code class="lesson-inline-code">Float</code></td><td>32-bit floating point</td><td><code class="lesson-inline-code">3.14</code></td></tr>
      <tr><td><code class="lesson-inline-code">Bool</code></td><td>True or false</td><td><code class="lesson-inline-code">true</code>, <code class="lesson-inline-code">false</code></td></tr>
      <tr><td><code class="lesson-inline-code">String</code></td><td>Text</td><td><code class="lesson-inline-code">"Hello"</code></td></tr>
      <tr><td><code class="lesson-inline-code">Character</code></td><td>Single character</td><td><code class="lesson-inline-code">"A"</code></td></tr>
    </tbody>
  </table>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Numeric Types</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let age: Int = 25
let pi: Double = 3.14159
let e: Float = 2.71828

// Integer sizes
let big: Int64 = 9_223_372_036_854_775_807
let small: Int8 = 127

// Underscores for readability
let million = 1_000_000
let hex = 0xFF          // 255 in hexadecimal
let binary = 0b1111     // 15 in binary</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Type Conversion</h2>
  <p class="lesson-p">Swift never converts types implicitly — you must be explicit:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let x = 3
let y = 2.5
// let sum = x + y   // ❌ error: cannot add Int and Double
let sum = Double(x) + y  // ✅ explicit conversion
print(sum)  // 5.5

let str = String(42)     // Int → String
let num = Int("100")     // String → Int? (optional!)</code>
  </div>
</div>
`
  },

  optionals: {
    title: 'Optionals',
    subtitle: 'Optionals are one of Swift\'s most important features — they let you represent the absence of a value safely.',
    prev: 'strings',
    next: 'ifelse',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">What is an Optional?</h2>
  <p class="lesson-p">In many languages, <code class="lesson-inline-code">null</code> or <code class="lesson-inline-code">nil</code> can crash your program. Swift solves this with <strong>Optionals</strong> — a type that explicitly models "this value might not exist".</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">var name: String? = "Alice"  // might be a String
var age: Int? = nil          // definitely no value

// Optional is just an enum under the hood:
// enum Optional&lt;T&gt; { case some(T); case none }</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Unwrapping Optionals</h2>
  <h3 class="lesson-h3">1. if let (Optional Binding)</h3>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">var name: String? = "Alice"
if let n = name {
    print("Hello, \\(n)!")  // safe here
} else {
    print("No name provided")
}</code>
  </div>

  <h3 class="lesson-h3" style="margin-top:16px">2. guard let (Early Exit)</h3>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">func greet(_ name: String?) {
    guard let n = name else {
        print("No name!")
        return             // exits function early
    }
    print("Hello, \\(n)!") // n is available here
}</code>
  </div>

  <h3 class="lesson-h3" style="margin-top:16px">3. Nil Coalescing (??)</h3>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let name: String? = nil
let display = name ?? "Guest"  // "Guest" if nil
print("Hello, \\(display)!")</code>
  </div>

  <h3 class="lesson-h3" style="margin-top:16px">4. Optional Chaining (?.)</h3>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let name: String? = "swift"
let upper = name?.uppercased()  // String? (nil if name is nil)
print(upper ?? "nil")</code>
  </div>
</div>

<div class="lesson-section">
  <div class="lesson-warning"><strong>Warning</strong><p>Avoid forced unwrapping (<code class="lesson-inline-code">value!</code>) unless you are 100% sure the value is not nil. It will crash if nil.</p></div>
</div>
`
  },

  functions: {
    title: 'Functions',
    subtitle: 'Functions are first-class citizens in Swift — they can be stored in variables, passed as arguments, and returned from other functions.',
    prev: 'loops',
    next: 'closures',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Defining Functions</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">func greet(name: String) -> String {
    return "Hello, \\(name)!"
}
print(greet(name: "Swift"))  // Hello, Swift!</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Argument Labels</h2>
  <p class="lesson-p">Swift functions can have an external label and an internal parameter name:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">// External label: "for"    Internal name: "person"
func greet(for person: String, from city: String) {
    print("\\(person) is from \\(city)")
}
greet(for: "Alice", from: "Tokyo")

// Use _ to omit the external label
func add(_ a: Int, _ b: Int) -> Int { a + b }
print(add(3, 4))  // 7</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Default Parameters & Multiple Returns</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">func power(_ base: Int, exp: Int = 2) -> Int {
    var result = 1
    for _ in 0..&lt;exp { result *= base }
    return result
}
print(power(3))       // 9 (uses default exp=2)
print(power(2, exp: 8)) // 256

// Tuple return for multiple values
func minMax(_ arr: [Int]) -> (min: Int, max: Int) {
    (arr.min()!, arr.max()!)
}
let r = minMax([3, 1, 7, 2])
print("Min: \\(r.min), Max: \\(r.max)")</code>
  </div>
</div>
`
  },

  closures: {
    title: 'Closures',
    subtitle: 'Closures are self-contained blocks of code that can be passed around. They capture values from their surrounding scope.',
    prev: 'functions',
    next: 'structs',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Closure Syntax</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">// Full closure syntax
let add: (Int, Int) -> Int = { (a: Int, b: Int) -> Int in
    return a + b
}

// Shorthand argument names ($0, $1, …)
let multiply: (Int, Int) -> Int = { $0 * $1 }

print(add(3, 4))       // 7
print(multiply(3, 4))  // 12</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Trailing Closures &amp; Higher-Order Functions</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let numbers = [5, 2, 8, 1, 9, 3]

// Trailing closure syntax (closure is last arg)
let sorted  = numbers.sorted { $0 &lt; $1 }  // [1,2,3,5,8,9]
let doubled = numbers.map    { $0 * 2 }    // [10,4,16,2,18,6]
let evens   = numbers.filter { $0 % 2 == 0 } // [2,8]
let total   = numbers.reduce(0, +)           // 28

print(sorted)
print(doubled)
print(evens)
print(total)</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Capturing Values</h2>
  <p class="lesson-p">Closures <em>capture</em> values from the surrounding scope:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">func makeCounter() -> () -> Int {
    var count = 0
    return { count += 1; return count }
}

let counter = makeCounter()
print(counter())  // 1
print(counter())  // 2
print(counter())  // 3</code>
  </div>
</div>
`
  },

  structs: {
    title: 'Structs',
    subtitle: 'Structs are value types in Swift — fast, safe, and the preferred way to model data.',
    prev: 'closures',
    next: 'classes',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Defining a Struct</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">struct Point {
    var x: Double
    var y: Double

    // Computed property
    var magnitude: Double {
        (x*x + y*y).squareRoot()
    }

    // mutating method can change properties
    mutating func translate(dx: Double, dy: Double) {
        x += dx
        y += dy
    }
}

var p = Point(x: 3, y: 4)
print("Distance from origin: \\(p.magnitude)")  // 5.0
p.translate(dx: 1, dy: 0)
print("After move: (\\(p.x), \\(p.y))")</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Value Semantics</h2>
  <p class="lesson-p">Structs are <strong>copied</strong> on assignment — changes to a copy don't affect the original:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">var a = Point(x: 0, y: 0)
var b = a         // b is a COPY
b.x = 10
print(a.x)  // 0 — a is unchanged
print(b.x)  // 10</code>
  </div>
  <div class="lesson-tip"><strong>Tip</strong><p>Prefer structs over classes when possible. Most of Swift's standard library (Array, Dictionary, String) is implemented as structs.</p></div>
</div>
`
  },

  classes: {
    title: 'Classes',
    subtitle: 'Classes are reference types that support inheritance, making them ideal for shared, mutable objects.',
    prev: 'structs',
    next: 'enums',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Defining a Class</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">class Vehicle {
    var speed: Int = 0
    var brand: String

    init(brand: String) {
        self.brand = brand
    }

    func describe() {
        print("\\(brand) going \\(speed) km/h")
    }
}

class Car: Vehicle {
    var numDoors: Int

    init(brand: String, doors: Int) {
        self.numDoors = doors
        super.init(brand: brand)
    }

    override func describe() {
        print("\\(brand) (\\(numDoors)-door) at \\(speed) km/h")
    }
}

let car = Car(brand: "Tesla", doors: 4)
car.speed = 100
car.describe()</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Reference Semantics</h2>
  <p class="lesson-p">Classes are <strong>shared</strong> on assignment — both variables point to the same object:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let a = Car(brand: "BMW", doors: 2)
let b = a         // b REFERENCES the same object
b.speed = 200
print(a.speed)    // 200 — a is also changed!</code>
  </div>
</div>
`
  },

  protocols: {
    title: 'Protocols',
    subtitle: 'Protocols define a contract — a set of requirements that types must satisfy. Swift\'s approach to polymorphism.',
    prev: 'enums',
    next: 'extensions',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Defining &amp; Adopting Protocols</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">protocol Greetable {
    var name: String { get }
    func greet() -> String
}

struct Person: Greetable {
    var name: String
    func greet() -> String { "Hi, I'm \\(name)!" }
}

struct Robot: Greetable {
    var name: String
    func greet() -> String { "BEEP BOOP. I AM \\(name.uppercased())." }
}

let beings: [Greetable] = [Person(name: "Alice"), Robot(name: "R2D2")]
for b in beings { print(b.greet()) }</code>
  </div>
</div>

<div class="lesson-section">
  <h2 class="lesson-h2">Protocol Extensions</h2>
  <p class="lesson-p">Add default implementations to protocols:</p>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">protocol Describable {
    var description: String { get }
}

extension Describable {
    func printDescription() {
        print(description)
    }
}

struct Point: Describable {
    var x, y: Double
    var description: String { "(\\(x), \\(y))" }
}

Point(x: 3, y: 4).printDescription()  // (3.0, 4.0)</code>
  </div>
</div>
`
  },

  error: {
    title: 'Error Handling',
    subtitle: 'Swift has a robust error-handling model using throw, try, and catch.',
    prev: 'generics',
    next: 'async',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Defining Errors</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">enum AppError: Error {
    case notFound
    case unauthorized
    case serverError(code: Int)
}

func loadData(from resource: String) throws -> String {
    switch resource {
    case "users":  return "[{\"id\":1}]"
    case "secret": throw AppError.unauthorized
    default:       throw AppError.notFound
    }
}

// do-try-catch
do {
    let data = try loadData(from: "users")
    print("Success: \\(data)")
} catch AppError.unauthorized {
    print("403: Not allowed")
} catch AppError.notFound {
    print("404: Not found")
} catch {
    print("Unknown error: \\(error)")
}

// try? — returns Optional
let result = try? loadData(from: "secret")
print(result ?? "nil")</code>
  </div>
</div>
`
  },

  cheatsheet: {
    title: 'Swift Cheat Sheet',
    subtitle: 'Quick reference for the most commonly used Swift syntax.',
    content: `
<div class="lesson-section">
  <h2 class="lesson-h2">Variables &amp; Types</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">let pi = 3.14          // constant Double
var count: Int = 0     // mutable Int
let name = "Swift"     // String
let isOn = true        // Bool
var x: Double?         // Optional Double</code>
  </div>
</div>
<div class="lesson-section">
  <h2 class="lesson-h2">Control Flow</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">if x > 0 { } else { }

for i in 0..&lt;5 { }
for item in array { }

while condition { }

switch value {
case 1: break
case 2, 3: break
default: break
}</code>
  </div>
</div>
<div class="lesson-section">
  <h2 class="lesson-h2">Collections</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">var arr = [1, 2, 3]
arr.append(4)

var dict = ["a": 1, "b": 2]
dict["c"] = 3

var set: Set = [1, 2, 3]</code>
  </div>
</div>
<div class="lesson-section">
  <h2 class="lesson-h2">Functions &amp; Closures</h2>
  <div class="lesson-code-wrap">
    <button class="lesson-copy-btn" onclick="copyCode(this)">Copy</button>
    <code class="lesson-code">func add(_ a: Int, _ b: Int) -> Int { a + b }

let square: (Int) -> Int = { $0 * $0 }

[1,2,3].map { $0 * 2 }
[1,2,3].filter { $0 > 1 }
[1,2,3].reduce(0, +)</code>
  </div>
</div>
`
  }
};

// Fill in missing lessons with placeholder content
const PLACEHOLDER_LESSONS = ['strings','ifelse','switch','loops','enums','extensions','arrays','dictionaries','sets','generics','async','memory','operators'];
PLACEHOLDER_LESSONS.forEach(key => {
  if (!LESSONS[key]) {
    LESSONS[key] = {
      title: key.charAt(0).toUpperCase() + key.slice(1).replace('-', ' & '),
      subtitle: 'This topic is coming soon. Meanwhile, try related examples in the Playground.',
      content: `<div class="lesson-section">
  <div class="lesson-note"><strong>Coming Soon</strong><p>Full lesson content is being prepared. Use the <a href="playground.html" style="color:var(--google-blue)">Playground</a> to explore this topic with real Swift code.</p></div>
</div>`
    };
  }
});

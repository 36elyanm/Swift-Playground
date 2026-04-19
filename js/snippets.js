const SNIPPETS = {
  hello: `// Hello, World! – the classic first Swift program
print("Hello, World!")
print("Welcome to SwiftLearn!")`,

  variables: `// Variables (var) can change; constants (let) cannot
let name = "Swift"
var version = 5.10
let isAwesome = true

print("Language: \\(name)")
print("Version: \\(version)")
print("Awesome: \\(isAwesome)")

// Type annotations are optional but explicit
var score: Int = 100
let pi: Double = 3.14159
score += 50
print("Score: \\(score), Pi: \\(pi)")`,

  strings: `// Swift strings are powerful and Unicode-safe
let greeting = "Hello"
let who = "Swift"
let message = "\\(greeting), \\(who)! 🎉"
print(message)

// Multi-line strings
let poem = """
  Roses are red,
  Violets are blue,
  Swift is awesome,
  And so are you!
  """
print(poem)

// String operations
print("Length: \\(message.count)")
print("Uppercase: \\(message.uppercased())")
print("Contains 'Swift': \\(message.contains("Swift"))")`,

  optionals: `// Optionals represent a value that may be absent
var name: String? = "Alice"
var age: Int? = nil

// Optional binding with if let
if let unwrapped = name {
    print("Name is: \\(unwrapped)")
} else {
    print("No name provided")
}

// Nil coalescing operator (??)
let displayAge = age ?? 0
print("Age: \\(displayAge)")

// Optional chaining
let upper = name?.uppercased()
print("Upper: \\(upper ?? "nil")")

// Guard let (early exit)
func greet(_ person: String?) {
    guard let p = person else {
        print("Nobody to greet!")
        return
    }
    print("Hello, \\(p)!")
}
greet(name)
greet(nil)`,

  ifelse: `// if / else if / else
let temperature = 22

if temperature < 0 {
    print("Freezing! ❄️")
} else if temperature < 15 {
    print("Cold 🧥")
} else if temperature < 25 {
    print("Perfect weather ☀️")
} else {
    print("Hot! 🔥")
}

// Ternary operator
let label = temperature > 20 ? "warm" : "cool"
print("It is \\(label) today.")

// if as expression (Swift 5.9+)
let emoji = if temperature > 25 { "🔥" } else { "🌤" }
print("Weather: \\(emoji)")`,

  loops: `// For-in loop
for i in 1...5 {
    print("Count: \\(i)")
}

// Half-open range
print("---")
for i in 0..<3 {
    print("Index: \\(i)")
}

// While loop
var n = 1
while n < 32 {
    n *= 2
}
print("First power of 2 ≥ 32: \\(n)")

// repeat-while (like do-while)
var x = 0
repeat {
    x += 1
} while x < 5
print("x after repeat-while: \\(x)")

// Iterating a collection
let fruits = ["Apple", "Banana", "Cherry"]
for (i, fruit) in fruits.enumerated() {
    print("\\(i): \\(fruit)")
}`,

  switch: `// Switch in Swift is exhaustive and powerful
let day = 3

switch day {
case 1: print("Monday")
case 2: print("Tuesday")
case 3: print("Wednesday")
case 4: print("Thursday")
case 5: print("Friday")
case 6, 7: print("Weekend! 🎉")
default: print("Invalid day")
}

// Matching ranges
let score = 87
switch score {
case 90...100: print("A")
case 80..<90:  print("B")
case 70..<80:  print("C")
default:       print("Below C")
}

// Switch on string
let lang = "Swift"
switch lang {
case "Swift":   print("Apple's language 🍎")
case "Python":  print("Snake lover 🐍")
default:        print("Cool choice!")
}`,

  functions: `// Basic function
func greet(name: String) -> String {
    return "Hello, \\(name)!"
}
print(greet(name: "World"))

// Default parameter values
func power(_ base: Int, exponent: Int = 2) -> Int {
    var result = 1
    for _ in 0..<exponent { result *= base }
    return result
}
print(power(3))          // 9
print(power(2, exponent: 8))  // 256

// Multiple return values via tuple
func minMax(_ array: [Int]) -> (min: Int, max: Int) {
    var min = array[0], max = array[0]
    for n in array {
        if n < min { min = n }
        if n > max { max = n }
    }
    return (min, max)
}
let result = minMax([3, 1, 7, 2, 9, 4])
print("Min: \\(result.min), Max: \\(result.max)")

// Variadic parameters
func sum(_ numbers: Int...) -> Int {
    numbers.reduce(0, +)
}
print(sum(1, 2, 3, 4, 5))`,

  closures: `// Closures are self-contained blocks of functionality
let multiply = { (a: Int, b: Int) -> Int in
    return a * b
}
print(multiply(3, 4))

// Trailing closure syntax
let numbers = [5, 2, 8, 1, 9, 3]
let sorted = numbers.sorted { $0 < $1 }
print("Sorted: \\(sorted)")

// Map, filter, reduce
let doubled = numbers.map { $0 * 2 }
print("Doubled: \\(doubled)")

let evens = numbers.filter { $0 % 2 == 0 }
print("Evens: \\(evens)")

let total = numbers.reduce(0, +)
print("Total: \\(total)")

// Capturing values
func makeAdder(addend: Int) -> (Int) -> Int {
    return { $0 + addend }
}
let addFive = makeAdder(addend: 5)
print(addFive(10))   // 15
print(addFive(100))  // 105`,

  structs: `// Structs are value types
struct Point {
    var x: Double
    var y: Double

    func distance(to other: Point) -> Double {
        let dx = x - other.x
        let dy = y - other.y
        return (dx*dx + dy*dy).squareRoot()
    }

    mutating func move(dx: Double, dy: Double) {
        x += dx
        y += dy
    }

    var description: String {
        "(\\(x), \\(y))"
    }
}

var p1 = Point(x: 0, y: 0)
let p2 = Point(x: 3, y: 4)

print("p1: \\(p1.description)")
print("p2: \\(p2.description)")
print("Distance: \\(p1.distance(to: p2))")

p1.move(dx: 1, dy: 1)
print("p1 after move: \\(p1.description)")`,

  classes: `// Classes are reference types with inheritance
class Animal {
    var name: String
    var sound: String

    init(name: String, sound: String) {
        self.name = name
        self.sound = sound
    }

    func speak() {
        print("\\(name) says: \\(sound)!")
    }
}

class Dog: Animal {
    var breed: String

    init(name: String, breed: String) {
        self.breed = breed
        super.init(name: name, sound: "Woof")
    }

    override func speak() {
        print("\\(name) the \\(breed) barks: \\(sound)! 🐶")
    }

    func fetch() {
        print("\\(name) fetches the ball! 🎾")
    }
}

let cat = Animal(name: "Whiskers", sound: "Meow")
let dog = Dog(name: "Buddy", breed: "Labrador")

cat.speak()
dog.speak()
dog.fetch()`,

  enums: `// Enums with associated values
enum Direction {
    case north, south, east, west

    var opposite: Direction {
        switch self {
        case .north: return .south
        case .south: return .north
        case .east:  return .west
        case .west:  return .east
        }
    }
}

let heading = Direction.north
print("Heading: \\(heading)")
print("Opposite: \\(heading.opposite)")

// Enums with associated values
enum Result<T> {
    case success(T)
    case failure(String)
}

func divide(_ a: Double, _ b: Double) -> Result<Double> {
    guard b != 0 else { return .failure("Division by zero") }
    return .success(a / b)
}

switch divide(10, 3) {
case .success(let value): print("Result: \\(value)")
case .failure(let error): print("Error: \\(error)")
}

switch divide(5, 0) {
case .success(let value): print("Result: \\(value)")
case .failure(let error): print("Error: \\(error)")
}`,

  protocols: `// Protocols define a blueprint of methods and properties
protocol Drawable {
    var area: Double { get }
    var perimeter: Double { get }
    func draw()
}

struct Circle: Drawable {
    var radius: Double
    var area: Double { .pi * radius * radius }
    var perimeter: Double { 2 * .pi * radius }
    func draw() { print("Drawing circle with radius \\(radius)") }
}

struct Rectangle: Drawable {
    var width: Double
    var height: Double
    var area: Double { width * height }
    var perimeter: Double { 2 * (width + height) }
    func draw() { print("Drawing \\(width)×\\(height) rectangle") }
}

let shapes: [Drawable] = [Circle(radius: 5), Rectangle(width: 4, height: 6)]

for shape in shapes {
    shape.draw()
    print("  Area: \\(String(format: "%.2f", shape.area))")
    print("  Perimeter: \\(String(format: "%.2f", shape.perimeter))")
}`,

  arrays: `// Arrays are ordered collections
var fruits = ["Apple", "Banana", "Cherry"]
fruits.append("Date")
fruits.insert("Avocado", at: 0)
print(fruits)

// Slices
print(fruits[1...3])

// Useful methods
print("Count: \\(fruits.count)")
print("First: \\(fruits.first ?? "none")")
print("Contains Banana: \\(fruits.contains("Banana"))")

// Functional operations
let lengths = fruits.map { $0.count }
print("Name lengths: \\(lengths)")

let longNames = fruits.filter { $0.count > 5 }
print("Long names: \\(longNames)")

// 2D arrays
let matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
for row in matrix {
    print(row.map { String($0) }.joined(separator: " "))
}`,

  dictionaries: `// Dictionaries are key-value stores
var capitals: [String: String] = [
    "France": "Paris",
    "Japan": "Tokyo",
    "Australia": "Canberra"
]

// Read
print(capitals["Japan"] ?? "Unknown")

// Add / update
capitals["Germany"] = "Berlin"
capitals["France"] = "Paris (updated)"

// Remove
capitals.removeValue(forKey: "France")

print("Capitals: \\(capitals)")
print("Count: \\(capitals.count)")

// Iterating
for (country, capital) in capitals.sorted(by: { $0.key < $1.key }) {
    print("  \\(country) → \\(capital)")
}

// Merge
let more = ["Brazil": "Brasília", "Canada": "Ottawa"]
let merged = capitals.merging(more) { old, _ in old }
print("Total: \\(merged.count) capitals")`,

  generics: `// Generics let you write flexible, reusable code
func swap<T>(_ a: inout T, _ b: inout T) {
    let temp = a
    a = b
    b = temp
}

var x = 10, y = 20
swap(&x, &y)
print("x=\\(x), y=\\(y)")

var hello = "Hello", world = "World"
swap(&hello, &world)
print("\\(hello), \\(world)")

// Generic stack data structure
struct Stack<Element> {
    private var items: [Element] = []

    mutating func push(_ item: Element) { items.append(item) }
    mutating func pop() -> Element? { items.popLast() }
    var top: Element? { items.last }
    var isEmpty: Bool { items.isEmpty }
    var count: Int { items.count }
}

var stack = Stack<Int>()
stack.push(1); stack.push(2); stack.push(3)
print("Top: \\(stack.top!)")
print("Popped: \\(stack.pop()!)")
print("Count: \\(stack.count)")`,

  error: `// Swift error handling with do-try-catch
enum NetworkError: Error {
    case notFound
    case unauthorized
    case serverError(code: Int)
    case unknown
}

func fetchData(from url: String) throws -> String {
    switch url {
    case "users": return "[{\"id\": 1, \"name\": \"Alice\"}]"
    case "secret": throw NetworkError.unauthorized
    case "missing": throw NetworkError.notFound
    default: throw NetworkError.unknown
    }
}

// do-try-catch
do {
    let data = try fetchData(from: "users")
    print("Data: \\(data)")
} catch NetworkError.unauthorized {
    print("Error: Not authorized 🔒")
} catch NetworkError.notFound {
    print("Error: Resource not found 🔍")
} catch {
    print("Error: \\(error)")
}

// try? returns optional
let result = try? fetchData(from: "secret")
print("Optional result: \\(result ?? "nil")")

// Propagating errors
func loadUser() throws -> String {
    try fetchData(from: "users")
}
print(try loadUser())`,

  async: `// Async/Await – modern concurrency in Swift
import Foundation

// Simulated async function
func fetchUserName(id: Int) async -> String {
    // In real code, this would be a network request
    let names = ["Alice", "Bob", "Charlie", "Diana"]
    return id < names.count ? names[id] : "Unknown"
}

func fetchUserAge(id: Int) async -> Int {
    let ages = [28, 34, 22, 41]
    return id < ages.count ? ages[id] : 0
}

// async let runs tasks in parallel
func loadUserProfile(id: Int) async {
    async let name = fetchUserName(id: id)
    async let age = fetchUserAge(id: id)

    let (n, a) = await (name, age)
    print("User \\(id): \\(n), age \\(a)")
}

// Task wraps async work
Task {
    await loadUserProfile(id: 0)
    await loadUserProfile(id: 1)
    await loadUserProfile(id: 2)
    print("All profiles loaded ✅")
}

// Keep the program alive briefly
Thread.sleep(forTimeInterval: 1)
`
};

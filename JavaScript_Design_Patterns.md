# JavaScript Design Patterns Guide

## Table of Contents

1. [Singleton Pattern](#singleton-pattern)
2. [Proxy Pattern](#proxy-pattern)
3. [Prototype Pattern](#prototype-pattern)
4. [Observer Pattern](#observer-pattern)
5. [Module Pattern](#module-pattern)
6. [Mixin Pattern](#mixin-pattern)
7. [Mediator Pattern](#mediator-pattern)
8. [Flyweight Pattern](#flyweight-pattern)
9. [Factory Pattern](#factory-pattern)
10. [Command Pattern](#command-pattern)

---

## Singleton Pattern

### Definition

The Singleton pattern ensures that a class has only one instance and provides a global point of access to that instance.

### Code Example

```javascript
class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }

    this.data = [];
    Singleton.instance = this;
    return this;
  }

  addData(item) {
    this.data.push(item);
  }

  getData() {
    return this.data;
  }
}

// Usage
const instance1 = new Singleton();
const instance2 = new Singleton();

instance1.addData("First item");
console.log(instance2.getData()); // ["First item"]
console.log(instance1 === instance2); // true

// Modern ES6 approach
const singleton = (() => {
  let instance;

  return {
    getInstance() {
      if (!instance) {
        instance = {
          data: [],
          addData(item) {
            this.data.push(item);
          },
          getData() {
            return this.data;
          },
        };
      }
      return instance;
    },
  };
})();
```

### Use Cases

- **Database connections**: Ensure only one connection pool
- **Configuration objects**: Global app settings
- **Logging services**: Single logger instance
- **Cache management**: Single cache instance

### Benefits

- Controlled access to sole instance
- Reduced memory footprint
- Global access point

---

## Proxy Pattern

### Definition

The Proxy pattern provides a placeholder or surrogate for another object to control access to it.

### Code Example

```javascript
// Target object
const user = {
  name: "John",
  email: "john@example.com",
  age: 25,
};

// Proxy with validation
const userProxy = new Proxy(user, {
  get(target, property) {
    console.log(`Getting ${property}: ${target[property]}`);
    return target[property];
  },

  set(target, property, value) {
    if (property === "age" && typeof value !== "number") {
      throw new Error("Age must be a number");
    }

    if (property === "email" && !value.includes("@")) {
      throw new Error("Invalid email format");
    }

    console.log(`Setting ${property} to ${value}`);
    target[property] = value;
    return true;
  },
});

// Usage
console.log(userProxy.name); // Getting name: John
userProxy.age = 30; // Setting age to 30
// userProxy.age = "thirty"; // Error: Age must be a number

// API Proxy example
class APIProxy {
  constructor() {
    this.cache = new Map();
  }

  async fetchData(url) {
    if (this.cache.has(url)) {
      console.log("Returning cached data");
      return this.cache.get(url);
    }

    console.log("Fetching from API");
    const data = await fetch(url).then((res) => res.json());
    this.cache.set(url, data);
    return data;
  }
}
```

### Use Cases

- **Caching**: Cache expensive operations
- **Validation**: Input validation before setting properties
- **Logging**: Log property access/modification
- **Lazy loading**: Load resources only when needed

### Benefits

- Add functionality without changing original object
- Control access to objects
- Implement caching and validation easily

---

## Prototype Pattern

### Definition

The Prototype pattern creates objects by cloning existing instances rather than creating new instances from scratch.

### Code Example

```javascript
// Prototype object
const carPrototype = {
  init(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
    return this;
  },

  clone() {
    return Object.create(this);
  },

  getInfo() {
    return `${this.year} ${this.make} ${this.model}`;
  },
};

// Usage
const car1 = Object.create(carPrototype).init("Toyota", "Camry", 2020);
const car2 = car1.clone().init("Honda", "Civic", 2021);

console.log(car1.getInfo()); // 2020 Toyota Camry
console.log(car2.getInfo()); // 2021 Honda Civic

// Class-based prototype
class Shape {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  clone() {
    return Object.create(
      Object.getPrototypeOf(this),
      Object.getOwnPropertyDescriptors(this)
    );
  }

  move(dx, dy) {
    this.x += dx;
    this.y += dy;
  }
}

class Circle extends Shape {
  constructor(x, y, radius) {
    super(x, y);
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
  }
}

// Usage
const circle1 = new Circle(10, 20, 5);
const circle2 = circle1.clone();
circle2.radius = 10;

console.log(circle1.area()); // 78.54
console.log(circle2.area()); // 314.16
```

### Use Cases

- **Complex object creation**: When creating objects is expensive
- **Configuration objects**: Clone default configurations
- **Game development**: Clone game entities
- **Document templates**: Clone document structures

### Benefits

- Avoid expensive initialization
- Create objects without knowing their exact class
- Add/remove objects at runtime

---

## Observer Pattern

### Definition

The Observer pattern defines a one-to-many dependency between objects so that when one object changes state, all dependents are notified automatically.

### Code Example

```javascript
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  notify(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

class Observer {
  constructor(name) {
    this.name = name;
  }

  update(data) {
    console.log(`${this.name} received: ${data}`);
  }
}

// Usage
const newsletter = new Subject();

const subscriber1 = new Observer("Alice");
const subscriber2 = new Observer("Bob");

newsletter.subscribe(subscriber1);
newsletter.subscribe(subscriber2);

newsletter.notify("New article published!");
// Alice received: New article published!
// Bob received: New article published!

// Real-world example: Event System
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((cb) => cb !== callback);
    }
  }

  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach((callback) => callback(data));
    }
  }
}

// Usage
const emitter = new EventEmitter();

const loginHandler = (user) => console.log(`User ${user} logged in`);
const analyticsHandler = (user) => console.log(`Track login: ${user}`);

emitter.on("login", loginHandler);
emitter.on("login", analyticsHandler);

emitter.emit("login", "John");
// User John logged in
// Track login: John
```

### Use Cases

- **Event systems**: DOM events, custom events
- **Model-View architectures**: Update views when model changes
- **Real-time notifications**: Chat applications, live updates
- **State management**: Redux, MobX

### Benefits

- Loose coupling between objects
- Dynamic relationships
- Open/closed principle compliance

---

## Module Pattern

### Definition

The Module pattern encapsulates related functionality into a single unit, providing public and private methods while maintaining a clean global namespace.

### Code Example

```javascript
// IIFE Module Pattern
const CalculatorModule = (() => {
  // Private variables and functions
  let result = 0;

  const log = (operation, value) => {
    console.log(`${operation}: ${value}`);
  };

  // Public API
  return {
    add(value) {
      result += value;
      log("ADD", value);
      return this;
    },

    subtract(value) {
      result -= value;
      log("SUBTRACT", value);
      return this;
    },

    multiply(value) {
      result *= value;
      log("MULTIPLY", value);
      return this;
    },

    getResult() {
      return result;
    },

    reset() {
      result = 0;
      log("RESET", 0);
      return this;
    },
  };
})();

// Usage
CalculatorModule.add(10) // ADD: 10
  .multiply(2) // MULTIPLY: 2
  .subtract(5); // SUBTRACT: 5

console.log(CalculatorModule.getResult()); // 15

// ES6 Module Pattern
class UserModule {
  #users = [];
  #currentId = 1;

  createUser(name, email) {
    const user = {
      id: this.#currentId++,
      name,
      email,
      createdAt: new Date(),
    };
    this.#users.push(user);
    return user;
  }

  getUserById(id) {
    return this.#users.find((user) => user.id === id);
  }

  getAllUsers() {
    return [...this.#users]; // Return copy to prevent mutation
  }

  updateUser(id, updates) {
    const userIndex = this.#users.findIndex((user) => user.id === id);
    if (userIndex !== -1) {
      this.#users[userIndex] = { ...this.#users[userIndex], ...updates };
      return this.#users[userIndex];
    }
    return null;
  }

  deleteUser(id) {
    const userIndex = this.#users.findIndex((user) => user.id === id);
    if (userIndex !== -1) {
      return this.#users.splice(userIndex, 1)[0];
    }
    return null;
  }
}

// Usage
const userManager = new UserModule();
const user1 = userManager.createUser("Alice", "alice@example.com");
const user2 = userManager.createUser("Bob", "bob@example.com");

console.log(userManager.getAllUsers()); // [user1, user2]
```

### Use Cases

- **Namespace management**: Organize related functionality
- **Data privacy**: Hide implementation details
- **Library development**: Create reusable modules
- **Application structure**: Organize large applications

### Benefits

- Encapsulation and data privacy
- Namespace pollution prevention
- Code organization and reusability

---

## Mixin Pattern

### Definition

The Mixin pattern allows objects to be extended with additional functionality from other objects without using inheritance.

### Code Example

```javascript
// Mixin objects
const CanFly = {
  fly() {
    console.log(`${this.name} is flying`);
  },

  land() {
    console.log(`${this.name} has landed`);
  },
};

const CanSwim = {
  swim() {
    console.log(`${this.name} is swimming`);
  },

  dive() {
    console.log(`${this.name} is diving`);
  },
};

const CanWalk = {
  walk() {
    console.log(`${this.name} is walking`);
  },

  run() {
    console.log(`${this.name} is running`);
  },
};

// Mixin function
function mixin(target, ...sources) {
  Object.assign(target, ...sources);
  return target;
}

// Base classes
class Bird {
  constructor(name) {
    this.name = name;
  }
}

class Fish {
  constructor(name) {
    this.name = name;
  }
}

class Duck {
  constructor(name) {
    this.name = name;
  }
}

// Apply mixins
mixin(Bird.prototype, CanFly, CanWalk);
mixin(Fish.prototype, CanSwim);
mixin(Duck.prototype, CanFly, CanSwim, CanWalk);

// Usage
const eagle = new Bird("Eagle");
eagle.fly(); // Eagle is flying
eagle.walk(); // Eagle is walking

const salmon = new Fish("Salmon");
salmon.swim(); // Salmon is swimming

const mallard = new Duck("Mallard");
mallard.fly(); // Mallard is flying
mallard.swim(); // Mallard is swimming
mallard.walk(); // Mallard is walking

// Factory function with mixins
function createLogger() {
  return {
    log(message) {
      console.log(`[LOG] ${new Date().toISOString()}: ${message}`);
    },
  };
}

function createValidator() {
  return {
    validate(data, rules) {
      // Validation logic
      return Object.keys(rules).every((key) => {
        return rules[key](data[key]);
      });
    },
  };
}

function createAPIClient(baseURL) {
  const client = {
    baseURL,
    async get(endpoint) {
      // GET request logic
      return `GET ${this.baseURL}${endpoint}`;
    },
    async post(endpoint, data) {
      // POST request logic
      return `POST ${this.baseURL}${endpoint}`;
    },
  };

  // Apply mixins
  return Object.assign(client, createLogger(), createValidator());
}

// Usage
const api = createAPIClient("https://api.example.com");
api.log("API client created"); // [LOG] 2023-...: API client created
```

### Use Cases

- **Multiple inheritance**: When objects need multiple capabilities
- **Code reuse**: Share functionality across different classes
- **Plugin systems**: Add optional features to objects
- **Composition over inheritance**: Flexible object composition

### Benefits

- Flexible composition
- Code reuse without inheritance
- Mix and match capabilities

---

## Mediator Pattern

### Definition

The Mediator pattern defines how a set of objects interact with each other by promoting loose coupling through a mediator object.

### Code Example

```javascript
class ChatMediator {
  constructor() {
    this.users = [];
    this.rooms = new Map();
  }

  addUser(user) {
    this.users.push(user);
    user.setMediator(this);
  }

  createRoom(roomName) {
    if (!this.rooms.has(roomName)) {
      this.rooms.set(roomName, []);
    }
  }

  joinRoom(user, roomName) {
    this.createRoom(roomName);
    const room = this.rooms.get(roomName);
    if (!room.includes(user)) {
      room.push(user);
      this.notify(`${user.name} joined ${roomName}`, roomName, user);
    }
  }

  leaveRoom(user, roomName) {
    const room = this.rooms.get(roomName);
    if (room) {
      const index = room.indexOf(user);
      if (index !== -1) {
        room.splice(index, 1);
        this.notify(`${user.name} left ${roomName}`, roomName, user);
      }
    }
  }

  sendMessage(message, roomName, sender) {
    const room = this.rooms.get(roomName);
    if (room) {
      room.forEach((user) => {
        if (user !== sender) {
          user.receive(message, sender.name, roomName);
        }
      });
    }
  }

  notify(message, roomName, excludeUser = null) {
    const room = this.rooms.get(roomName);
    if (room) {
      room.forEach((user) => {
        if (user !== excludeUser) {
          user.receive(`[SYSTEM] ${message}`, "System", roomName);
        }
      });
    }
  }
}

class User {
  constructor(name) {
    this.name = name;
    this.mediator = null;
  }

  setMediator(mediator) {
    this.mediator = mediator;
  }

  joinRoom(roomName) {
    this.mediator.joinRoom(this, roomName);
  }

  leaveRoom(roomName) {
    this.mediator.leaveRoom(this, roomName);
  }

  sendMessage(message, roomName) {
    console.log(`${this.name} sends: "${message}" to ${roomName}`);
    this.mediator.sendMessage(message, roomName, this);
  }

  receive(message, senderName, roomName) {
    console.log(
      `${this.name} received in ${roomName} from ${senderName}: "${message}"`
    );
  }
}

// Usage
const chatMediator = new ChatMediator();

const alice = new User("Alice");
const bob = new User("Bob");
const charlie = new User("Charlie");

chatMediator.addUser(alice);
chatMediator.addUser(bob);
chatMediator.addUser(charlie);

alice.joinRoom("general");
bob.joinRoom("general");
charlie.joinRoom("general");

alice.sendMessage("Hello everyone!", "general");
// Alice sends: "Hello everyone!" to general
// Bob received in general from Alice: "Hello everyone!"
// Charlie received in general from Alice: "Hello everyone!"

// Air Traffic Control example
class AirTrafficControl {
  constructor() {
    this.aircrafts = [];
  }

  registerAircraft(aircraft) {
    this.aircrafts.push(aircraft);
    aircraft.setATC(this);
  }

  requestLanding(aircraft) {
    console.log(`ATC: ${aircraft.callSign} cleared for landing on runway 1`);
    this.notifyOthers(aircraft, `${aircraft.callSign} is landing`);
  }

  requestTakeoff(aircraft) {
    console.log(`ATC: ${aircraft.callSign} cleared for takeoff on runway 2`);
    this.notifyOthers(aircraft, `${aircraft.callSign} is taking off`);
  }

  notifyOthers(excludeAircraft, message) {
    this.aircrafts.forEach((aircraft) => {
      if (aircraft !== excludeAircraft) {
        aircraft.receiveNotification(message);
      }
    });
  }
}

class Aircraft {
  constructor(callSign) {
    this.callSign = callSign;
    this.atc = null;
  }

  setATC(atc) {
    this.atc = atc;
  }

  requestLanding() {
    this.atc.requestLanding(this);
  }

  requestTakeoff() {
    this.atc.requestTakeoff(this);
  }

  receiveNotification(message) {
    console.log(`${this.callSign} notified: ${message}`);
  }
}
```

### Use Cases

- **Chat systems**: Coordinate communication between users
- **GUI components**: Coordinate interactions between UI elements
- **Workflow systems**: Orchestrate complex business processes
- **Game development**: Manage interactions between game entities

### Benefits

- Reduced coupling between objects
- Centralized control logic
- Easier to maintain and extend

---

## Flyweight Pattern

### Definition

The Flyweight pattern minimizes memory usage by sharing efficiently among multiple similar objects.

### Code Example

```javascript
// Flyweight class
class CharacterFlyweight {
  constructor(char, font, size) {
    this.char = char;
    this.font = font;
    this.size = size;
  }

  render(context, x, y, color) {
    context.fillStyle = color;
    context.font = `${this.size}px ${this.font}`;
    context.fillText(this.char, x, y);
  }
}

// Flyweight Factory
class CharacterFactory {
  constructor() {
    this.flyweights = new Map();
  }

  getFlyweight(char, font, size) {
    const key = `${char}-${font}-${size}`;

    if (!this.flyweights.has(key)) {
      this.flyweights.set(key, new CharacterFlyweight(char, font, size));
    }

    return this.flyweights.get(key);
  }

  getSize() {
    return this.flyweights.size;
  }
}

// Context class
class Character {
  constructor(char, font, size, x, y, color) {
    this.flyweight = characterFactory.getFlyweight(char, font, size);
    this.x = x;
    this.y = y;
    this.color = color;
  }

  render(context) {
    this.flyweight.render(context, this.x, this.y, this.color);
  }
}

// Text Editor
class TextEditor {
  constructor() {
    this.characters = [];
  }

  addCharacter(char, font, size, x, y, color) {
    const character = new Character(char, font, size, x, y, color);
    this.characters.push(character);
  }

  render(context) {
    this.characters.forEach((char) => char.render(context));
  }

  getCharacterCount() {
    return this.characters.length;
  }
}

// Usage
const characterFactory = new CharacterFactory();
const editor = new TextEditor();

// Add characters
editor.addCharacter("H", "Arial", 12, 10, 20, "black");
editor.addCharacter("e", "Arial", 12, 22, 20, "black");
editor.addCharacter("l", "Arial", 12, 34, 20, "black");
editor.addCharacter("l", "Arial", 12, 46, 20, "black");
editor.addCharacter("o", "Arial", 12, 58, 20, "black");

console.log(`Characters: ${editor.getCharacterCount()}`); // 5
console.log(`Flyweights: ${characterFactory.getSize()}`); // 4 (l is reused)

// Particle System Example
class ParticleType {
  constructor(color, sprite) {
    this.color = color;
    this.sprite = sprite;
  }

  render(context, x, y, velocity, lifespan) {
    // Render particle using intrinsic state (color, sprite)
    // and extrinsic state (x, y, velocity, lifespan)
    context.fillStyle = this.color;
    context.fillRect(x, y, 4, 4);
  }
}

class ParticleTypeFactory {
  constructor() {
    this.particleTypes = new Map();
  }

  getParticleType(color, sprite) {
    const key = `${color}-${sprite}`;

    if (!this.particleTypes.has(key)) {
      this.particleTypes.set(key, new ParticleType(color, sprite));
    }

    return this.particleTypes.get(key);
  }
}

class Particle {
  constructor(x, y, velocity, color, sprite) {
    this.x = x;
    this.y = y;
    this.velocity = velocity;
    this.lifespan = 100;
    this.type = particleTypeFactory.getParticleType(color, sprite);
  }

  update() {
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.lifespan--;
  }

  render(context) {
    this.type.render(context, this.x, this.y, this.velocity, this.lifespan);
  }

  isDead() {
    return this.lifespan <= 0;
  }
}

const particleTypeFactory = new ParticleTypeFactory();
```

### Use Cases

- **Text rendering**: Share character fonts and styles
- **Game development**: Particle systems, tile maps
- **Graphics applications**: Icon libraries, symbol management
- **Web applications**: Reusable UI components

### Benefits

- Significant memory savings
- Improved performance with large numbers of objects
- Separation of intrinsic and extrinsic state

---

## Factory Pattern

### Definition

The Factory pattern creates objects without exposing the instantiation logic and refers to newly created objects using a common interface.

### Code Example

```javascript
// Simple Factory
class VehicleFactory {
  static createVehicle(type, options = {}) {
    switch (type) {
      case "car":
        return new Car(options);
      case "motorcycle":
        return new Motorcycle(options);
      case "truck":
        return new Truck(options);
      default:
        throw new Error(`Vehicle type ${type} is not supported`);
    }
  }
}

// Vehicle classes
class Vehicle {
  constructor(options) {
    this.make = options.make || "";
    this.model = options.model || "";
    this.year = options.year || new Date().getFullYear();
  }

  start() {
    console.log(`${this.make} ${this.model} is starting`);
  }

  stop() {
    console.log(`${this.make} ${this.model} is stopping`);
  }
}

class Car extends Vehicle {
  constructor(options) {
    super(options);
    this.doors = options.doors || 4;
    this.type = "car";
  }

  openTrunk() {
    console.log("Trunk opened");
  }
}

class Motorcycle extends Vehicle {
  constructor(options) {
    super(options);
    this.engineSize = options.engineSize || 250;
    this.type = "motorcycle";
  }

  wheelie() {
    console.log("Doing a wheelie!");
  }
}

class Truck extends Vehicle {
  constructor(options) {
    super(options);
    this.loadCapacity = options.loadCapacity || 1000;
    this.type = "truck";
  }

  loadCargo() {
    console.log("Loading cargo");
  }
}

// Usage
const car = VehicleFactory.createVehicle("car", {
  make: "Toyota",
  model: "Camry",
  doors: 4,
});

const motorcycle = VehicleFactory.createVehicle("motorcycle", {
  make: "Harley Davidson",
  model: "Street 750",
  engineSize: 750,
});

car.start(); // Toyota Camry is starting
motorcycle.wheelie(); // Doing a wheelie!

// Abstract Factory Pattern
class UIThemeFactory {
  createButton() {
    throw new Error("createButton method must be implemented");
  }

  createInput() {
    throw new Error("createInput method must be implemented");
  }

  createDialog() {
    throw new Error("createDialog method must be implemented");
  }
}

// Light Theme Factory
class LightThemeFactory extends UIThemeFactory {
  createButton() {
    return new LightButton();
  }

  createInput() {
    return new LightInput();
  }

  createDialog() {
    return new LightDialog();
  }
}

// Dark Theme Factory
class DarkThemeFactory extends UIThemeFactory {
  createButton() {
    return new DarkButton();
  }

  createInput() {
    return new DarkInput();
  }

  createDialog() {
    return new DarkDialog();
  }
}

// UI Components
class LightButton {
  render() {
    return '<button class="light-button">Click me</button>';
  }
}

class DarkButton {
  render() {
    return '<button class="dark-button">Click me</button>';
  }
}

class LightInput {
  render() {
    return '<input class="light-input" type="text" />';
  }
}

class DarkInput {
  render() {
    return '<input class="dark-input" type="text" />';
  }
}

class LightDialog {
  render() {
    return '<div class="light-dialog">Light Dialog</div>';
  }
}

class DarkDialog {
  render() {
    return '<div class="dark-dialog">Dark Dialog</div>';
  }
}

// Theme Manager
class ThemeManager {
  constructor(theme = "light") {
    this.setTheme(theme);
  }

  setTheme(theme) {
    switch (theme) {
      case "light":
        this.factory = new LightThemeFactory();
        break;
      case "dark":
        this.factory = new DarkThemeFactory();
        break;
      default:
        throw new Error(`Theme ${theme} is not supported`);
    }
  }

  createUI() {
    return {
      button: this.factory.createButton(),
      input: this.factory.createInput(),
      dialog: this.factory.createDialog(),
    };
  }
}

// Usage
const themeManager = new ThemeManager("dark");
const ui = themeManager.createUI();

console.log(ui.button.render()); // <button class="dark-button">Click me</button>
console.log(ui.input.render()); // <input class="dark-input" type="text" />
```

### Use Cases

- **Object creation**: When the exact types and dependencies are unknown until runtime
- **Library/Framework development**: Create objects based on configuration
- **Plugin systems**: Dynamically create different types of plugins
- **Testing**: Create mock objects for different scenarios

### Benefits

- Encapsulates object creation logic
- Promotes loose coupling
- Makes code more flexible and extensible

---

## Command Pattern

### Definition

The Command pattern encapsulates a request as an object, allowing you to parameterize clients with different requests, queue operations, and support undo functionality.

### Code Example

```javascript
// Command interface
class Command {
  execute() {
    throw new Error("Execute method must be implemented");
  }

  undo() {
    throw new Error("Undo method must be implemented");
  }
}

// Receiver
class TextEditor {
  constructor() {
    this.content = "";
  }

  write(text) {
    this.content += text;
  }

  delete(length) {
    this.content = this.content.slice(0, -length);
  }

  getContent() {
    return this.content;
  }
}

// Concrete Commands
class WriteCommand extends Command {
  constructor(receiver, text) {
    super();
    this.receiver = receiver;
    this.text = text;
  }

  execute() {
    this.receiver.write(this.text);
  }

  undo() {
    this.receiver.delete(this.text.length);
  }
}

class DeleteCommand extends Command {
  constructor(receiver, length) {
    super();
    this.receiver = receiver;
    this.length = length;
    this.deletedText = "";
  }

  execute() {
    const content = this.receiver.getContent();
    this.deletedText = content.slice(-this.length);
    this.receiver.delete(this.length);
  }

  undo() {
    this.receiver.write(this.deletedText);
  }
}

// Invoker
class EditorInvoker {
  constructor() {
    this.history = [];
    this.currentPosition = -1;
  }

  executeCommand(command) {
    // Remove any commands after current position
    this.history = this.history.slice(0, this.currentPosition + 1);

    command.execute();
    this.history.push(command);
    this.currentPosition++;
  }

  undo() {
    if (this.currentPosition >= 0) {
      const command = this.history[this.currentPosition];
      command.undo();
      this.currentPosition--;
    }
  }

  redo() {
    if (this.currentPosition < this.history.length - 1) {
      this.currentPosition++;
      const command = this.history[this.currentPosition];
      command.execute();
    }
  }
}

// Usage
const editor = new TextEditor();
const invoker = new EditorInvoker();

const writeHello = new WriteCommand(editor, "Hello ");
const writeWorld = new WriteCommand(editor, "World!");
const deleteChars = new DeleteCommand(editor, 6);

invoker.executeCommand(writeHello);
console.log(editor.getContent()); // "Hello "

invoker.executeCommand(writeWorld);
console.log(editor.getContent()); // "Hello World!"

invoker.executeCommand(deleteChars);
console.log(editor.getContent()); // "Hello "

invoker.undo();
console.log(editor.getContent()); // "Hello World!"

invoker.undo();
console.log(editor.getContent()); // "Hello "

invoker.redo();
console.log(editor.getContent()); // "Hello World!"

// Smart Home Example
class Light {
  constructor(location) {
    this.location = location;
    this.isOn = false;
  }

  turnOn() {
    this.isOn = true;
    console.log(`${this.location} light is ON`);
  }

  turnOff() {
    this.isOn = false;
    console.log(`${this.location} light is OFF`);
  }
}

class LightOnCommand extends Command {
  constructor(light) {
    super();
    this.light = light;
  }

  execute() {
    this.light.turnOn();
  }

  undo() {
    this.light.turnOff();
  }
}

class LightOffCommand extends Command {
  constructor(light) {
    super();
    this.light = light;
  }

  execute() {
    this.light.turnOff();
  }

  undo() {
    this.light.turnOn();
  }
}

// Macro Command
class MacroCommand extends Command {
  constructor(commands) {
    super();
    this.commands = commands;
  }

  execute() {
    this.commands.forEach((command) => command.execute());
  }

  undo() {
    // Undo in reverse order
    for (let i = this.commands.length - 1; i >= 0; i--) {
      this.commands[i].undo();
    }
  }
}

// Remote Control
class RemoteControl {
  constructor() {
    this.commands = new Array(7).fill(null);
    this.lastCommand = null;
  }

  setCommand(slot, command) {
    this.commands[slot] = command;
  }

  pressButton(slot) {
    if (this.commands[slot]) {
      this.commands[slot].execute();
      this.lastCommand = this.commands[slot];
    }
  }

  pressUndo() {
    if (this.lastCommand) {
      this.lastCommand.undo();
    }
  }
}

// Usage
const livingRoomLight = new Light("Living Room");
const kitchenLight = new Light("Kitchen");
const bedroomLight = new Light("Bedroom");

const livingRoomLightOn = new LightOnCommand(livingRoomLight);
const kitchenLightOn = new LightOnCommand(kitchenLight);
const bedroomLightOn = new LightOnCommand(bedroomLight);

const allLightsOn = new MacroCommand([
  livingRoomLightOn,
  kitchenLightOn,
  bedroomLightOn,
]);

const remote = new RemoteControl();
remote.setCommand(0, allLightsOn);

remote.pressButton(0);
// Living Room light is ON
// Kitchen light is ON
// Bedroom light is ON

remote.pressUndo();
// Bedroom light is OFF
// Kitchen light is OFF
// Living Room light is OFF
```

### Use Cases

- **Undo/Redo operations**: Text editors, image editors
- **Macro recording**: Recording and replaying sequences of operations
- **Queue operations**: Task scheduling, job queues
- **Remote procedure calls**: Network operations, API calls

### Benefits

- Decouples sender and receiver
- Supports undo/redo operations
- Allows queuing and logging of requests
- Supports macro commands

---

## Conclusion

These design patterns provide proven solutions to common programming problems. They help create more maintainable, scalable, and reusable code. Choose the appropriate pattern based on your specific use case and requirements.

### Key Takeaways:

- **Creational Patterns** (Singleton, Factory, Prototype): Deal with object creation
- **Structural Patterns** (Proxy, Flyweight, Mixin): Deal with object composition
- **Behavioral Patterns** (Observer, Command, Mediator): Deal with object interaction and responsibility

Remember that patterns are tools, not rules. Use them when they solve a real problem and improve your code's design.

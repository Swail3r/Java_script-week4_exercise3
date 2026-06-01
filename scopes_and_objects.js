// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount = 10;
  console.log("Inside function - localCount:", localCount);
  console.log("Inside function - globalCount:", globalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyBothVariables() {
  globalCount = globalCount + 1;
  console.log("globalCount is now:", globalCount);
  
  let localVariable = 5;
  localVariable = localVariable + 10;
  console.log("localVariable is now:", localVariable);
}

// TODO: Create a Student constructor function
function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
}

// TODO: Create several student instances
let student1 = new Student("Alice", 20, "A");
let student2 = new Student("Bob", 19, "B");
let student3 = new Student("Charlie", 21, "A");

// TODO: Create an object literal with nested properties
let school = {
  name: "Tech Academy",
  city: "San Francisco",
  address: {
    street: "123 Main St",
    zipCode: "94105"
  }
};

// Print out what we created
console.log("Global count:", globalCount);
demonstrateLocalScope();
modifyBothVariables();

console.log("\nStudent 1:", student1);
console.log("Student 2:", student2);

console.log("\nSchool:", school);
console.log("School name:", school.name);
console.log("School address:", school.address.street);

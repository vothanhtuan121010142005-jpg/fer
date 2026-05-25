// ===============================
// 1. PEOPLE ARRAY
// ===============================

  var people = [
  { name: 'Jack', age: 50 },
  { name: 'Michael', age: 9 },
  { name: 'John', age: 40 },
  { name: 'Ann', age: 19 },
  { name: 'Elisabeth', age: 16 }
];

// Find first teenager
const firstTeenager = people.find(
  person => person.age >= 10 && person.age <= 20
);

console.log("First teenager:");
console.log(firstTeenager);

// Find all teenagers
const allTeenagers = people.filter(
  person => person.age >= 10 && person.age <= 20
);

console.log("\nAll teenagers:");
console.log(allTeenagers);

// Check if every person is teenager
const everyTeenager = people.every(
  person => person.age >= 10 && person.age <= 20
);

console.log("\nEvery person is teenager:");
console.log(everyTeenager);

// Check if any person is teenager
const anyTeenager = people.some(
  person => person.age >= 10 && person.age <= 20
);

console.log("\nAny person is teenager:");
console.log(anyTeenager);


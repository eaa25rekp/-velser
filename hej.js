"use strict";

const person = { firstname: "Maria", age: 28 };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}

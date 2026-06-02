import { HashMap } from "./hashMap.js";

const hashmap = new HashMap();

hashmap.set('apple', 'red');
hashmap.set('banana', 'yellow');
hashmap.set('carrot', 'orange');
hashmap.set('dog', 'brown');
hashmap.set('elephant', 'gray');
hashmap.set('frog', 'green');
hashmap.set('grape', 'purple');
hashmap.set('hat', 'black');
hashmap.set('ice cream', 'white');
hashmap.set('jacket', 'blue');
hashmap.set('kite', 'pink');
hashmap.set('lion', 'golden');

console.log(hashmap.entries());
console.log(hashmap.length());
console.log(hashmap.getCapacity());

hashmap.set("moon", "silver");

console.log(hashmap.entries());
console.log(hashmap.length());
console.log(hashmap.getCapacity());

// console.log(hashmap.get("hat"));
// console.log(hashmap.has("moon"));
// console.log(hashmap.get("rubber"));
// console.log(hashmap.has("diamond"));

console.log(hashmap.remove("jacket"));
console.log(hashmap.remove("diamond"));
console.log(hashmap.entries());
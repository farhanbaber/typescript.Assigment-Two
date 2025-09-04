"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// array method
var arr = ["apple", "banana", "kiwi"];
console.log(arr);
// num method
var num = [1, 2, 3, 4];
console.log(num);
// length method
var a = 123456789;
var length = a.toString().length;
console.log(length);
// to upeer case
var b = "hadaf college";
b = b.toString().toUpperCase();
console.log(b);
// to lower case
var c = "FARHAN baber";
c = c.toString().toLowerCase();
console.log(c);
// slice method
var d = ["apple", "kiwi", "mango", "orange"];
var result = d.splice(0, 2);
console.log(result); // result 1
console.log(d); // result 2
// push method
var e = ["apple", "kiwi"];
e.push("orange");
console.log(e);
// pop method
var f = ["apple", "grapes"];
f.pop();
console.log(f);
// shift method
var add = [1, 2, 3];
add.shift();
console.log(add);
// unshift method
var j = ["civic", "grndi"];
j.unshift("fortuner");
console.log(j);

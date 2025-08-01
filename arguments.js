function sum(a, b, c) {
    const arg = [...arguments];
    // console.log(arg);
    const result = a + b + c;
    return result
}
const total = sum(45, 55, 10, 30, 33, 2);
// console.log(total);

let num1 = 5;
let num2 = 7;

function multiple(a, b) {
    a = 27;
    const result = a * b;
    return result;
}
const output = multiple(num1, num2);
// console.log(output);




let student1 = { name: 'ananta', partner: 'barsha' };
let student2 = { name: 'siam', partner: 'anika' };

function makeMovie(couple1, couple2) {
    couple1.name = 'ononto';
    couple2.partner = 'mim';
}
console.log(student1, student2);
makeMovie(student1, student2);
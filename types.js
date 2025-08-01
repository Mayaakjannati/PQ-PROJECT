// intjer a=5;
// string b = 'hello'
// booleam c = True;
// object student = {name:'sumaiya', id: 55};
// string [] friends = ['abul','babul'];
// intejer [] numbers = [32,44,42];

// dynamic type programming

// primitive type
const a = 5;
const b = 'hello';
const c = true;


// Non-primitive type
const student = { name: 'jannat', id: 55 };
const friends = ['maria', 'beli'];
const numbers = [2, 5, 6, 2];

console.log(typeof a, typeof b, typeof c, typeof student, typeof friends, typeof numbers);

let x = 5;
let y = x;
console.log(x, y);
y = 7;
console.log(x, y);


let p = { job: 'Web Dev' }
let q = p;
// q = { job: 'Back End' }
q.job = 'front End Dev';
console.log(p, q);


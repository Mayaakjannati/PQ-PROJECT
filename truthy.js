// *
// Truthy
// 1.true
//    2.any positive and negative number will be truthy
// 3.any string
// 4. '0' or 'false'
// {}
// []



// falsy 
//   1.false
// 2.Except 0
// 3.Empty String
// 4.Undefined
// 5.null

const x = false;
if (!!x) {
    console.log('value of x is truthy')
}
else {
    console.log('value of x is falsy')
}
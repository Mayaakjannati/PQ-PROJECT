function greeting(greetingEvening, name) {
    greetingEvening(name);
}

function greetingEvening(name) {
    console.log('good evening', name);
}
greeting(greetingEvening, 'nurani');
greeting(greetingEvening, 'beli');

// const name = 'Halim';
// const numbers = [2, 6, 5, 4, 3];
// const laptop = { price: 45000, brand: 'walton', ram: 8 }
// greeting(laptop);
// function greetingHandler(name) {
//     console.log('good morning', name);
// }
// greeting(greetingHandler, 'shuma');

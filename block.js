function add(a, b) {
    const total = a + b;
    console.log(a, b);
    if (b > 5) {
        const summ = 25 + a + b;
        console.log(summ);
    }
    return total;
}
const sum = add(2, 10);

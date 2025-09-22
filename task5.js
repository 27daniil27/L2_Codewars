function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

function primeFactors(n) {
    let factors = [];
    let del = 2;

    while (n > 1) {
        if (n % del === 0) {
            factors.push(del);
            n = n / del;
        } else {
            del++;
        }
    }
    let result = "";
    let count = 1;
    for (let i = 0; i < factors.length; i++) {
        if (factors[i] === factors[i + 1]) {
            count++;
        } else {
            result += count > 1 ? `(${factors[i]}**${count})` : `(${factors[i]})`;
            count = 1;
        }
    }
    return result;
}
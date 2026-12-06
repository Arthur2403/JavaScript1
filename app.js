function compareNumbers(a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
}

function factorial(n) {
    if (n < 0) return null;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function combineDigits(d1, d2, d3) {
    return d1 * 100 + d2 * 10 + d3;
}

function calculateArea(length, width = length) {
    return length * width;
}

function isPerfectNumber(num) {
    if (num <= 1) return false;
    let sum = 1;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            sum += i;
            if (i !== num / i) {
                sum += num / i;
            }
        }
    }
    return sum === num;
}

function printPerfectNumbersInRange(min, max) {
    const perfectNumbers = [];
    for (let i = min; i <= max; i++) {
        if (isPerfectNumber(i)) {
            perfectNumbers.push(i);
        }
    }
    console.log(`Perfect numbers in range [${min}, ${max}]:`, perfectNumbers.join(', ') || 'No perfect numbers');
}

function formatTime(hours, minutes = 0, seconds = 0) {
    const pad = (num) => String(num).padStart(2, '0');
    console.log(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
}

function timeToSeconds(hours, minutes = 0, seconds = 0) {
    return hours * 3600 + minutes * 60 + seconds;
}

function secondsToTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function getTimeDifference(h1, m1, s1, h2, m2, s2) {
    const seconds1 = timeToSeconds(h1, m1, s1);
    const seconds2 = timeToSeconds(h2, m2, s2);
    const diffInSeconds = Math.abs(seconds1 - seconds2);

    return secondsToTime(diffInSeconds);
}


console.log("1:", compareNumbers(5, 10));
console.log("2:", factorial(5));
console.log("3:", combineDigits(1, 4, 9));
console.log("4 (прямокутник):", calculateArea(5, 10));
console.log("4 (квадрат):", calculateArea(5));
console.log("5:", isPerfectNumber(28));
printPerfectNumbersInRange(1, 500);
formatTime(9, 5);
console.log("8:", timeToSeconds(1, 30, 15));
console.log("9:", secondsToTime(5415));
console.log("10:", getTimeDifference(10, 15, 0, 12, 30, 45));
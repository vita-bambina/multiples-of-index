function multipleOfIndex(arr){
    return arr.filter((num,index) => index ===0 ?num === 0: num % index ===0);
}

console.log(multipleOfIndex([22, -6, 32, 82, 9, 25]));
console.log(multipleOfIndex([68, -1, 1.9, -7, 10, 10]));
console.log(multipleOfIndex([11, -11, -11, -11, -11, -11]));

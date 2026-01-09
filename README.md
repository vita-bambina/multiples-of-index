# multiples-of-index
**Question**: Return a new array consisting of elements which are multiple of their own index in input array (length > 1).

Some cases:
[22, -6, 32, 82, 9, 25] =>  [-6, 32, 25]

[68, -1, 1, -7, 10, 10] => [-1, 10]

[-56,-85,72,-26,-14,76,-27,72,35,-21,-67,87,0,21,59,27,-92]

**Method** : I created a function that takes an array as its parameter and uses array.filter() to create a new array containing only certain elements. The filter uses an arrow function with two parameters: num, the current element, and index, its position in the array. For each element, a ternary operator checks the condition: if the element is at index 0, it is kept only if it is 0; otherwise, it is kept if the index can be divided by the element without a remainder. The function returns the new array containing all elements that meet these criteria.

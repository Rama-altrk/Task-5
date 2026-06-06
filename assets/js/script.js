// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

// solution
function reversed_word(word) {
    let re_word=""
    for (let i = word.length-1; i >= 0; i--) {
        re_word += word[i]
    }
    return re_word
}

let theWord= prompt("enter the word")
console.log(reversed_word(theWord)) 

//test 
/* 
function reversed_word(word) {
    let re_word=""
    for (let i = word.length-1; i >= 0; i--) {
        re_word += word[i]
    }
    return re_word
}

let theWord= prompt("enter the word")
console.log(reversed_word(theWord))
VM11:10 amar
undefined
*/




// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

//solution
function isPalindrome(word) {
    word = word.toLowerCase()
    let re_word = reversed_word(word)
    if (word == re_word) {
        return true 
    } else {
        return false
    }
}

let palindrome_word = prompt("enter the word for test is it pilamdrome")
console.log(isPalindrome(palindrome_word))

//test
/*
function reversed_word(word) {
    let re_word=""
    for (let i = word.length-1; i >= 0; i--) {
        re_word += word[i]
    }
    return re_word
}

let theWord= prompt("enter the word")
console.log(reversed_word(theWord)) 
VM11:10 amar
undefined
function isPalindrome(word) {
    word = word.toLowerCase()
    let re_word = reversed_word(word)
    if (word == re_word) {
        return true 
    } else {
        return false
    }
}

let palindrome_word = prompt("enter the word for test is it pilamdrome")
console.log(isPalindrome(palindrome_word))
VM15:10 true
undefined
let palindrome_word = prompt("enter the word for test is it pilamdrome")
console.log(isPalindrome(palindrome_word))
VM19:2 false
*/



// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

//solution

function maximumNumber(numbers) {
    let maxNumber = numbers[0]
    let i = 1
    while (i < numbers.length) {
        if (maxNumber < numbers[i]) {
            maxNumber = numbers[i]
        }
        i++
    }
    return maxNumber
}
console.log(maximumNumber([1,10,6,8,99,80,1,100]))

//test
/*
function maximumNumber(numbers) {
    let maxNumber = numbers[0]
    let i = 1
    while (i < numbers.length) {
        if (maxNumber < numbers[i]) {
            maxNumber = numbers[i]
        }
        i++
    }
    return maxNumber
}
console.log(maximumNumber([1,10,6,8,99,80,1,100]))

VM35:12 100
 */




// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

//solution

function factorial(number) {
    let factNum = 1
    while (number >= 1) {
        factNum *= number--
    }
    return factNum
}

console.log(factorial(5))

//test
/*
function factorial(number) {
    let factNum = 1
    while (number >= 1) {
        factNum *= number--
    }
    return factNum
}

console.log(factorial(5))
VM43:9 120
*/



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

//solution
function isPrime(number) {
    if (number < 2) {
        return false
    }
    for (let i = 2; i < number; i++) {
        if (number % i == 0) {
            return false
        }
    }
    return true
}

console.log(isPrime(7))

//test
/*
function isPrime(number) {
    if (number < 2) {
        return false
    }
    for (let i = 2; i < number; i++) {
        if (number % i == 0) {
            return false
        }
    }
    return true
}

console.log(isPrime(7))
VM11:13 true
*/



// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

//solution
function sort(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        for (let j = i+1; j < numbers.length; j++) {
            if (numbers[i] > numbers[j]) {
                let z = numbers[i]
                numbers[i] = numbers[j]
                numbers[j] = z
            }
        }        
    }
    return numbers
}

function removeDuplicates(numbers) {
    sort(numbers)
    let j = 0
    let arryWithoutDuplicate = [numbers[0]]
    for (let i = 1; i < numbers.length+1; i++) {
        if (arryWithoutDuplicate[j] == numbers[i]) {
            continue
        }else {
            j++
            arryWithoutDuplicate[j] = numbers[i]
        }
        
    }
    return arryWithoutDuplicate
}

console.log(removeDuplicates([5,6,9,4,3,5,8,7,8]))


//test
/*
(8) [3, 4, 5, 6, 7, 8, 9, undefined]
*/



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function missingNumber(numbers) {
    sort(numbers)
    let j = 0
    for (let i = 1; i <= 100; i++) {
        if (numbers[j] != i) {
            return i
        }else{
            j++
        }
    }
}




// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

//solution
function capitalizedTheFirstWord(sentence) {
    let result = ""
    let i = 0
    while (sentence[i] != " " && i < sentence.length) {
        result += sentence[i].toUpperCase()
        i++
    }
    while (i < sentence.length) {
        result += sentence[i]
        i++
    }
    return result
}

console.log(capitalizedTheFirstWord("hello world"))

//test
/*
function capitalizedTheFirstWord(sentence) {
    let result = ""
    let i = 0
    while (sentence[i] != " " && i < sentence.length) {
        result += sentence[i].toUpperCase()
        i++
    }
    while (i < sentence.length) {
        result += sentence[i]
        i++
    }
    return result
}

console.log(capitalizedTheFirstWord("hello world"))
VM77:15 HELLO world
*/





// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

//solution
function isAnagram(firstWord,secondWord) {
    if(firstWord.length !== secondWord.length){
        return false
    }
    
    let anagram
    let arraySecondWord = []
    for (let i = 0; i < secondWord.length; i++) {
        arraySecondWord[arraySecondWord.length] = secondWord[i]
    }
    for (let i = 0; i < firstWord.length; i++) {
        anagram = false
        for (let j = 0; j < firstWord.length; j++) {
            if(firstWord[i] == arraySecondWord[j]){
                arraySecondWord[j] = " "
                anagram = true
                break
            }
        }
        if (anagram == false) {
                return false
            }
    }
    return true
}

console.log(isAnagram("listen","silent"))
console.log(isAnagram("hello","world"))

//test
/*
true
VM11:28 false
*/



// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

//solution
function splitArray(array,splitSize) {
    let finalArray = []
    let suparray = []
    for (let i = 0; i < array.length; i++) {
        suparray[suparray.length] = array[i]
        if(suparray.length == splitSize){
            finalArray[finalArray.length] = suparray
            suparray = []
        }
    }
    if (suparray.length > 0) {
        finalArray[finalArray.length] = suparray
    }
    return finalArray
}

console.log(splitArray([1,2,3,4,5,6,7],3))


//test
/*
(3) [Array(3), Array(3), Array(1)]
0: (3) [1, 2, 3]
1: (3) [4, 5, 6]
2: [7]
length: 3
[[Prototype]]: Array(0)
*/






// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

//solution 
function findPair(numbers,target) {
    for (let i = 0; i < numbers.length; i++) {
        for (let j = i+1; j < numbers.length; j++) {
            if (numbers[i] + numbers[j] == target) {
                return [numbers[i] , numbers[j]]
            }
        }
    }
}

console.log(findPair([10,5,2,7,8,3] , 10))

//test
/*
(2) [2, 8]
*/



// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

//solution
function rotateArray(array , number) {
    let sup = []
    let finalArray = []
    for (let i = 0; i < number; i++) {
        sup[sup.length] = array[i]
    }
    for (let i = number; i < array.length; i++){
        finalArray[finalArray.length] = array[i]
    }
    for (let i = 0; i < sup.length; i++) {
        finalArray[finalArray.length] = sup[i]
    }
    return finalArray
}
console.log(rotateArray([1,2,3,4,5] , 2))

//test
/*
(5) [3, 4, 5, 1, 2]
*/



// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

//solution
function intersectionArray(firstArray , secondArray) {
    let intersection = []
    let found
    for (let i = 0; i < firstArray.length; i++) {
        found = false
        for (let j = 0; j < secondArray.length; j++) {
            if (firstArray[i] == secondArray[j]) {
                intersection[intersection.length] = firstArray[i]
                found = true
                secondArray[j] = ""
                break
            }
        }
    }
    return intersection
}
console.log(intersectionArray([1,2,3,4] , [3,4,5,6]))

//test
/*
(2) [3, 4]
*/


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }




















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

//solution
function flattenArray(nestedArray) {
    let finalArray = []
    for (let i = 0; i < nestedArray.length; i++) {
        let element = nestedArray[i]
        if (Array.isArray(element)) {
            let innerflat = flattenArray(element)
            for (let j = 0; j < innerflat.length; j++) {
                finalArray[finalArray. length] = innerflat[j]
            }
        }else{
            finalArray[finalArray.length] = element
        }
    }
    return finalArray
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]]))

//test
/*
(6) [1, 2, 3, 4, 5, 6]
*/




// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

//solution
function longestWord(sentence) {
    let word = ""
    let longest = ""
    sentence += ""
    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] != " ") {
            word += sentence[i]
        } else {
            if (word.length > longest.length) {
                longest = word
            }
            word = ""
        }
    }
    return longest
}
console.log(longestWord("The quick brown fox jumped over the lazy dog"))

//test
/*
jumped
*/



// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(array) {
    let mostFreq = array[0]
    let maxCount = 0
    for (let i = 0; i < array.length; i++) {
        let count = 0
        for (let j = 0; j < array.length; j++) {
            if (array[i] == array[j]) {
                count++
            }
        }
        if (count > maxCount) {
            maxCount = count
            mostFreq = array[i]
        }
    }
    return mostFreq
}

console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2]))
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a']))




// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)




















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function nonRepeat(word) {
    let count
    for (let i = 0; i < word.length; i++) {
        count = 0
        for (let j = 0; j < word.length; j++) {
            if (word[i] == word[j]) {
                count++
            }
        }
        if (count == 1) {
            return word[i]
        }
    }
    return null
}

console.log(nonRepeat("swiss"))
console.log(nonRepeat("aabbcc"))





// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function differenceTwoArray(firstArray , secondArray) {
    let finalArray = []
    for (let i = 0; i < firstArray.length; i++) {
        for (let j = 0; j < secondArray.length; j++) {
            if (firstArray[i] != null && firstArray[i] == secondArray[j]) {
                firstArray[i] = null
                secondArray[j] = null
                break
            }
        }
    }
    for (let i = 0; i < firstArray.length; i++) {
        if (firstArray[i] != null) {
            finalArray[finalArray.length] = firstArray[i]
        }
    }
    for (let i = 0; i < secondArray.length; i++) {
        if (secondArray[i] != null) {
            finalArray[finalArray.length] = secondArray[i]
        }
    }
    return finalArray
} 

console.log(differenceTwoArray([1, 2, 3], [3, 4, 5]))

//test
/*
(4) [1, 2, 4, 5]
*/
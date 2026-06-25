// Write a javascript function to extract a specified number of character from a string

function extractNumberFromString(num, end) {
    let str = num.substring(0, end)
    return str
}
console.log(extractNumberFromString(`Robin singh`, 4))
function lastword(str)
{
const words = str.trim().split(/\s+/)
let len= words[words.length - 1].length
console.log("lengthOfLastWord " +len)
}
lastword("This is my world")



function palindrome()
{
  let ename="hello"
  let reversed = "";

for (let i = ename.length - 1; i >= 0; i--) 
{
  reversed = reversed +ename[i];
}
if (reversed==ename)
{
console.log("The given string is palindrome "+reversed);
}
else{
    console.log("The given string is not palindrome")
}
}
palindrome()
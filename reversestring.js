let ename="madam"

let reversed = "";

for (let i = ename.length - 1; i >= 0; i--) 
{
  reversed += ename[i];
}

console.log("The given string is palindrome"+reversed);
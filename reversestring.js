function reverses(temp)
{
  
  let reversed = "";

for (let i = temp.length - 1; i >= 0; i--) 
{
  reversed += temp[i];
}

console.log("The reverse string is "+reversed);
}
reverses("testleaf")

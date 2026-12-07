for(var j=2;j<=100;j++)
    {
        var notprime=false
        for(var i=2;i<=j;i++)
{
    if(j%i===0 && i!==j)
    {
       notprime=true
    }
}
if(notprime === false)
{
    process.stdout.write(j + " ");
   // console.log(j)
}
}
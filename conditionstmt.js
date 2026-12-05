function launchBrowser(browserName)
{
if(browserName=='chrome')
{
    console.log("Browser to launch is "+ browserName)
}
else
{
  console.log("Browser is not chrome")  
}
}
function runTests(testType)
{
switch(testType)
{
    case 'smoke':
        console.log("smoke testing")
        break
    case 'sanity':
        console.log("sanity testing")
        break
    case 'regression':
        console.log("Regression testing")
        break
    default :
    console.log("smoke testing")
        break

}
}
launchBrowser("firefox")
runTests("testing")

function isAnagramShort(str1, str2) {
  const format = (str) =>
    str
      .replace(/[^a-z0-9]/gi, '')
      .toLowerCase()
      .split('')
      .sort()
      .join('');

 if(format(str1) === format(str2))
 {
    console.log("It is Anagram")
 }
 else{
    console.log("It is not anagram")
 }

}
isAnagramShort("listen", "silent")
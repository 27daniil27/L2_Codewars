function toWeirdCase(string){
  let string2 = "";
  let wordIndex = 0;
  
  for(let i = 0; i < string.length; i++){
    if(string[i] === " ") {
      string2 += " ";
      wordIndex = 0;
    } else {
      string2 += wordIndex % 2 === 0 
        ? string[i].toUpperCase() 
        : string[i].toLowerCase();
      wordIndex++;
    }
  }
  return string2;
}
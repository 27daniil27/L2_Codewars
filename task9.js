function solution(str){
  let couple = [];
  for(let i = 0; i < str.length - 1; i += 2){
    couple.push(str[i] + str[i+1]);
  }
  if(str.length % 2 !== 0) couple.push( str[str.length - 1] +  "_");
   return couple;
}
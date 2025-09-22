function wave(str){
  let arr = [];
  for(let i = 0; i < str.length; i++){
    if(str[i] === " ") {continue;}
    arr[i] = str.slice(0,i) + str[i].toUpperCase() + str.slice(i+1);
    }
  return arr.filter(el => el !== undefined);
}
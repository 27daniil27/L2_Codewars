function longest(arr, n){
  let newArr = arr;
  newArr = newArr.map((str, idx) => ({str, idx}))
                 .sort((a, b) => {
    if(b.str.length === a.str.length) {return a.idx - b.idx;}
    return b.str.length - a.str.length;})
                 .map(obj => obj.str);
  return newArr[n - 1];
  }
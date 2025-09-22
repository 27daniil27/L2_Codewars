function isCircleSorted( arr ){
  let n = 0;
  let next;
  for(let i = 0; i< arr.length; i++){
    next = (i+1 === arr.length)? arr[0] : arr[i+1];
    if(arr[i] > next) n++;
  }
  return (n > 1)? false : true;
}
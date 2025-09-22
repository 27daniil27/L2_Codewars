Array.prototype.square = function(){
  return this.map(num => num * num);
}
Array.prototype.cube = function(){
  return this.map(num => num**3)
}
Array.prototype.sum = function(){
  let total = 0;
  for(let num of this){
    total += num;
  }
  return total;
}
Array.prototype.average = function(){
  let total = 0
  for(let num of this){
    total += num;
  }
  return total / this.length;
}
Array.prototype.even = function(){
let even = [];
  for(let num of this){
    if(num%2==0) even.push(num)
  }
  return even;
}
Array.prototype.odd = function(){
let even = [];
  for(let i = 0; i<this.length; i++){
    if(this[i]%2!=0) even.push(this[i])
  }
  return even;
}

var numbers = [1, 2, 3, 4, 5];
numbers.square();
numbers.cube();
numbers.sum();
numbers.average();
numbers.even();
numbers.odd();
function expandedForm(num) {
  num = String(num);
  let ex = [];
  for(let i = 0; i < num.length; i++){
  if(num[i] !== "0") ex.push(num[i] + "0".repeat(num.length - i - 1));
  }
return ex.join(" + ");
}
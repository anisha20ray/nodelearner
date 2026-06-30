function sum(a, b){
  return a + b;
}
console.log(sum(10,53));

function greetingWithSum(text,a,b,sum){
    const result = sum(a,b);
    console.log(text,result);
}
greetingWithSum("The sum of 10 and 53 is:",10,53,sum);
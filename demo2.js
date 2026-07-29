const num=[11,12,13,42,56,63,7,82,91];
const even=num.filter((i)=>(i%2==0))
console.log("NUM", num);
console.log("Even",even);

const square = even.map((i)=>(i*i));
console.log("Square",square);

const sum = square.reduce((i,s)=>(i+s));
console.log("Sum",sum)
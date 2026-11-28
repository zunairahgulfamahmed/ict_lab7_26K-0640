function checkScope()
{
  if (true) {
    var x = 10;
    let y = 20;
  }

  
  console.log("x =", x);
  try {
    console.log("y =", y);
  } catch (e) {
    console.log(e.message);
  }
  
}

checkScope();


console.log(v1);
var v1 = 5;

try 
{
  console.log(l1);
  let l1 = 5;
} 
catch (e) 
{
  console.log(e.message);
}

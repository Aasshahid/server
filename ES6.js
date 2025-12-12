// /Arrow Functions::Answer 01

const user = {
  name: "Sara",
  getName: () => this.name,
};
console.log(user.getName());
// Answer 02

function square(n) {
  return n * n;
  // Answer 03

  const add = (a, b) => ({ sum: a + b });
  console.log(add(3, 4));
  // Answer 04

  const counter = {
    count: 0,
    inc: () => {
      this.count++;
    },
  };

  // Rest Parameters::Answer 01

  function total(a, ...nums) {
    return nums.reduce((sum, n) => sum + n, a);
  }
  console.log(total(10, 5, 5));

  // Answer 02

  function list(a, b, ...values) {
    console.log(values);
  }
  list(1, 2, 3, 4, 5);

  // Answer 03

  const merge = (...items) => items.join(",");
  console.log(merge("x", "y", "z"));

  // Answer 04

  function sum(a, b, c) {
    return a + b + c;
  }

  // Default Parameters

  function power(base, exp = 2) {
    return base ** exp;
  }
  console.log(power(3));

  function greet(name = "Guest", msg = "Hello") {
    return `${msg}, ${name}!`;
  }
  console.log(greet(undefined, "Hi"));

  function calc(x = 5, y = x + 5) {
    return y;
  }
  console.log(calc());

  function show(a = 0) {
    console.log(a);
  }
  show(null);

  function makeUser(id, name = "Unknown") {
    return { id, name };
  }
  console.log(makeUser(1));

  // Promises

  console.log("A");
  Promise.resolve().then(() => console.log("B"));
  console.log("C");

  Promise.resolve(10)
    .then((v) => v * 2)
    .then((v) => console.log(v));

  Promise.reject("Oops").catch((err) => console.log(err));

  const p = new Promise((res) => {
    res("Done");
  });
  p.then((msg) => console.log(msg));

  // Arrays

  const nums = [1, 2, 3];
  console.log(nums.map((n) => n * 3));

  const arr = [1, 2, 3, 4];
  arr.splice(1, 2);
  console.log(arr);

  const a = [1, 2];
  const b = a;
  b.push(3);
  console.log(a);

  const original = [{ x: 1 }];
  const copy = [...original];
  copy[0].x = 5;
  console.log(original[0].x);
}

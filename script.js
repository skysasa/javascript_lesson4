// 반복문 문제
// 문제 1
// 1부터 100까지 더하는 for문을 만들고 결과를 출력하시오.

let add = 0;
for (let i = 1; i <= 100; i++) {
  add += i;
}
console.log(add);

// 문제 2
// 1부터 100까지 홀수만 출력하자.

for (let i = 1; i <= 100; i += 2) {
  console.log(i);
}
//다른 방법이 있을까..
for (let i = 1; i <= 100; i++) {
  if (i % 2 !== 0) {
    console.log(i, "홀수");
  }
}
//또 다른 방법이 없나..
let i = 1;
while (i <= 100) {
  if (i % 2 !== 0) {
    console.log(i, "홀");
  }
  i++;
}
// 문제 3
// 1부터 50까지 369결과를 프린트하자.

// 1
// 2
// 짝
// 4
// 5
// 짝
// ...생략

// 28
// 짝
// 짝
// 짝
// 짝
// 짝짝
let numList = ["3", "6", "9"];

for (i = 1; i <= 50; i++) {
  let iNum = String(i);
  let individualNum = iNum.split("");
  let result = "";
  for (let digit of individualNum) {
    if (numList.includes(digit)) result += "짝";
  }
  if (result !== "") {
    console.log(result);
  } else {
    console.log(i);
  }
}
// 더 나은 방법

let clapList = ["3", "6", "9"];
for (let i = 1; i <= 50; i++) {
  let result = "";
  for (let digit of String(i)) {
    if (clapList.includes(digit)) {
      result += "짝";
    }
  }
  console.log(result || i);
}

//답
for (let i = 1; i <= 50; i++) {
  let stringValue = i.toString();
  let result = "";
  for (let j = 0; j < stringValue.length; j++) {
    if (
      stringValue[j] == "3" ||
      stringValue[j] == "6" ||
      stringValue[j] == "9"
    ) {
      result += "짝";
    }
  }
  console.log(result.length > 0 ? result : i);
}
// 문제 4
// 주어진 숫자가 소수이면 true 아니면 false를 출력하는 프로그램을 짜시오.

let n = 22;
let isPrime = true;

if (n === 1) {
  // 1은 소수가 아님
  isPrime = false;
} else {
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      isPrime = false;
    }
  }
}

console.log(isPrime);

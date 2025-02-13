// 반복문 문제
// 문제 1
// 1부터 100까지 더하는 for문을 만들고 결과를 출력하시오.

let sumTotal = 0
for(let i=1; i<=100; i++){
    sumTotal+=i
}
console.log(sumTotal)

// 문제 2
// 1부터 100까지 홀수만 출력하자.

//faster way
for(let p = 1; p <=100; p+=2){
    console.log(p)
}


for(let p = 0; p <=100; p++){
    if(p % 2 == 1) {
        console.log(p) 
}else {
    console.log("짝수", p)
}
}



// 문제 3
// 1부터 50까지 369결과를 프린트하자.
//string() 사용하면 문자열로 변환
//문제는 중복 숫자가 있을때 짝짝 하는 방법 

// for (let j = 1; j <= 50; j++) {
//     if (String(j).includes("3") || String(j).includes("6") || String(j).includes("9")) {
//         console.log("짝");
//     } else {
//         console.log(j);
//     }
// }

//answer - //** 풀이 동영상 보고 다시 리뷰하기
for(let i=1;i<=50;i++){
    let stringValue = i.toString()
    let result = ""
    for(let j=0;j<stringValue.length;j++){
      if(stringValue[j] == "3" ||stringValue[j] == "6" ||stringValue[j] == "9" ){
        result+="짝"
      }
    }
    console.log(result.length>0?result:i)
  }


// 문제 4
// 주어진 숫자가 소수이면 true 아니면 false를 출력하는 프로그램을 짜시오
//이해가 안감 다시 리뷰 

let n =11
let isPrime = true

if (n ===1){// 1은 소수가 아님 
    isPrime = false
}else{
    for(let i=2;i<n;i++){
      if(n % i == 0){
        isPrime =  false 
      }
    }
}

console.log(isPrime)
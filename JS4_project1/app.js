// node app.js 로 결과 확인
//정답 :
// 고객1님의 등급 : VVIP
// 총 금액 : 100
// 할인율 : 30%
// 할인 금액 : 30
// 최종 가격 : 70
// ---
// 고객2님의 등급 : VIP
// 총 금액 : 100
// 할인율 : 20%
// 할인 금액 : 20
// 최종 가격 : 80
// ---
// 고객3님의 등급 : 일반
// 총 금액 : 100
// 할인율 : 0%
// 할인 금액 : 0
// 최종 가격 : 100
// ---

// 고객 정보를 담고 있는 객체들의 배열입니다.
// 각 고객은 이름(name), 등급(grade), 총 구매액(totalAmount) 정보를 가집니다.
const customers = [
  { name: "고객1", grade: "VVIP", totalAmount: 100 },
  { name: "고객2", grade: "VIP", totalAmount: 100 },
  { name: "고객3", grade: "일반", totalAmount: 100 },
];

// VIP 등급 고객에게 적용될 할인율을 상수로 정의합니다. (20%)
const VIPDiscountRate = 0.2;
// VVIP 등급 고객에게 적용될 할인율을 상수로 정의합니다. (30%)
const VVIPDiscountRate = 0.3;

// 전달받은 등급(grade)이 "VIP"와 일치하는지 확인하는 함수입니다.
// 일치하면 true, 아니면 false를 반환합니다.
const isVip = (grade) => {
  return grade === "VIP";
};

// 전달받은 등급(grade)이 "VVIP"와 일치하는지 확인하는 함수입니다.
const isVVIP = (grade) => {
  return grade === "VVIP";
};

// 고객의 최종 결제 정보를 형식에 맞게 콘솔에 출력하는 함수입니다.
const printCustomerInfo = (
  name,
  grade,
  totalAmount,
  discountRate,
  finalAmount
) => {
  // 템플릿 리터럴(``)을 사용하여 변수와 문자열을 조합해 출력합니다.
  console.log(`${name}님의 등급 : ${grade}`);
  console.log(`총 금액 : ${totalAmount}`);
  console.log(`할인율 : ${discountRate * 100}%`);
  console.log(`할인 금액 : ${totalAmount * discountRate}`);
  console.log(`최종 가격 : ${finalAmount}`);
  console.log("---");
};

// customers 배열의 각 고객(customer)에 대해 반복 작업을 수행합니다.
customers.forEach((customer) => {
  // 현재 순회 중인 고객의 등급을 'grade' 상수에 저장합니다.
  const grade = customer.grade;

  // 논리 연산자(&&, ||)의 단축 평가를 사용하여 등급에 맞는 할인율을 계산합니다.
  // 1. isVip(grade)가 true이면, && 뒤의 VIPDiscountRate(0.2)가 반환되고, || 뒤는 평가되지 않습니다.
  // 2. isVip(grade)가 false이면, || 뒤의 (isVVIP(grade) && VVIPDiscountRate)를 평가합니다.
  // 3. isVVIP(grade)가 true이면, && 뒤의 VVIPDiscountRate(0.3)가 반환됩니다.
  // 4. isVip와 isVVIP가 모두 false이면, 마지막 || 뒤의 0이 반환됩니다.
  const discountRate =
    (isVip(grade) && VIPDiscountRate) ||
    (isVVIP(grade) && VVIPDiscountRate) ||
    0;

  // 총 구매액에 할인율을 곱하여 할인될 금액을 계산합니다.
  const discountedAmount = customer.totalAmount * discountRate;
  // 총 구매액에서 할인 금액을 빼 최종 결제 가격을 계산합니다.
  const finalAmount = customer.totalAmount - discountedAmount;

  // 위에서 계산된 모든 정보를 printCustomerInfo 함수에 전달하여 결과를 출력합니다.
  printCustomerInfo(
    customer.name,
    grade,
    customer.totalAmount,
    discountRate,
    finalAmount
  );
});

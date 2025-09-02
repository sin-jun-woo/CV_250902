// node app.js 로 결과 확인
// 정답 : 로그인 중

// 'isLoggedIn'이라는 이름의 상수(const)를 선언하고, boolean 값 'true'를 할당합니다.
// 이 값은 사용자의 로그인 상태를 나타냅니다.
const isLoggedIn = true;

// 논리 연산자(AND &&, OR ||)의 단축 평가(short-circuit evaluation)를 사용하여 'message' 상수에 값을 할당합니다.
// 이 코드는 if-else 문을 한 줄로 간결하게 표현한 것입니다.

// 1. (isLoggedIn && "로그인 중") 부분이 먼저 평가됩니다.
//    - isLoggedIn이 'true' (truthy 값)이므로, AND(&&) 연산자는 오른쪽 피연산자인 "로그인 중"을 반환합니다.
//    - 만약 isLoggedIn이 'false' (falsy 값)였다면, "isLoggedIn" 자체('false')를 반환했을 것입니다.
// 2. 이제 표현식은 ("로그인 중" || "로그인 필요") 가 됩니다.
//    - "로그인 중"은 truthy 값이므로, OR(||) 연산자는 왼쪽 피연산자인 "로그인 중"을 즉시 반환하고, 오른쪽은 평가하지 않습니다.
// 3. 결과적으로 'message' 상수에는 "로그인 중"이라는 문자열이 할당됩니다.
const message = (isLoggedIn && "로그인 중") || "로그인 필요";

// 'message' 상수의 값을 콘솔에 출력합니다.
// 결과: "로그인 중"
console.log(message);

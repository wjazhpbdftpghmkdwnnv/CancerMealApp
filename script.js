/*
=================================================

AI 활용 출처

일부 코드 작성 시 OpenAI ChatGPT의 도움을 받아 작성함.

출처 : ChatGPT (OpenAI)

활용 내용
- style 색 참조
- Local Storage 저장 기능
- 식단 목록 출력 기능

=================================================
*/

let meals =
JSON.parse(localStorage.getItem("meals"))
|| [];

/*
식단 저장 함수
*/
function saveMeals(){

    localStorage.setItem(
        "meals",
        JSON.stringify(meals)
    );

}

/*
식단 출력 함수
*/
function showMeals(){

    const mealList =
    document.getElementById("mealList");

    mealList.innerHTML = "";

    meals.forEach(function(meal,index){

        const card =
        document.createElement("div");

        card.className =
        "meal-card";

        card.innerHTML =

        "<h3>" + meal.date + "</h3>" +

        "<p>아침 : "
        + meal.breakfast +
        "</p>" +

        "<p>점심 : "
        + meal.lunch +
        "</p>" +

        "<p>저녁 : "
        + meal.dinner +
        "</p>" +

        "<p>메모 : "
        + meal.memo +
        "</p>" +

        "<button onclick='deleteMeal("
        + index +
        ")'>삭제</button>";

        mealList.appendChild(card);

    });

}

/*
식단 추가 함수
*/
function addMeal(){

    const date =
    document.getElementById("date").value;

    const breakfast =
    document.getElementById("breakfast").value;

    const lunch =
    document.getElementById("lunch").value;

    const dinner =
    document.getElementById("dinner").value;

    const memo =
    document.getElementById("memo").value;

    if(date === ""){

        alert("날짜를 입력하세요.");

        return;
    }

    const meal = {

        date : date,
        breakfast : breakfast,
        lunch : lunch,
        dinner : dinner,
        memo : memo

    };

    meals.push(meal);

    saveMeals();

    showMeals();

}

/*
식단 삭제 함수
*/
function deleteMeal(index){

    meals.splice(index,1);

    saveMeals();

    showMeals();

}

showMeals();
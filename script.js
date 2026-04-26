
let score = 0;
let answeredQuestions = 0;

function check(btn, isCorrect){

    let parent = btn.parentElement;
    let buttons = parent.querySelectorAll("button");

    // لو السؤال اتجاوب قبل كده ما نعدّهوش تاني
    if(parent.dataset.answered === "true") return;

    parent.dataset.answered = "true";
    answeredQuestions++;

    // قفل كل الأزرار
    buttons.forEach(b => b.disabled = true);

    // تلوين الإجابة
    if(isCorrect){
        btn.classList.add("correct");
        score++;
    }else{
        btn.classList.add("wrong");
    }
}


function showResult(){

    let box = document.getElementById("resultBox");

    box.classList.add("show");

    box.innerHTML = "🎉 نتيجتك: " + score + " إجابة صحيحة من غير ما تخرجي من الصفحة!";
}

function showResult(){
    alert("🎉 نتيجتك: " + score + " إجابة صحيحة");
}
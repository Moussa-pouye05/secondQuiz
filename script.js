const questions = [
                {
                    question: "Quelle est l’unité de l’intensité du courant électrique ?",
                    reponse: "C) Ampère (A)",
                    choices: ["C) Ampère (A)", "A) Volt (V)", "B) Ohm (Ω)", "D) Watt (W)"]
                },
                {
                    question: "Quel organe est responsable de la respiration chez l’être humain ?",
                    reponse: "B) Les poumons",
                    choices: ["A) Le foie", "B) Les poumons", "C) L’estomac", "D) Les reins"]
                },
                {
                    question: "(a+b)2= ?",
                    reponse: "a² + 2ab + b²",
                    choices: ["a² + 2ab + b²", "a² - 2ab + b²", "a² + ab + b²", "a² - ab + b²"]
                },
                {
                    question: "f(x)=2x+3  𝑓(4)= ?",
                    reponse: "A) 11",
                    choices: ["A) 11", "B) 10", "C) 9", "D) 8"]
                },
                {
                    question: "Le courant circule grâce à :",
                    reponse: "A) une pile",
                    choices: ["A) une pile", "B) un interrupteur", "C) une ampoule", "D) un fil électrique"]
                },
                {
                    question: "Le cerveau appartient au :",
                    reponse: "C) système nerveux",
                    choices: ["A) système circulatoire", "B) système digestif", "C) système nerveux", "D) système respiratoire"]
                },
                {
                    question: "Exemple d’isolant :",
                    reponse: "C) le plastique",
                    choices: ["A) le cuivre", "B) l’aluminium", "C) le plastique", "D) l’or"]
                },
                {
                    question: "La vitesse :",
                    reponse: "D) est égale à la distance divisée par le temps",
                    choices: ["A) est égale à la distance multipliée par le temps", "B) est égale à la distance moins le temps", "C) est égale à la distance plus le temps", "D) est égale à la distance divisée par le temps"]
                },
                {
                    question: "La digestion commence dans :",
                    reponse: "B) bouche",
                    choices: ["A) estomac", "B) bouche", "C) intestin", "D) pancréas"]
                },
                {
                    question: "Organe qui pompe le sang :",
                    reponse: "C) cœur",
                    choices: ["A) cerveau", "B) foie", "C) cœur", "D) poumons"]
                }
];

const start = document.querySelector(".commencer");
const container = document.querySelector(".container");
const timer = document.querySelector(".timer");
const question = document.querySelector(".question");
const reponse = document.querySelector(".reponse");
const suivant = document.querySelector(".suivant");
const scoreText = document.querySelector(".score");
const annuler = document.querySelector(".annuler");
const restart = document.querySelector(".recommencer");
const countNumber = document.querySelector(".count-number");
const barre = document.querySelector(".barre");

let reponseCourante = 0;
let score = 0;
let time = 59;
let timerInterval;
let count = 1

start.addEventListener("click", () => {
    start.style.display = "none";
    container.style.display = "block";
    timer.style.display = "block"
    countNumber.innerHTML = `${count} / ${questions.length}`;
    afficherQuestion();
    showTimer();
});

function afficherQuestion() {
    const currentQuestion = questions[reponseCourante];
    question.textContent = currentQuestion.question;
    reponse.innerHTML = "";
    for(let i = 0; i < currentQuestion.choices.length; i++) {
        const choice = document.createElement("button");
        choice.textContent = currentQuestion.choices[i];
        choice.classList.add("choix")
        reponse.appendChild(choice);
        choice.addEventListener("click", (e) => {
            let currentBtn = false
            if(currentBtn) return
            suivant.style.display="block";
            currentBtn = true
            let btnValue = e.target.textContent;
            let correctAnswer = currentQuestion.reponse
            if(btnValue === correctAnswer){
                score++;
                choice.classList.add("bg-green-500")
            }else{
                choice.classList.add("bg-red-500")
                const choiceAll = document.querySelectorAll(".choix")
                
                choiceAll.forEach((item) =>{
                        if(item.textContent === correctAnswer){
                            item.classList.add("bg-green-500")
                        }
                })
            }  
        });
    }   
}
function showScore(){
    clearInterval(timerInterval)
    scoreText.style.display = "block"
    scoreText.textContent = `Votre score est ${score} / ${questions.length}`;
    suivant.style.display = "none";
    annuler.style.display = "block";
    restart.style.display = "block"; 
    question.textContent = "";
    reponse.textContent = "";
    timer.style.display = "none";
}
function showTimer(){
    clearInterval(timerInterval);
    time = 59;
    timer.textContent = time;
    timerInterval = setInterval(() => {
        time--;
        timer.textContent = time;
        if(time === 0){
            clearInterval(timerInterval);
            countNumber.textContent = "Temps écoulé !";
            document.querySelector(".barre-cont").style.display = "none";
            showScore()
        }
    },1000)
}

suivant.addEventListener("click", () =>{
    reponseCourante++;
    suivant.style.display = "none";
    barre.style.width = `${(reponseCourante / questions.length) * 100}%`
    count++;
    
    if(reponseCourante < questions.length){
        countNumber.innerHTML = `${count} / ${questions.length}`;
        afficherQuestion();
    }else{
        showScore()
    }
})

restart.addEventListener("click", () => {
    reponseCourante = 0
    score = 0
    scoreText.style.display = "none"
    restart.style.display = "none"
    annuler.style.display = "none";
    timer.style.display = "block";
    barre.style.width = "0%"
    count = 1
    countNumber.innerHTML = `${count} / ${questions.length}`;
    document.querySelector(".barre-cont").style.display = "block";
    showTimer()
    afficherQuestion()
})

annuler.addEventListener("click", () => {
    reponseCourante = 0;
    score = 0
    timer.style.display = "none";
    scoreText.style.display = "none"
    restart.style.display = "none"
    annuler.style.display = "none";
    start.style.display = "block";
    container.style.display = "none";
    barre.style.width = "0%"
    count = 1
    countNumber.innerHTML = `${count} / ${questions.length}`;
    document.querySelector(".barre-cont").style.display = "block";
})
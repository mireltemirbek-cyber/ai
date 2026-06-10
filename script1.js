document.addEventListener("DOMContentLoaded", () => {

const loader = document.querySelector(".loader");

setTimeout(() => {

loader.style.opacity = "0";

setTimeout(() => {
loader.style.display = "none";
},500);

},1500);

});

const startBtn = document.getElementById("startBtn");

if(startBtn){

startBtn.addEventListener("click",()=>{

const aiSection = document.getElementById("ai");

aiSection.scrollIntoView({
behavior:"smooth"
});

});

}

const themeBtn =
document.querySelector(".theme-btn");

if(themeBtn){

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle(
"light-mode"
);

});

}

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document
.querySelectorAll(
".course-card,.feature-box,.stat-box,.road-card"
)
.forEach(el=>{

el.classList.add("fade-up");

observer.observe(el);

});

const chatBox =
document.getElementById("chatBox");

const userInput =
document.getElementById("userInput");

const sendBtn =
document.getElementById("sendBtn");

function addUserMessage(text){

const div =
document.createElement("div");

div.className =
"user-message";

div.textContent =
text;

chatBox.appendChild(div);

chatBox.scrollTop =
chatBox.scrollHeight;

}

function addBotMessage(text){

const div =
document.createElement("div");

div.className =
"bot-message";

div.textContent =
text;

chatBox.appendChild(div);

chatBox.scrollTop =
chatBox.scrollHeight;

}

function aiAnswer(question){

question =
question.toLowerCase();

if(question.includes("html")){

return `
HTML отвечает за структуру сайта.

Основные теги:

<html>
<head>
<body>
<div>
<h1>

Используется для создания
каркаса страницы.
`;

}

if(question.includes("css")){

return `
CSS отвечает за дизайн сайта.

Примеры:

color
background
display
flex
grid
animation

С помощью CSS создаются
анимации и красивые интерфейсы.
`;

}

if(question.includes("javascript")){

return `
JavaScript отвечает
за интерактивность.

Примеры:

let
const
function
if
for
addEventListener

Он делает сайт живым.
`;

}

if(question.includes("python")){

return `
Python используется для:

ИИ
ботов
автоматизации
аналитики данных
веб-разработки

Очень простой язык
для новичков.
`;

}

if(question.includes("react")){

return `
React — библиотека JavaScript.

Позволяет создавать:

SPA приложения

Компоненты

Большие интерфейсы.
`;

}

if(question.includes("c++")){

return `
C++ используется для:

игр
движков
операционных систем

Высокая скорость работы.
`;

}

if(question.includes("привет")){

return `
Привет 👋

Я AI Учитель.

Спроси меня:

HTML
CSS
JavaScript
Python
React
C++
`;

}

return `
Я пока знаю темы:

HTML
CSS
JavaScript
Python
React
C++

Попробуй спросить одну из них.
`;

}

function sendMessage(){

const text =
userInput.value.trim();

if(text==="") return;

addUserMessage(text);

userInput.value="";

setTimeout(()=>{

addBotMessage(
aiAnswer(text)
);

},500);

}

if(sendBtn){

sendBtn.addEventListener(
"click",
sendMessage
);

}

if(userInput){

userInput.addEventListener(
"keypress",
e=>{

if(e.key==="Enter"){

sendMessage();

}

}
);

}

const counters =
document.querySelectorAll(
".stat-box h3"
);

function animateCounter(){

counters.forEach(counter=>{

const target =
counter.innerText;

let num =
parseInt(target);

if(isNaN(num)) return;

let count = 0;

let speed =
Math.ceil(num/100);

const update=()=>{

count += speed;

if(count >= num){

counter.innerText =
target;

return;

}

counter.innerText =
count + "+";

requestAnimationFrame(update);

};

update();

});

}

const stats =
document.querySelector("#stats");

if(stats){

const statsObserver =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

animateCounter();

statsObserver.disconnect();

}

});

});

statsObserver.observe(stats);

}

const courseButtons =
document.querySelectorAll(
".course-card button"
);

courseButtons.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

alert(
"Курс скоро откроется 🚀"
);

}
);

});

const newsletterForm =
document.querySelector(
".newsletter form"
);

if(newsletterForm){

newsletterForm.addEventListener(
"submit",
e=>{

e.preventDefault();

alert(
"Спасибо за подписку 🎉"
);

newsletterForm.reset();

}
);

}

const heroTitle =
document.querySelector(
".hero-content h1"
);

if(heroTitle){

const original =
heroTitle.innerText;

heroTitle.innerText = "";

let i = 0;

function typeWriter(){

if(i < original.length){

heroTitle.innerText +=
original.charAt(i);

i++;

setTimeout(
typeWriter,
40
);

}

}

typeWriter();

}

function createParticle(){

const particle =
document.createElement("span");

particle.classList.add(
"particle"
);

document.body.appendChild(
particle
);

const size =
Math.random()*8+2;

particle.style.width =
size+"px";

particle.style.height =
size+"px";

particle.style.left =
Math.random()*100+"vw";

particle.style.top =
"100vh";

particle.style.position =
"fixed";

particle.style.borderRadius =
"50%";

particle.style.background =
"#00f7ff";

particle.style.pointerEvents =
"none";

particle.style.zIndex =
"-1";

particle.animate(

[
{
transform:
"translateY(0)"
},
{
transform:
"translateY(-120vh)"
}
],

{
duration:
Math.random()*6000+4000
}

);

setTimeout(()=>{

particle.remove();

},10000);

}

setInterval(
createParticle,
300
);

let progress = 0;

function updateProgress(){

const bar =
document.querySelector(
".progress-bar"
);

if(!bar) return;

progress += 10;

if(progress > 100){

progress = 100;

}

bar.style.width =
progress + "%";

}

const roadmapCards =
document.querySelectorAll(
".road-card"
);

roadmapCards.forEach(card=>{

card.addEventListener(
"click",
updateProgress
);

});

const quizData = [

{
question:
"Что отвечает за структуру сайта?",
answer:
"HTML"
},

{
question:
"Что отвечает за стиль сайта?",
answer:
"CSS"
},

{
question:
"Что отвечает за интерактивность?",
answer:
"JavaScript"
}

];

console.log(
"AI Programming Academy Loaded"
);

let academyData = JSON.parse(
localStorage.getItem("academyData")
) || {

xp:0,
level:1,
completedCourses:0,
streak:1

};

function saveAcademy(){

localStorage.setItem(
"academyData",
JSON.stringify(academyData)
);

}

function addXP(amount){

academyData.xp += amount;

const required =
academyData.level * 100;

if(academyData.xp >= required){

academyData.level++;

academyData.xp = 0;

alert(
"🎉 Новый уровень: "
+ academyData.level
);

}

saveAcademy();

updateProfile();

}

function updateProfile(){

const levelEl =
document.getElementById(
"userLevel"
);

const xpEl =
document.getElementById(
"userXP"
);

if(levelEl){

levelEl.textContent =
academyData.level;

}

if(xpEl){

xpEl.textContent =
academyData.xp;

}

}

updateProfile();

const missions = [

"Изучить HTML теги",
"Написать CSS анимацию",
"Создать кнопку",
"Сделать Flexbox блок",
"Изучить JavaScript функцию",
"Создать цикл",
"Создать переменную",
"Изучить React компонент"

];

function randomMission(){

const mission =
missions[
Math.floor(
Math.random() *
missions.length
)
];

const box =
document.getElementById(
"dailyMission"
);

if(box){

box.textContent =
mission;

}

}

randomMission();


const tasks = [

{
title:"HTML",
task:"Создай заголовок H1"
},

{
title:"CSS",
task:"Покрась текст в красный"
},

{
title:"JavaScript",
task:"Создай переменную name"
},

{
title:"Python",
task:"Создай функцию hello()"
},

{
title:"React",
task:"Создай компонент Card"
}

];

function generateTask(){

const task =
tasks[
Math.floor(
Math.random() *
tasks.length
)
];

const area =
document.getElementById(
"generatedTask"
);

if(area){

area.innerHTML =

"<h3>" +
task.title +
"</h3><p>" +
task.task +
"</p>";

}

}

const taskBtn =
document.getElementById(
"taskBtn"
);

if(taskBtn){

taskBtn.addEventListener(
"click",
generateTask
);

}


const achievements = [];

function unlockAchievement(title){

if(
achievements.includes(title)
) return;

achievements.push(title);

alert(
"🏆 Достижение получено:\n" +
title
);

renderAchievements();

}

function renderAchievements(){

const box =
document.getElementById(
"achievements"
);

if(!box) return;

box.innerHTML = "";

achievements.forEach(item=>{

const div =
document.createElement("div");

div.className =
"achievement";

div.textContent =
item;

box.appendChild(div);

});

}


const learnButtons =
document.querySelectorAll(
".course-card button"
);

learnButtons.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

academyData.completedCourses++;

addXP(50);

unlockAchievement(
"Первый курс"
);

saveAcademy();

}
);

});


const runCodeBtn =
document.getElementById(
"runCode"
);

if(runCodeBtn){

runCodeBtn.addEventListener(
"click",
()=>{

const code =
document.getElementById(
"codeEditor"
).value;

const output =
document.getElementById(
"codeOutput"
);

try{

output.innerHTML = "";

const iframe =
document.createElement(
"iframe"
);

output.appendChild(
iframe
);

iframe.contentWindow.document.open();

iframe.contentWindow.document.write(
code
);

iframe.contentWindow.document.close();

}
catch(error){

output.innerHTML =
error;

}

}
);

}

function levelTitle(level){

if(level < 5)
return "Новичок";

if(level < 10)
return "Ученик";

if(level < 20)
return "Разработчик";

if(level < 50)
return "Сеньор";

return "AI Master";

}

function renderProfile(){

const profile =
document.getElementById(
"profileCard"
);

if(!profile) return;

profile.innerHTML =

`
<h2>Профиль</h2>

<p>Уровень:
${academyData.level}</p>

<p>XP:
${academyData.xp}</p>

<p>Звание:
${levelTitle(
academyData.level
)}</p>

<p>Курсов:
${academyData.completedCourses}</p>
`;

}

renderProfile();

const certBtn =
document.getElementById(
"certificateBtn"
);

if(certBtn){

certBtn.addEventListener(
"click",
()=>{

const name =
prompt(
"Введите имя"
);

if(!name) return;

const cert =
document.getElementById(
"certificateResult"
);

if(cert){

cert.innerHTML =

`
<div class="certificate-generated">

<h1>
CERTIFICATE
</h1>

<h2>
${name}
</h2>

<p>
успешно завершил курс
AI Programming Academy
</p>

</div>
`;

}

}
);

}

function updateStreak(){

academyData.streak++;

saveAcademy();

const streak =
document.getElementById(
"streak"
);

if(streak){

streak.textContent =
academyData.streak;

}

}

setTimeout(
updateStreak,
3000
);


window.addEventListener(
"mousemove",
e=>{

const x =
e.clientX / 50;

const y =
e.clientY / 50;

document.querySelectorAll(
".hero-image img"
).forEach(img=>{

img.style.transform =
`translate(${x/5}px,${y/5}px)`;

});

}
);

function coachingReply(text){

text =
text.toLowerCase();

if(
text.includes("ошибка")
){

return `
Проверь:

✔ закрыты ли теги

✔ есть ли ;

✔ правильное имя переменной

✔ нет ли опечаток
`;

}

if(
text.includes("функция")
){

return `
Функция:

function hello(){

}

Позволяет
использовать код
повторно.
`;

}

if(
text.includes("цикл")
){

return `
Пример цикла:

for(
let i=0;
i<10;
i++
)

{}
`;

}

return `
Попробуй изучить:

HTML

CSS

JavaScript

Python

React
`;

}


function aiAnswer(question){

return coachingReply(question);

}
setInterval(()=>{

saveAcademy();

},5000);

function updateClock(){

const clock =
document.getElementById(
"clock"
);

if(!clock) return;

const now =
new Date();

clock.textContent =
now.toLocaleTimeString();

}

setInterval(
updateClock,
1000
);

console.log(
"PART 3B LOADED"
);

const courseLinks = {
  "HTML 5": "https://developer.mozilla.org/ru/docs/Web/HTML",
  "CSS 3": "https://developer.mozilla.org/ru/docs/Web/CSS",
  "JavaScript": "https://developer.mozilla.org/ru/docs/Web/JavaScript",
  "Python": "https://www.python.org/about/gettingstarted/",
  "React": "https://react.dev/learn",
  "C++": "https://en.cppreference.com/w/"
};

document.querySelectorAll(".course-card").forEach(card => {
  const title = card.querySelector("h3")?.innerText;
  const btn = card.querySelector("button");

  if(btn && courseLinks[title]){
    btn.addEventListener("click", () => {
      window.open(courseLinks[title], "_blank");
    });
  }
});

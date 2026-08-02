// ======================
// LOADING SCREEN
// ======================

window.onload = function(){

const loader = document.getElementById("loader");

const progress = document.getElementById("progress");

const card = document.querySelector(".card");

let percent = 0;

const timer = setInterval(()=>{

percent++;

progress.style.width = percent + "%";

if(percent>=100){

clearInterval(timer);

loader.style.display="none";

card.classList.remove("hidden");

card.classList.add("show");

}

},20);

};
// =========================
// ELEMENTS
// =========================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const playArea = document.getElementById("playArea");
const hearts = document.getElementById("hearts");
const message = document.getElementById("message");

// Funny messages
const funnyMessages = [
    "😂 Nice Try!",
    "😜 Catch Me First!",
    "🤣 Nope!",
    "😆 Too Slow!",
    "🙈 Try Again!",
    "😎 Impossible!",
    "❤️ Just Click YES!",
    "🤭 You'll Never Catch Me!"
];

// =========================
// MOVE NO BUTTON
// =========================

function moveNoButton() {

    const areaWidth = playArea.clientWidth;
    const areaHeight = playArea.clientHeight;

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const padding = 10;

    const maxLeft = areaWidth - btnWidth - padding;
    const maxTop = areaHeight - btnHeight - padding;

    const left = Math.random() * (maxLeft - padding) + padding;
    const top = Math.random() * (maxTop - padding) + padding;

    noBtn.style.left = left + "px";
    noBtn.style.top = top + "px";

    message.textContent =
        funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
}

// Desktop
noBtn.addEventListener("mouseenter", moveNoButton);

// Mobile
noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveNoButton();
});

// If user somehow clicks NO
noBtn.addEventListener("click", function(e){
    e.preventDefault();
    moveNoButton();
});

// =========================
// FLOATING HEARTS
// =========================

const emojis = ["❤️","💖","💕","💗","💘"];

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.textContent =
        emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize =
        (18 + Math.random()*25) + "px";

    heart.style.animationDuration =
        (4 + Math.random()*3) + "s";

    hearts.appendChild(heart);

    setTimeout(function(){
        heart.remove();
    },7000);

}

setInterval(createHeart,250);

// =========================
// YES BUTTON
// =========================

yesBtn.addEventListener("click", function(){

document.body.innerHTML=`

<div style="
height:100vh;
display:flex;
justify-content:center;
align-items:center;
flex-direction:column;
background:linear-gradient(135deg,#ff9a9e,#fad0c4,#ffd1ff);
font-family:Arial;
text-align:center;
color:white;
padding:20px;
">

<img src="goodgirl.webp"
style="
width:220px;
border-radius:20px;
box-shadow:0 10px 30px rgba(0,0,0,.3);
margin-bottom:20px;
">

<h1>🥳 Good girl! 🥳</h1>

<h2>Happy Friendship Day ❤️</h2>

<h2>Now We Are Best Friends Forever 🤝</h2>

<button id="giftBtn"
style="
margin-top:35px;
padding:18px 35px;
font-size:22px;
background:#ff4d6d;
color:white;
border:none;
border-radius:50px;
cursor:pointer;
box-shadow:0 0 20px rgba(255,77,109,.5);
">
🎁 I Have One More Thing For You
</button>

</div>

`;

document.getElementById("giftBtn").onclick=function(){

document.body.innerHTML=`

<div style="
height:100vh;
display:flex;
justify-content:center;
align-items:center;
flex-direction:column;
background:black;
">

<video
src="kiss.mp4"
autoplay
controls
style="
width:90%;
max-width:700px;
border-radius:20px;
box-shadow:0 0 30px hotpink;
">
</video>

<h2 style="
color:white;
margin-top:20px;
font-family:Arial;
">
Happy Friendship Day ❤️🥹
</h2>

</div>

`;

};

});
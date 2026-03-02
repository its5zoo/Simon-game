let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "green", "red", "blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("#level-heading");
let body = document.querySelector("body");

// START GAME VIA KEYPRESS OR TAP
function startGame() {
    if (!started) {
        console.log("Game started");
        started = true;
        levelUp();
    }
}

document.addEventListener("keypress", startGame);
document.addEventListener("click", (e) => {
    // Start game if clicking outside buttons when not started
    if (!started && !e.target.classList.contains('btn')) {
        startGame();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    
    // Play sequence for user
    setTimeout(() => {
        btnFlash(randBtn);
    }, 500);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Score: <span style="color:var(--accent-color)">${level}</span><br>PRESS ANY KEY TO RESTART`;
        
        // Trigger refined game over animation
        body.classList.add("game-over-flash");
        setTimeout(function () {
            body.classList.remove("game-over-flash");
        }, 300);

        reset();
    }
}

function btnPress() {
    if (!started) return;
    
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}

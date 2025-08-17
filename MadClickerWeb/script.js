let score = 0;
let scorePerClick = 1;
let scorePerSecond = 0;

const scoreEl = document.getElementById("score");
const clickButton = document.getElementById("click-button");
const clickPowerEl = document.getElementById("click-power");
const clickSound = document.getElementById("click-sound");

clickButton.addEventListener("click", () => {
    score += scorePerClick;
    scoreEl.textContent = Math.floor(score);
    clickSound.play();

    // Animate click power
    clickPowerEl.style.opacity = 1;
    clickPowerEl.style.transform = "scale(1.5)";
    setTimeout(() => {
        clickPowerEl.style.opacity = 0;
        clickPowerEl.style.transform = "scale(1)";
    }, 300);
});

// Upgrades
document.querySelectorAll(".upgrade").forEach(upg => {
    upg.addEventListener("click", () => {
        const type = upg.dataset.type;
        const power = parseInt(upg.dataset.power);
        let cost = parseInt(upg.dataset.cost);

        if(score >= cost){
            score -= cost;
            if(type === "click") scorePerClick += power;
            else scorePerSecond += power;

            // Increase cost by 70%
            cost = Math.floor(cost * 1.7);
            upg.dataset.cost = cost;
            upg.textContent = `${upg.textContent.split('(')[0]}(Cost: ${cost})`;

            scoreEl.textContent = Math.floor(score);
        }
    });
});

// Passive score
setInterval(() => {
    score += scorePerSecond / 10;
    scoreEl.textContent = Math.floor(score);
}, 100);

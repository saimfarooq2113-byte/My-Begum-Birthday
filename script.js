// Typing Animation
const text = "🎉 Happy Birthday My Love ❤️";
const typing = document.getElementById("typing");

let i = 0;

function typeText() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeText, 100);
    }
}

typeText();


// Floating Hearts ❤️
function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let pos = window.innerHeight;

    const move = setInterval(() => {

        pos -= 3;

        heart.style.top = pos + "px";

        if (pos < -50) {
            clearInterval(move);
            heart.remove();
        }

    }, 20);

}

setInterval(createHeart, 500);


// Confetti 🎊
function confetti() {

    const piece = document.createElement("div");

    piece.style.position = "fixed";
    piece.style.width = "10px";
    piece.style.height = "10px";

    const colors = [
        "#ff0080",
        "#ffcc00",
        "#00ffcc",
        "#00aaff",
        "#ffffff",
        "#ff4444"
    ];

    piece.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    piece.style.left = Math.random() * window.innerWidth + "px";
    piece.style.top = "-20px";

    piece.style.borderRadius = "50%";

    document.body.appendChild(piece);

    let y = -20;

    const drop = setInterval(() => {

        y += 5;

        piece.style.top = y + "px";
        piece.style.transform =
            "rotate(" + y * 5 + "deg)";

        if (y > window.innerHeight) {
            clearInterval(drop);
            piece.remove();
        }

    }, 20);

}

setInterval(confetti, 120);


// Background Music (Optional)
// HTML me ye line add karna:
//
// <audio id="music" autoplay loop>
// <source src="music/birthday.mp3" type="audio/mpeg">
// </audio>

window.addEventListener("click", () => {

    const music = document.getElementById("music");

    if (music) {
        music.play();
    }

});
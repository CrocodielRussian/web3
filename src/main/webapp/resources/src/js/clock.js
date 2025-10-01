const canvas = document.getElementById("clock");
const ctx = canvas.getContext("2d");
let radius = canvas.height / 2;

ctx.translate(radius, radius);
radius = radius * 0.90;

setInterval(drawClock, 12_000);

function drawClock() {
    drawFace(ctx, radius);
    drawNumbers(ctx, radius);
    drawTime(ctx, radius);
}

function drawFace(ctx, radius) {
    let grad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    grad = ctx.createRadialGradient(0, 0, radius * 0.8, 0, 0, radius);
    grad.addColorStop(0, "#f0f0f0");
    grad.addColorStop(1, "#c0c0c0");
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = "#333";
    ctx.lineWidth = radius * 0.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.1, 0, 2 * Math.PI);
    ctx.fillStyle = "#333";
    ctx.fill();
}

function drawNumbers(ctx, radius) {
    let ang;
    let num;
    ctx.font = radius * 0.15 + "px arial";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    for (num = 1; num !== 13; num++) {
        ang = num * Math.PI / 6;
        ctx.rotate(ang);
        ctx.translate(0, -radius * 0.85);
        ctx.rotate(-ang);
        ctx.fillText(num.toString(), 0, 0);
        ctx.rotate(ang);
        ctx.translate(0, radius * 0.85);
        ctx.rotate(-ang);
    }
}

function drawTime(ctx, radius) {
    const now = new Date();
    const ms = now.getMilliseconds();
    const secondFraction = (now.getSeconds() + ms / 1000);
    const minuteFraction = now.getMinutes() + secondFraction / 60;
    const hourFraction = (now.getHours() % 12) + minuteFraction / 60;

    const hour = hourFraction * Math.PI / 6;
    drawHand(ctx, hour, radius * 0.5, radius * 0.06, "#333", true);

    const minute = minuteFraction * Math.PI / 30;
    drawHand(ctx, minute, radius * 0.75, radius * 0.04, "#333", true);

    const second = secondFraction * Math.PI / 30;
    drawHand(ctx, second, radius * 0.9, radius * 0.02, "#ff4500", false);
}

function drawHand(ctx, pos, length, width, color, isBold) {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.strokeStyle = color;

    if (isBold) {
        ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
        ctx.shadowBlur = 10;
    } else {
        ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
        ctx.shadowBlur = 5;
    }

    ctx.moveTo(0, 0);
    ctx.rotate(pos);
    ctx.lineTo(0, -length);
    ctx.stroke();
    ctx.rotate(-pos);

    ctx.shadowBlur = 0;
}



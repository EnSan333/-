// 海と魚を取得
const ocean = document.querySelector(".ocean");
const fishButtons = document.querySelectorAll(".ocean button");

// ランダムな数字
function random(min, max) {
    return Math.random() * (max - min) + min;
}

// 魚の情報
const fishes = [];

fishButtons.forEach(button => {

    const fish = {
        element: button,

        x: random(
            0,
            Math.max(0, ocean.clientWidth - button.offsetWidth)
        ),

        y: random(
            ocean.clientHeight * 0.5,
            Math.max(
                ocean.clientHeight * 0.5,
                ocean.clientHeight - button.offsetHeight
            )
        ),

        speed: random(20, 60),

        direction: Math.random() < 0.5 ? -1 : 1,

        nextTurn: 0
    };

    fishes.push(fish);
});

// 魚を泳がせる
let lastTime = 0;

function swim(time) {

    const deltaTime = Math.min(
        (time - lastTime) / 1000 || 0,
        0.05
    );

    lastTime = time;

    fishes.forEach(fish => {

        // ランダムに速度と方向を変更
        if (time > fish.nextTurn) {

            fish.speed = random(20, 60);

            fish.direction =
                Math.random() < 0.5 ? -1 : 1;

            fish.nextTurn = time + random(2000, 5000);
        }

        // 左右に移動
        fish.x += fish.speed * fish.direction * deltaTime;

        const maxX = Math.max(
            0,
            ocean.clientWidth - fish.element.offsetWidth
        );

        // 端で方向転換
        if (fish.x <= 0) {
            fish.x = 0;
            fish.direction = 1;
            fish.nextTurn = time + 1500;
        }

        if (fish.x >= maxX) {
            fish.x = maxX;
            fish.direction = -1;
            fish.nextTurn = time + 1500;
        }

        // 魚の位置
        fish.element.style.left = fish.x + "px";
        fish.element.style.top = fish.y + "px";

        // 魚の向き
        fish.element.style.transform =
            fish.direction === 1
                ? "scaleX(-1)"
                : "scaleX(1)";
    });

    requestAnimationFrame(swim);
}

requestAnimationFrame(swim);


// ==============================
// 指のカーソル
// ==============================

const fingerImage = document.getElementById("fingerImage");

if (fingerImage) {

    // マウスについて動く
    ocean.addEventListener("pointermove", (event) => {

        fingerImage.style.left = event.clientX + "px";
        fingerImage.style.top = event.clientY + "px";

        fingerImage.style.display = "block";
    });

    // 海の外では消える
    ocean.addEventListener("pointerleave", () => {

        fingerImage.style.display = "none";
    });

    // 押すと小さくなる
    ocean.addEventListener("pointerdown", () => {

        fingerImage.classList.add("pressed");
    });

    // 離すと元に戻る
    window.addEventListener("pointerup", () => {

        fingerImage.classList.remove("pressed");
    });

    window.addEventListener("pointercancel", () => {

        fingerImage.classList.remove("pressed");
    });
}
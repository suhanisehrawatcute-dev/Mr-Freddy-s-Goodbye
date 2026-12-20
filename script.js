// 1. Grab sherlock and all objects from the page
const sherlock = document.querySelector(".sherlock");
const freddys = document.querySelectorAll(".object");
const stage = document.querySelector(".stage")

// 2. Remember where sherlock is
let x = 0;
let y = 0;

// 3. Listen for arrow key presses
document.onkeydown = function (event) {
    // a. Ignore keys that aren't arrows
    if (!event.key.includes("Arrow")) return;

    // b. Update x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. Keep sherlock inside the desk boundaries
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // d. Move sherlock on screen (offset by -10px so it centers on objects)
    sherlock.style.left = x - 10 + "px";
    sherlock.style.top = y - 10 + "px";

    // e. Zoom in when landing on an object, shrink when leaving
    stage.className = "stage";
    for (const freddy of freddys) {
        if (x === freddy.offsetLeft && y === freddy.offsetTop) {
            freddy.classList.add("big");
            stage.classList.add("open-" + freddy.id);
        } else {
            freddy.classList.remove("big");
        }
    }
};
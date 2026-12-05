// Exit button on puzzle pages: go back into the level the player came from
const params = new URLSearchParams(window.location.search);
const level = params.get("level");
const exitBtn = document.querySelector(".exit-btn");

if (exitBtn && level) {
    exitBtn.href = "level.html?level=" + level + "&resume=1";
}
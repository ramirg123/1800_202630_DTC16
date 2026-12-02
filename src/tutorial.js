import { TILE, starImage, drawRoom } from "./tiles.js";

import { db } from "./firebaseConfig.js";
import { doc, getDoc } from "firebase/firestore";
import { onAuthReady } from "./authentication.js";

let player = null;

const SCENES = {
    move: {
        room: [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        player: { row: 2, col: 4 }
    },
    stars: {
        room: [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 5, 0, 5, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        player: { row: 1, col: 2 }
    },
    door: {
        room: [
            [1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 2, 1],
            [1, 1, 1, 1, 1, 1, 1]
        ],
        player: { row: 1, col: 2 }
    }
};

onAuthReady(async function (user) {
    if (user) {
        const snap = await getDoc(doc(db, "users", user.uid));
        const name = snap.exists() ? snap.data().character : null;
        player = characters.find(function (c) { return c.name === name; }) || null;
    }
    drawAll();   // redraw with their character
});

function drawPlayer(ctx, x, y) {
    if (player && typeof drawCharacter === "function") {
        if (player.ninja) {
            drawCharacter(ctx, player, x + 3, y + 4, 16);
        } else {
            drawCharacter(ctx, player, x + 2, y + 2, 20);
        }
    } else {
        ctx.fillStyle = "red";   // same as the in-game sprite
        ctx.fillRect(x + 4, y + 4, 16, 16);
    }
}

function drawScene(canvas) {
    const scene = SCENES[canvas.dataset.scene];
    if (!scene) return;
    const rows = scene.room;

    const width = rows[0].length * TILE;
    const height = rows.length * TILE;
    const scale = window.devicePixelRatio || 1;
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.style.aspectRatio = width + " / " + height;

    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    drawRoom(ctx, rows);
    drawPlayer(ctx, scene.player.col * TILE, scene.player.row * TILE);
}

function drawAll() {
    document.querySelectorAll("canvas[data-scene]").forEach(drawScene);
}

drawAll();
starImage.addEventListener("load", drawAll);   // redraw once the star image arrives

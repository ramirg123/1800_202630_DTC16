// ---------- tile drawing ----------
// Used by src/game.js and src/tutorial.js

export const TILE = 24;
export const STAR = 5;
export const OPEN_DOOR = 6;

const FLOOR_LIGHT = "#9b74c8";
const FLOOR_DARK = "#633f7d";
const WALL_COLOUR = "#19161e";

export const starImage = new Image();
starImage.src = "images/star.png";

export function drawRoom(ctx, room) {
    for (let row = 0; row < room.length; row++) {
        for (let col = 0; col < room[row].length; col++) {
            let x = col * TILE;
            let y = row * TILE;
            let tile = room[row][col];

            // ---------- Floor (chess board) ----------
            if (tile != 1) {
                ctx.fillStyle = (row + col) % 2 == 0 ? FLOOR_LIGHT : FLOOR_DARK;
                ctx.fillRect(x, y, TILE, TILE);
            }

            // ---------- Walls ----------
            if (tile == 1) {
                ctx.fillStyle = WALL_COLOUR;
                ctx.fillRect(x, y, TILE, TILE);

            // ---------- Stars ----------
            } else if (tile == STAR) {
                ctx.drawImage(starImage, x + 4, y + 4, TILE - 8, TILE - 8);

            // ---------- Open Doors ----------
            } else if (tile == OPEN_DOOR) {
                ctx.fillStyle = "#5c3a1e";
                ctx.fillRect(x, y, TILE, TILE);
                ctx.fillStyle = "#0c000b";
                ctx.fillRect(x + 4, y + 4, TILE - 8, TILE - 4);

            // ---------- Closed Doors ----------
            } else if (tile >= 2) {
                ctx.fillStyle = "#5c3a1e";
                ctx.fillRect(x, y, TILE, TILE);
                ctx.fillStyle = "#8b5a2b";
                ctx.fillRect(x + 4, y + 4, TILE - 8, TILE - 4);
                ctx.fillStyle = "#6b4423";
                ctx.fillRect(x + TILE / 2 - 1, y + 4, 2, TILE - 4);
                ctx.fillStyle = "#f2c230";
                ctx.fillRect(x + TILE - 12, y + TILE / 2, 4, 4);
            }
        }
    }
}
import { LEVELS } from "./levels.js";
import { db } from "./firebaseConfig.js";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { onAuthReady } from "./authentication.js";

const list = document.getElementById("times-list");

onAuthReady(async function (user) {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // Load every level this player has a best time for
    const best = {};
    const snaps = await getDocs(collection(db, "users", user.uid, "levels"));
    snaps.forEach(function (d) {
        best[d.id] = d.data();
    });

    // One row per level, finished or not
    const levelNumbers = Object.keys(LEVELS);
    for (let i = 0; i < levelNumbers.length; i++) {
        const num = levelNumbers[i];
        const record = best[num];

        const row = document.createElement("div");
        row.className = "time-row";

        const name = document.createElement("span");
        name.className = "time-level";
        name.textContent = "Level " + num;

        const time = document.createElement("span");
        time.className = "time-value";
        if (record) {
            time.textContent = record.timeText;
        } else {
            time.textContent = "—";
            row.classList.add("unplayed");
        }

        row.appendChild(name);
        row.appendChild(time);
        if (record) {
            const clearBtn = document.createElement("button");
            clearBtn.className = "reset-btn";
            clearBtn.textContent = "Clear";
            clearBtn.onclick = function () {
                clearLevel(user.uid, num, row, time, clearBtn);
            };
            row.appendChild(clearBtn);
        }

        list.appendChild(row);
    }
});

// Delete this player's best time for one level
async function clearLevel(uid, num, row, time, clearBtn) {
    if (!confirm("Clear your best time for Level " + num + "?")) return;

    await deleteDoc(doc(db, "users", uid, "levels", String(num)));

    // Show the level as unfinished again
    time.textContent = "—";
    row.classList.add("unplayed");
    clearBtn.remove();
}
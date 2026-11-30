// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index:         resolve(__dirname, "index.html"),
                achievements:  resolve(__dirname, "achievements.html"),
                login:         resolve(__dirname, "login.html"),
                main:          resolve(__dirname, "main.html"),
                profile:       resolve(__dirname, "profile.html"),
                levelSelect:   resolve(__dirname, "level-select.html"),
                level:         resolve(__dirname, "level.html"),
                winscreen:     resolve(__dirname, "winscreen.html"),
                wordgame:      resolve(__dirname, "wordgame.html"),
                groupgame:     resolve(__dirname, "groupgame.html"),
                streetview:    resolve(__dirname, "streetview.html"),
                flagchallenge: resolve(__dirname, "flagchallenge.html"),
                geotest:       resolve(__dirname, "geotest.html")
            }
        }
    }
});
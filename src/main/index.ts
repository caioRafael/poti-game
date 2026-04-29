import { app, BrowserWindow } from "electron";
import path from "path";
import * as fs from "fs";
import { fileURLToPath } from "url";

let mainWindow: BrowserWindow | null = null;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RELOAD_DEBOUNCE_MS = 400;
const RELOAD_GRACE_MS = 1500;

const createWindow = () => {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
        },
    })

    const htmlPath = path.join(__dirname, "../renderer/index.html");

    mainWindow.webContents.on("did-fail-load", (_event, errorCode, errorDescription, validatedURL) => {
        console.error("[Electron] did-fail-load", { errorCode, errorDescription, validatedURL });
    });

    mainWindow.loadFile(htmlPath);

    if(!app.isPackaged) {
        const rendererPath = path.join(__dirname, '..', 'renderer');
        const windowOpenedAt = Date.now();
        let reloadTimer: ReturnType<typeof setTimeout> | null = null;

        const scheduleReload = (eventType: string, filename: string) => {
            if (Date.now() - windowOpenedAt < RELOAD_GRACE_MS) return;
            if (reloadTimer) clearTimeout(reloadTimer);
            reloadTimer = setTimeout(() => {
                reloadTimer = null;
                if (!mainWindow?.isDestroyed()) {
                    console.log(`[Fast Reload] ${eventType} ${filename}`);
                    mainWindow?.reload();
                }
            }, RELOAD_DEBOUNCE_MS);
        };

        const watcher = fs.watch(rendererPath, { recursive: true}, (eventType, filename) => {
            if(filename && (filename.endsWith('.js') || filename.endsWith('.html'))) {
                scheduleReload(eventType, filename);
            }
        });

        mainWindow.on("closed", () => {
            watcher.close();
        });
    }
}

app.whenReady().then(() => {
    createWindow();
    if (!app.isPackaged) {
        console.log("[Electron] Development run: if you do not see the window, use the Dock or Cmd+Tab.");
    }
    app.on('activate', () => {
        if(BrowserWindow.getAllWindows().length === 0) createWindow();
    })
})

app.on('window-all-closed', () => {
    if(process.platform !== 'darwin') app.quit();
})

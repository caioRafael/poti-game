import { app, BrowserWindow } from "electron";
import path from "path";
import * as fs from "fs";
import { fileURLToPath } from "url";

let mainWindow: BrowserWindow | null = null;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
    mainWindow.loadFile(htmlPath);

    if(!app.isPackaged) {
        const rendererPath = path.join(__dirname, '..', 'renderer');

        fs.watch(rendererPath, { recursive: true}, (eventType, filename) => {
            if(filename && (filename.endsWith('.js') || filename.endsWith('html'))) {
                console.log(`[Fast Reload] ${eventType} ${filename}`);
                mainWindow?.reload();
            }
        })
    }
}

app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
        if(BrowserWindow.getAllWindows().length === 0) createWindow();
    })
})

app.on('window-all-closed', () => {
    if(process.platform !== 'darwin') app.quit();
})

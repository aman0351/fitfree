# How to Launch FitFree Manually

FitFree is completely client-side and can be run on your computer using multiple simple methods. Since your system has both **Node.js** and **Python** installed, you can use any of the methods below to boot it up!

---

## ⚡ Method 1: Using Node.js (Recommended)
This is the most reliable method. It uses the custom web server script (`server.js`) included in your folder to serve files with standard local storage and visual permissions.

### Steps:
1. Open **PowerShell** or **Command Prompt (CMD)** on your computer.
2. Navigate to the project directory by typing:
   ```powershell
   d:
   cd d:\antigravity
   ```
3. Start the local server by running:
   ```bash
   node server.js
   ```
4. You will see the message:
   `FitFree Server running locally at http://localhost:8080`
5. Open your web browser and navigate to:
   👉 **[http://localhost:8080](http://localhost:8080)**

---

## 🐍 Method 2: Using Python (Alternative Web Server)
If you prefer to use Python's built-in server without running `server.js`, you can do so in a single command:

### Steps:
1. Open **PowerShell** or **Command Prompt (CMD)**.
2. Navigate to the project directory:
   ```powershell
   d:
   cd d:\antigravity
   ```
3. Start Python's built-in HTTP server on port `8000` (or any other port you prefer):
   ```powershell
   python -m http.server 8000
   ```
4. Open your web browser and navigate to:
   👉 **[http://localhost:8000](http://localhost:8000)**

---

## 🖱️ Method 3: Double-Click (Direct Local File)
If you want to view the website without running any command lines or terminal processes:

### Steps:
1. Open **Windows File Explorer** and navigate to:
   `d:\antigravity`
2. Find the file named **`index.html`**.
3. **Double-click** it. It will open instantly in your default web browser!

*Note: While most elements (like layout, styles, canvas particles, and calculators) will work immediately, some browsers impose security restrictions on `localStorage` when running raw files, which might affect the calorie tracker saving data on page reload. Methods 1 and 2 are recommended for the full production experience.*

@echo off
cd /d "%~dp0"
echo ============================================
echo  Lancement du serveur local Albion (Node.js)
echo  URL : http://localhost:5500/index.html
echo ============================================

REM Installer express si non présent
if not exist node_modules (
  echo Installation de express...
  npm init -y
  npm install express
)

node server.js
pause

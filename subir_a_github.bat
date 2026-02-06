@echo off
echo ========================================================
echo       CONFIGURANDO Y SUBIENDO A GITHUB (FitTrack)
echo ========================================================
echo.

cd /d "c:\Users\missi\.gemini\antigravity\playground\prograde-aldrin"

echo 1. Inicializando repositorio...
git init
git config user.name "FitTrack User"
git config user.email "user@example.com"

echo.
echo 2. Guardando archivos...
git add .
git commit -m "Initial launch of FitTrack app"

echo.
echo 3. Configurando destino (GitHub)...
git branch -M main
:: Eliminamos 'origin' por si ya existia para evitar errores
git remote remove origin 2>nul
git remote add origin https://github.com/antiiavaz/AntigravityApp.git

echo.
echo 4. SUBIENDO CÓDIGO...
echo Se abrirá una ventana para iniciar sesión en GitHub.
echo.
git push -u origin main

echo.
echo ========================================================
echo PROCESO FINALIZADO
echo.
echo Si ves mensajes de error arriba, avísame.
echo Si dice "Branch 'main' set up to track...", TODO CORRECTO.
echo ========================================================
pause

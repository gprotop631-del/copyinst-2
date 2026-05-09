@echo off
echo Starting Instagram Copy Bot (production)...
echo.

if not exist ".env" (
    echo Error: .env file not found!
    echo Copy .env.example to .env and configure it first.
    pause
    exit /b 1
)

echo Starting bot...
echo.

call npm start

pause
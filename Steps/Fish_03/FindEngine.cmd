@echo off
if defined UE59_ROOT if exist "%UE59_ROOT%\Engine\Build\BatchFiles\Build.bat" exit /b 0
for %%D in ("%USERPROFILE%\Epic Games\UE_5.9" "%ProgramFiles%\Epic Games\UE_5.9" "D:\Epic Games\UE_5.9") do (
    if exist "%%~D\Engine\Build\BatchFiles\Build.bat" (
        set "UE59_ROOT=%%~D"
        exit /b 0
    )
)
echo Set UE59_ROOT to your UE_5.9 directory, then try again.
exit /b 1

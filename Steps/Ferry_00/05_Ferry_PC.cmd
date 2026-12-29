@echo off
setlocal
call "%~dp0FindEngine.cmd"
if errorlevel 1 goto failed
if not exist "%UE59_ROOT%\Engine\Binaries\Win64\UnrealEditor.exe" goto failed
start "" "%UE59_ROOT%\Engine\Binaries\Win64\UnrealEditor.exe" "%~dp0ArcadeLab.uproject" /Game/Lab/L_Ferry -game -corelimit=4 -DisablePlugins=ModelContextProtocol -d3d11 -NoHMD -windowed -ResX=960 -ResY=540 -nosplash -NoLiveCoding -nop4
exit /b 0
:failed
echo Check the UE 5.9 installation and UE59_ROOT.
pause
exit /b 1

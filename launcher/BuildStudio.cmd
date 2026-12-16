@echo off
setlocal
pushd "%~dp0"
"%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /platform:x64 /codepage:65001 /optimize+ /out:Studio.exe /r:System.Windows.Forms.dll /r:System.Drawing.dll Studio.cs
set "rc=%errorlevel%"
popd
exit /b %rc%

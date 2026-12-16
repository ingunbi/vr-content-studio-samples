# Windows 작품실 빌드

실습만 할 때에는 [통합 ZIP](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.2)을 받으세요. 이 폴더에는 Windows 실행기 소스가 있습니다.

Windows x64에서 .NET Framework 4.8의 C# 컴파일러로 빌드합니다. 이 폴더에서 BuildStudio.cmd를 실행한 후 Studio.exe를 VR작품실.exe로 바꾸어 통합 ZIP의 web 폴더 옆에 놓습니다. [VR연결확인.exe 빌드](LinkCheck)를 마치면 그 옆에 복사합니다. 두 점검실과 OpenXR 로더는 원래 native 폴더에 둡니다.

실행기는 웹 실습을 이 PC의 127.0.0.1에서만 엽니다. 실행기를 닫으면 서버가 종료됩니다.

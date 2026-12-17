# Windows 작품실 빌드

실습만 할 때에는 [통합 ZIP](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.3)을 받으세요. 이 폴더에는 Windows 실행기 소스가 있습니다.

Windows x64에서 .NET Framework 4.8의 C# 컴파일러로 빌드합니다. 이 폴더에서 BuildStudio.cmd를 실행한 후 Studio.exe를 VR작품실.exe로 바꾸어 통합 ZIP의 web 폴더 옆에 놓습니다. [VR연결확인.exe 빌드](LinkCheck)를 마치면 그 옆에 복사합니다. 두 점검실과 OpenXR 로더는 원래 native 폴더에 둡니다.

v1.1.3에서는 기본판과 공조 표시등을 키보드로 열 때 모두 DirectX 11로 시작합니다. 키보드 연습은 1,280 × 800 창에서 진행합니다. 헤드셋에서는 **PC VR 연결 확인**을 열고 판을 고릅니다. **VR 실습 시작**과 **720프레임 측정** 모두 DirectX 11에서 헤드셋 권장 해상도를 사용합니다.

실행기는 웹 실습을 이 PC의 127.0.0.1에서만 엽니다. 실행기를 닫으면 서버가 종료됩니다.

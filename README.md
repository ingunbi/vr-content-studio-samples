# VR 가상현실 콘텐츠 제작

김인권 지음 · 아이스큐브랩　|　Windows · Unreal Engine 5.9 · 블루프린트 · v1.4.0

**[단계별 실습실](https://ingunbi.github.io/vr-content-studio-samples/)**　·　[첫 연습 받기](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/First_00.zip)　·　[8쪽 실습 안내](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Steps-UE59.pdf)　·　[18개 프로젝트](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.4.0)

빙하 리그에서 말렛을 움직이고 부두의 포수에서 새총을 당겨 보세요. 괴물 낚시까지 마쳤다면 궤도 정비소와 해협 우편선에서 직접 두 손의 동작에 성공과 실패를 연결합니다.

> 책에 **달의 기록관**이나 **브라우저** 실습이 나오면 [이전 실습 v1.0.0](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.0.0)을 이용하세요. 궤도 정비소와 해협 우편선의 이름은 같아도 프로젝트와 조작법이 다릅니다. 게임 세 편으로 끝나는 300쪽 원고는 [v1.3.1](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.3.1)과 쪽수가 맞습니다.

## 단계별 파일 받기

|실습|시작|중간 1|중간 2|완성|
|---|---|---|---|---|
|첫 연습|[First_00 · 9쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/First_00.zip)|—|—|[First_01 · 38쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/First_01.zip)|
|빙하 리그|[Rink_00 · 39쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Rink_00.zip)|[Rink_01 · 50쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Rink_01.zip)|[Rink_02 · 75쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Rink_02.zip)|[Rink_03 · 98쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Rink_03.zip)|
|부두의 포수|[Harbor_00 · 99쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Harbor_00.zip)|[Harbor_01 · 115쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Harbor_01.zip)|[Harbor_02 · 142쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Harbor_02.zip)|[Harbor_03 · 168쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Harbor_03.zip)|
|괴물 낚시|[Fish_00 · 169쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Fish_00.zip)|[Fish_01 · 193쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Fish_01.zip)|[Fish_02 · 220쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Fish_02.zip)|[Fish_03 · 258쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Fish_03.zip)|
|궤도 정비소|[Orbit_00 · 259쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Orbit_00.zip)|—|—|[Orbit_01 · 273쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Orbit_01.zip)|
|해협 우편선|[Ferry_00 · 274쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Ferry_00.zip)|—|—|[Ferry_01 · 288쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.4.0/Ferry_01.zip)|

1. ZIP을 내려받아 Windows에서 모두 풀어 주세요. 파일마다 독립된 프로젝트가 들어 있습니다. 첫 연습은 First.uproject를, 게임은 ArcadeLab.uproject를 UE 5.9로 여세요.
2. 00에서 시작해 같은 폴더에 계속 저장하세요. 막히면 해당 단계의 ZIP을 **다른 폴더**에 풉니다. Content/Lab에서 같은 이름의 블루프린트를 열고 Event Graph를 비교하세요.
3. 심화 두 편의 시작본에는 장면, 양손 입력, 이동과 연출이 준비되어 있습니다. BP_Orbit의 CheckFit과 TryDock, BP_Ferry의 DockTest와 MailKey를 찾아 빨간 Custom Event 뒤에 게임 규칙을 만드세요. 완성본은 각각 01입니다.
4. 첫 연습은 Play로 실행합니다. 게임은 컴파일하고 모두 저장한 뒤 에디터를 닫고 작업한 폴더에서 _PC.cmd 파일을 여세요. 엔진을 못 찾으면 UE59_ROOT를 UE_5.9 설치 폴더로 지정하세요.

## 완성한 뒤 시험하기

- **첫 연습**　D를 눌러 원반을 옮기고 손을 떼서 멈춰 보세요. R을 누르면 다시 가운데로 돌아옵니다. 헤드셋 없이 키보드로 연습합니다.
- **빙하 리그**　PC에서는 스페이스바로 시작합니다. A와 D로 좌우를 막고 W와 S로 앞뒤를 조절하세요. 먼저 다섯 골을 넣으면 이깁니다. VR에서는 오른손 그립으로 시작합니다. 다시 쥐면 현재 손 위치를 기준으로 말렛이 가운데로 옵니다.
- **부두의 포수**　F를 누른 채 스페이스바로 고무줄을 당기고 A, D, W, S로 조준합니다. 스페이스바를 먼저 놓으면 발사하고 F를 먼저 놓으면 취소합니다. VR에서는 왼손 그립을 쥔 채 오른손으로 당겨 오른손 그립만 풉니다. 세 표적이 돌아온 뒤 다시 당기세요.
- **괴물 낚시**　F로 낚싯대를 들고 스페이스바로 찌를 던집니다. ‘지금!’이 뜨면 한 번 더 눌러 챕니다. R로 감다가 경고가 뜨면 놓으세요. 오른손으로 대를 들고 던집니다. 찌가 잠길 때 들어 올리고 왼손으로 릴 손잡이를 쥐어 감습니다.
- **궤도 정비소**　F를 누른 채 W, A, S, D로 이동하고 Q와 E로 돌립니다. 두 화살표를 맞춘 뒤 F를 놓습니다. 세 번 실패하기 전에 회로 세 개를 복구하세요. R은 다시 시작입니다.
- **해협 우편선**　W로 출발하고 A와 D로 조타합니다. S는 후진입니다. GAP 260 근처에서 W를 놓고 발송 준비가 뜨면 스페이스바를 누르세요. 예인선을 피해 42초 안에 세 통을 배달하세요. 결과 화면에서는 같은 버튼으로 다시 시작합니다.

## 퀘스트 3에서 플레이하기

Quest Link에서 PC VR 화면이 뜨면 작업한 폴더에서 아래 파일을 **하나만** 실행하세요. 낚싯대 기울기와 릴 회전을 따로 확인할 때는 편집기의 VR Preview를 사용합니다.

|작품|PC에서 열 파일|첫 동작|
|---|---|---|
|빙하 리그|01_Rink_VR.cmd|오른손을 편하게 놓고 그립을 쥐었다 놓습니다.|
|부두의 포수|02_Harbor_VR.cmd|왼손으로 새총을 잡고 오른손으로 당깁니다.|
|괴물 낚시|03_Fish_VR.cmd|오른손으로 낚싯대를 들고 왼손으로 릴을 돌립니다.|
|궤도 정비소|04_Orbit_VR.cmd|왼손 그립으로 코어를 옮깁니다. 오른손 그립을 쥐고 왼손 주위로 돌린 뒤 왼손을 놓습니다.|
|해협 우편선|05_Ferry_VR.cmd|왼손 그립으로 조타하고 오른손 그립으로 가속합니다. 감속 후 오른쪽 검지로 보냅니다.|

앞 세 게임의 완성본은 Quest 3와 유선 Quest Link로 플레이한 v1.3.1과 프로젝트가 같습니다. 두 심화 게임의 성공·실패·재시작은 PC에서 확인했습니다. **심화 게임의 헤드셋 착용 시험은 아직 하지 않았습니다.** 다섯 게임은 Windows, DirectX 11, OpenXR 환경을 사용합니다.

개인 낚시 기록은 프로젝트의 Saved/SaveGames/SchoolPier_v1.sav에 남습니다. 공개 ZIP에는 개인 기록을 넣지 않았습니다.

[단계별 프로젝트 폴더](Steps/) · [파일별 SHA-256](SHA256SUMS) · [이전 통합본 v1.2.0](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.2.0)

Unreal Engine과 Epic Games의 VR 템플릿에는 [Unreal Engine 라이선스](https://www.unrealengine.com/eula/unreal)가 적용됩니다.

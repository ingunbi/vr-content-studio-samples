# VR 가상현실 콘텐츠 제작

김인권 지음 · 아이스큐브랩

**[세 게임과 블루프린트 받기](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.2.0/ArcadeLab-UE59-Reef.zip)**　·　[실습 안내 PDF](https://ingunbi.github.io/vr-content-studio-samples/ArcadeLab-Guide.pdf)　·　[화면으로 보는 조작법](https://ingunbi.github.io/vr-content-studio-samples/)

Windows에 Unreal Engine 5.9를 설치하고 ZIP을 푼 뒤 ArcadeLab 폴더를 엽니다. PC에서 먼저 한 판 해 보고, Quest Link로 PC VR에 연결한 다음 같은 게임을 양손으로 조작해 보세요. 기본 그래픽 설정은 DirectX 11입니다.

|순서|목표|PC에서 시작|Quest Link|열어 볼 블루프린트|
|---|---|---|---|---|
|하 · 빙하 리그|펭귄보다 먼저 다섯 골 넣기|01_Rink_PC.cmd|01_Rink_VR.cmd|BP_Rink|
|중 · 부두의 포수|새총으로 해적 풍선 여섯 개 맞히기|02_Harbor_PC.cmd|02_Harbor_VR.cmd|BP_Slingshot|
|상 · 괴물 낚시|어종마다 다른 입질을 읽고 내 최고 기록 깨기|03_Fish_PC.cmd|03_Fish_VR.cmd|BP_ReefAngler|

[조작과 준비](ArcadeLab/먼저_읽기.md) · [첫 번째 블루프린트 실험](ArcadeLab/블루프린트_첫실험.md) · [프로젝트](ArcadeLab/) · [다운로드 파일 검증](SHA256SUMS)

![괴물 낚시에서 달빛 가오리를 낚은 장면](docs/ray.png)

## 직접 고쳐 보기

1. 압축을 푼 폴더를 복사해 두세요. 게임을 종료한 뒤 작업할 사본의 ArcadeLab.uproject를 엽니다.
2. Ctrl+Space로 콘텐츠 드로어를 열고 Content/Lab에서 L_Rink, L_Harbor, L_Fish 중 하나를 엽니다.
3. 해당 블루프린트의 Event Graph에서 PlacePuck, AimPath, Cast를 각각 검색합니다. 값을 하나 바꿔 Compile을 누르고 저장한 뒤 플레이합니다.

낚시 기록은 실행한 프로젝트의 Saved/SaveGames/PierRecords_v1.sav에 저장됩니다. 폴더를 옮길 때 이 파일을 챙기세요. 실습 ZIP에는 개인 기록이 없습니다.

Unreal Engine 및 Epic Games의 VR 템플릿에는 [Unreal Engine 라이선스](https://www.unrealengine.com/eula/unreal)가 적용됩니다.

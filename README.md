# VR 가상현실 콘텐츠 제작

김인권 지음 · 아이스큐브랩　|　Windows · Unreal Engine 5.9 · 블루프린트

**[단계별 실습실](https://ingunbi.github.io/vr-content-studio-samples/)**　·　[첫 연습 받기](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/First_00.zip)　·　[실습 안내 PDF](https://ingunbi.github.io/vr-content-studio-samples/Steps-UE59.pdf)　·　[전체 릴리스](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.3.0)

UE 5.9가 처음이면 9쪽에서 원반 하나를 움직여 보세요. 게임마다 시작본인 **00**에는 무대와 부품, 입력 자료와 연출용 노드가 있습니다. 책을 따라 게임 규칙을 직접 연결합니다. 중간에 막히면 01·02를 새 폴더에 풀어 이어서 작업하세요. 03은 완성된 게임입니다. 첫 연습은 00과 01 두 단계입니다.

1. 사용하려는 ZIP을 Windows PC에 내려받아 모두 풀어 주세요. 각 ZIP은 하나의 독립 프로젝트입니다.
2. 원반 연습은 First.uproject, 게임은 ArcadeLab.uproject를 엽니다. Content/Lab 안에서 해당 설계도의 Event Graph를 엽니다.
3. 편집을 마치면 컴파일하고 모두 저장하세요. 게임별 03 폴더의 _PC.cmd를 실행하면 완성본을 확인할 수 있습니다. 퀘스트에서 Quest Link의 PC VR 화면이 열린 다음에는 PC에서 _VR.cmd를 실행합니다.

|실습|시작|중간 1|중간 2|완성|
|---|---|---|---|---|
|첫 연습|[First_00 · 9쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/First_00.zip)|—|—|[First_01 · 38쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/First_01.zip)|
|빙하 리그|[Rink_00 · 39쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Rink_00.zip)|[Rink_01 · 52쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Rink_01.zip)|[Rink_02 · 78쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Rink_02.zip)|[Rink_03 · 103쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Rink_03.zip)|
|부두의 포수|[Harbor_00 · 104쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Harbor_00.zip)|[Harbor_01 · 124쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Harbor_01.zip)|[Harbor_02 · 154쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Harbor_02.zip)|[Harbor_03 · 183쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Harbor_03.zip)|
|괴물 낚시|[Fish_00 · 184쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Fish_00.zip)|[Fish_01 · 214쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Fish_01.zip)|[Fish_02 · 244쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Fish_02.zip)|[Fish_03 · 283쪽](https://github.com/ingunbi/vr-content-studio-samples/releases/download/v1.3.0/Fish_03.zip)|

## 완성한 뒤 시험하기

- **첫 연습**　D를 눌러 원반을 옮기고 손을 떼서 멈춰 보세요. R을 누르면 다시 가운데로 돌아옵니다. 헤드셋 없이 키보드로 연습합니다.
- **빙하 리그**　스페이스바로 시작해 A와 D로 좌우를 막고 W와 S로 앞뒤를 조절합니다. 다섯 골을 먼저 넣으면 이깁니다. 편하게 내민 오른손으로 그립을 쥐었다가 놓고 손을 움직입니다.
- **부두의 포수**　F를 누른 채 스페이스바로 고무줄을 당기고 A, D, W, S로 조준합니다. 스페이스바를 먼저 놓으면 발사하고 F를 먼저 놓으면 취소합니다. 왼손 그립을 쥔 채 오른손으로 당깁니다. 발사할 때는 오른손 그립만 풉니다.
- **괴물 낚시**　F로 낚싯대를 들고 스페이스바로 찌를 던집니다. ‘지금!’이 뜨면 한 번 더 눌러 챕니다. R로 감다가 경고가 뜨면 놓으세요. 오른손으로 대를 들고 던집니다. 찌가 잠길 때 들어 올리고 왼손으로 릴 손잡이를 쥐어 감습니다.

저장한 낚시 기록은 실행한 프로젝트의 Saved/SaveGames/SchoolPier_v1.sav에 있습니다. ZIP에는 개인 기록을 넣지 않았습니다.

[단계별 프로젝트 폴더](Steps/)와 [파일별 SHA-256](SHA256SUMS)을 확인할 수 있습니다. 이전 완성 프로젝트는 [v1.2.0](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.2.0)과 [ArcadeLab](ArcadeLab/)에 보관했습니다.

Unreal Engine과 Epic Games의 VR 템플릿에는 [Unreal Engine 라이선스](https://www.unrealengine.com/eula/unreal)가 적용됩니다.

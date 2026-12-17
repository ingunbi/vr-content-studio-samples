# VR 가상현실 콘텐츠 제작 실습 자료

김인권 지음 · 아이스큐브랩

문과 차단기를 확인하는 언리얼 점검실, 전시를 편집하는 달의 기록관, 관측기를 조립하는 궤도 정비소, 12초 공연을 만드는 소리극장, 물때를 읽고 배를 보내는 해협 우편선을 수록했습니다.

[브라우저 작품실 열기](https://ingunbi.github.io/vr-content-studio-samples/) · [UE 5.9 Windows 실습 자료와 편집 프로젝트](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.4)

[첫 실행 화면과 해결 방법](evidence/start) · [웹 VR 시작 안내](https://ingunbi.github.io/vr-content-studio-samples/start.html) · [PC VR 연결 확인 도구](launcher/LinkCheck)

Windows에서는 릴리스의 **VR-Studio-Windows-x64-UE59.zip**을 모두 풀고 **VR작품실.exe**를 엽니다. 위쪽에서 키보드용 기본판·공조 표시등 또는 헤드셋용 **PC VR 연결 확인**을 고르세요. GitHub의 자동 생성 Source code ZIP에는 Windows 실행판과 UE 프로젝트가 들어 있지 않습니다.

![Windows 통합 ZIP의 실행기](evidence/start/launcher.png)

| 작품 | 첫 실습 | 자료 |
|---|---|---|
| VR 안전 점검실 | `1`, Enter, `2`, Enter로 두 대상을 확인하고 `3`, Enter로 초기화합니다. 확장판에서는 `4`가 공조 표시등을 가리킵니다. | [Windows 실행 파일과 UE 5.9 프로젝트](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.4) |
| 달의 기록관 | 작품의 면을 조사해 단서를 채록하고 전시 순서와 해설을 정합니다. | [전시장 입장](https://ingunbi.github.io/vr-content-studio-samples/?project=gallery) · [소스](docs/projects/gallery) |
| 궤도 정비소 | 반사경·필터·센서를 조립하고 암전 보정 뒤 스펙트럼을 읽습니다. | [정비소 열기](https://ingunbi.github.io/vr-content-studio-samples/?project=repair) · [소스](docs/projects/repair) |
| 비 오는 밤의 소리극장 | 열차와 소리의 방향이 어긋납니다. 세 막의 막차 소리를 맞춰 보세요. | [무대 열기](https://ingunbi.github.io/vr-content-studio-samples/?project=sound) · [기본 악보 WAV](https://ingunbi.github.io/vr-content-studio-samples/projects/sound/opening-score.wav) · [빗소리판 WAV](https://ingunbi.github.io/vr-content-studio-samples/projects/sound/curtain-of-rain.wav) · [소스](docs/projects/sound) |
| 해협 우편선 | 종탑섬과 동쪽 등대에 편지를 전하고 본항으로 돌아오세요. 12분 안에 귀항하면 급행 성공입니다. | [항구 열기](https://ingunbi.github.io/vr-content-studio-samples/?project=post) · [항해 작업지](https://ingunbi.github.io/vr-content-studio-samples/projects/post/chart.html) · [소스](docs/projects/post) |

처음부터 카메라와 광선을 만들어 보려면 [시선 측정실 4단계](https://ingunbi.github.io/vr-content-studio-samples/starter/index.html)를 엽니다. 데스크톱에서는 마우스 클릭, 오른쪽 버튼 드래그, 방향키와 Enter로 조작합니다. 실제 헤드셋에서는 브라우저가 HTTPS와 몰입형 WebXR 세션을 지원해야 합니다. 실기 착용, 추적 회복, 양안 가독성은 장비에서 별도로 확인하세요.

## 두 작품의 첫 도전

**비 오는 밤의 소리극장**에서 ‘공연 재생’을 누르세요. 열차는 왼쪽에서 오른쪽으로 지나갑니다. 막차 소리는 어느 쪽으로 가나요? ‘막차 저음’을 고르고, 각 막의 ‘위치’를 바꿔 열차와 소리가 같은 방향으로 가게 해 보세요. 세기는 1 이상으로 두고 12초 공연을 끝까지 들어 보세요. 두 번째 공연에서는 비와 종도 바꿔 보세요.

**해협 우편선**에서 ‘종탑섬’을 누르면 첫 목적지가 예정표에 올라갑니다. 동쪽 등대를 거쳐 본항으로 이어지는 길을 찾아 ‘출항’을 누르세요. 노란 깃발이 내려가면 편지를 건넨 겁니다. 12분이 지나도 두 곳에 배달하고 돌아오면 완주입니다. ‘새 항차’로 같은 화면에서 기록에 도전하세요.

<details><summary>막힐 때만 펼쳐 보기</summary>

- 막차 저음의 위치를 1막 왼쪽, 2막 가운데, 3막 오른쪽으로 맞추세요. ‘트랙 듣기’는 한 막만 들려줍니다. 세 막을 확인할 때는 ‘공연 재생’을 누르세요.
- 종탑섬 → 동쪽 등대 → 흰 부표 → 본항을 찍고 출항하면 12분에 돌아옵니다. 반대 방향에서는 등대에 도착하는 6분에 간조입니다. ‘1분 대기’를 두 번 넣으면 14분에 돌아옵니다.

</details>

[Quest 3에서 해 본 조작과 개선한 점](evidence/performance/quest3-web/README.md) · [PC에서 Quest로 보내기](https://ingunbi.github.io/vr-content-studio-samples/start.html#quest)

## 실행 환경

v1.1.4는 두 점검실의 Windows 실행판과 UE 5.9 편집 프로젝트를 **DirectX 11**로 시작합니다. PC VR은 헤드셋 권장 해상도를 유지합니다. 화면이 끊기면 `VR-Light.cmd`로 작은 글자가 읽히는지 비교하세요. 이전의 DirectX 12로 열려면 `VR-DX12.cmd`를 사용합니다.

Quest 3 유선 Link에서 v1.1.2 확장판의 DX11과 경량 설정은 첫 160개를 뺀 560개 프레임에서 모두 평균 72.0 fps를 기록했습니다. [실기 결과와 원자료](evidence/performance/quest3/README.md) · [측정 방법](evidence/performance) · [이전 v1.1.2 자료](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.2)

## 내 컴퓨터에서 수정하기

기본 점검실은 `native/Windows/Desktop.cmd`, 세 대상 확장판은 `native/AirLamp/Windows/Desktop.cmd`에서도 실행할 수 있습니다. 실행기를 열어 둔 동안 로컬 웹 서버가 동작합니다. 압축을 푼 `web` 폴더가 저장소의 `docs`와 같은 역할을 합니다.

브라우저 소스를 수정하려면 이 저장소를 내려받고 `docs` 폴더에서 아래 명령을 실행합니다. Python 3가 필요합니다. 브라우저에서 [로컬 작품실](http://127.0.0.1:8000/)을 열고, 소스를 바꾼 후 새로 고칩니다.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Node.js로 확인하는 수업 예제도 있습니다. 아래 명령은 `docs` 폴더에서 실행합니다.

```sh
node --test projects/gallery/tests/archive.test.mjs projects/gallery/tests/editions.test.mjs
node projects/repair/qa/boundary.mjs
node projects/post/qa/check.mjs
node projects/post/qa/read-journal.mjs "projects/post/qa/항해일지_14분.json"
```

기본판은 `UE-Inspection-2-of-2-UE59.zip`, 공조 표시등 확장판은 `UE-Inspection-3-of-3-UE59.zip`입니다. 압축을 서로 다른 폴더에 풀고 Unreal Engine 5.9에서 `Inspection/Inspection.uproject`를 엽니다. 두 편집 ZIP은 통합 꾸러미의 `source`에도 들어 있습니다. Windows 실행판과 편집 프로젝트는 5.9.0에서 확인했습니다. [UE 5.9 릴리스](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.4)

UE 5.8.4 자료를 안내하는 책을 쓰고 있다면 기존 배포본도 같은 주소에서 계속 받을 수 있습니다. [UE 5.8.4 릴리스](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.0.0)

## 예제에 딸린 기록

UE 5.9의 [점검실 결과](evidence/ue59/inspection)와 [표시등 확장 결과](evidence/ue59/airlamp)에서 에디터와 Windows 실행 화면, 입력별 확인 상태, 레벨 구성과 빌드 정보를 읽을 수 있습니다. 웹 작품의 `tests`·`qa` 폴더에는 원고의 연습에 쓰는 코드와 예시 값이 있습니다. 로컬에서 재현할 때 새 로그는 직접 구동한 언리얼 프로젝트의 `Saved/Logs`나 브라우저의 개발자 도구에서 확인합니다.

## QR 이미지

스캔하면 각각 이 저장소, 온라인 작품실, v1.1.4 다운로드 페이지가 열립니다.

| 실습 소스 | 온라인 작품실 | Windows 다운로드 |
|---|---|---|
| [![실습 소스 QR](docs/qr/samples.png)](https://github.com/ingunbi/vr-content-studio-samples) | [![온라인 작품실 QR](docs/qr/studio.png)](https://ingunbi.github.io/vr-content-studio-samples/) | [![Windows 다운로드 QR](docs/qr/download.png)](https://github.com/ingunbi/vr-content-studio-samples/releases/tag/v1.1.4) |

동봉한 Three.js 0.160.1의 배포 조건은 [MIT 라이선스 전문](docs/vendor/THREE-LICENSE.txt)에서 확인할 수 있습니다. Unreal Engine 및 Epic Games의 VR 템플릿에는 [Unreal Engine 라이선스](https://www.unrealengine.com/eula/unreal)가 적용됩니다.

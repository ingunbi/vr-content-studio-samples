# 실습별 실행과 프레임 확인 · v1.1.4

[Quest 3 실측표와 프레임별 시간](quest3/README.md)에서 기본 설정을 고른 이유를 확인할 수 있습니다.

### Windows 점검실

점검실 창을 닫고 VR작품실.exe에서 **PC VR 연결 확인**을 누릅니다. 기본판이나 공조 표시등을 고르고 ‘다시 확인’을 누르세요. ‘VR 실행 준비 완료’가 뜨면 ‘720프레임 측정’으로 시작할 수 있습니다. ‘헤드셋 연결 대기’에서 멈추면 헤드셋의 PC VR 화면까지 들어갔는지 확인하세요.

기본판은 `native/Windows`, 공조 표시등 확장판은 `native/AirLamp/Windows`를 엽니다. 두 폴더의 실행 방법은 같습니다. PC와 헤드셋을 OpenXR로 연결하고, Quest Link를 쓴다면 헤드셋에서 PC VR 화면이 뜬 뒤 실행하세요.

| 파일 | 용도 |
|---|---|
| `Inspection.exe` | DirectX 11로 시작합니다. 권장 해상도를 유지하고 MSAA 2배와 실내용 그림자 설정을 사용합니다. |
| `VR-DX11.cmd` | 기본 설정과 같은 DirectX 11과 권장 해상도로 실행합니다. |
| `VR-DX12.cmd` | 같은 해상도에서 DirectX 12로 한 번 실행해 비교합니다. |
| `VR-Light.cmd` | DirectX 11에서 양안 렌더링 해상도를 가로와 세로 각각 권장값의 85%로 요청합니다. 그림자와 빛 번짐도 끕니다. 작은 글자의 선명도를 확인하세요. |
| `VR-Measure.cmd` | DirectX 11과 권장 해상도로 시작해 장면이 열린 뒤 720개 엔진 프레임을 CSV로 남깁니다. 기록이 끝나도 실습은 계속됩니다. |
| `Desktop.cmd` | 헤드셋 없이 키보드로 실습합니다. |

한 번에 한 창만 엽니다. 문과 차단기를 확인하고 확장판에서는 공조 표시등까지 확인한 다음 다시 시작을 누릅니다. 같은 위치와 순서로 실행 옵션을 바꿔 비교하세요. 옵션은 이 프로그램의 한 번의 실행에만 적용됩니다.

측정 파일은 각 실행 폴더 아래 `Inspection/Saved/Profiling/CSV`에 생깁니다. 시작과 장면 로딩 구간을 제외하고 `FrameTime`과 `GPUTime`을 밀리초 단위로 읽습니다. 72 Hz에서 한 프레임에 쓸 수 있는 시간은 약 13.89 ms입니다. 이 파일은 엔진이 처리한 시간을 담습니다. 헤드셋 전송 과정의 지연과 표시 누락은 별도로 확인해야 합니다. CSV에는 PC 정보와 경로가 들어갈 수 있으므로 외부에 공유할 때 주의하세요.

### 시선 측정실과 웹 작품 네 편

[웹 VR 시작 안내](https://ingunbi.github.io/vr-content-studio-samples/start.html)에서 기본 또는 경량 버튼을 누르면 주소에 측정 옵션이 붙습니다. 직접 설정하려면 작품 ID 또는 step이 있는 웹 주소에 `&fps=1`을 붙이고 새로 열어 VR에 입장합니다. 오른쪽 위 숫자는 WebXR이 초당 호출한 프레임 수입니다. 기기가 주사율을 제공하면 Hz도 함께 나옵니다. VR을 종료하면 1초 단위로 측정이 끝난 구간의 평균과 시간이 표시됩니다. 메뉴를 열어 작품이 가려진 시간은 뺍니다.

같은 주소 끝에 `&quality=light`를 더하면 브라우저에 가로·세로 각 85% 크기의 VR 렌더링 버퍼를 요청합니다. 기본 설정은 100%입니다. 다른 주소를 열면 진행 중인 실습이 처음부터 시작되므로 결과를 먼저 확인하세요.

| 실습 | 기본 화질에서 측정 | 경량 설정에서 측정 |
|---|---|---|
| 시선 측정실 4단계 | [기본](https://ingunbi.github.io/vr-content-studio-samples/starter/?step=4&fps=1) | [경량](https://ingunbi.github.io/vr-content-studio-samples/starter/?step=4&fps=1&quality=light) |
| 달의 기록관 | [기본](https://ingunbi.github.io/vr-content-studio-samples/?project=gallery&fps=1) | [경량](https://ingunbi.github.io/vr-content-studio-samples/?project=gallery&fps=1&quality=light) |
| 궤도 정비소 | [기본](https://ingunbi.github.io/vr-content-studio-samples/?project=repair&fps=1) | [경량](https://ingunbi.github.io/vr-content-studio-samples/?project=repair&fps=1&quality=light) |
| 비 오는 밤의 소리극장 | [기본](https://ingunbi.github.io/vr-content-studio-samples/?project=sound&fps=1) | [경량](https://ingunbi.github.io/vr-content-studio-samples/?project=sound&fps=1&quality=light) |
| 해협 우편선 | [기본](https://ingunbi.github.io/vr-content-studio-samples/?project=post&fps=1) | [경량](https://ingunbi.github.io/vr-content-studio-samples/?project=post&fps=1&quality=light) |

표의 링크는 공개 작품실을 엽니다. 로컬 실행기의 127.0.0.1 주소는 해당 PC에서만 열립니다.

[Quest 3에서 네 웹 작품을 실행한 결과](quest3-web/README.md)에는 착용자의 관찰과 새 버전에서 다시 확인할 동작을 구분했습니다.

## 이전 버전의 PC 모의 시험과 웹 측정

v1.1.0과 v1.1.1을 비교한 결과입니다. v1.1.2는 두 점검실의 렌더 설정과 UE 실행 파일을 유지했습니다. Windows PC에서 UE 5.9.0과 RTX 3090을 사용했습니다. 헤드셋을 끈 채 4,128 × 2,272에서 양안 렌더링을 모의 실행했습니다. DirectX 12로 같은 장면을 연속 측정한 프레임 시간 중앙값은 기본판 3.88 → 3.01 ms, 확장판 3.97 → 3.11 ms였습니다. 시작 시 두 버전 모두 DirectX 12 그래픽 파이프라인 오류를 기록했습니다. 같은 PC에서 DirectX 11로 실행했을 때는 그 오류가 없었습니다.

Chrome 1,280 × 800에서 시선 측정실 4단계, 기록관, 정비소, 소리극장, 우편선의 프레임당 그리기 명령 수가 각각 53 → 16, 303 → 39, 117 → 48, 150 → 40, 410 → 64로 줄었습니다. PC 브라우저 첫 화면의 초당 프레임 수는 두 버전 모두 약 60이었습니다. 과거 그림에 나온 수치를 재현하려면 같은 버전의 ZIP을 사용하세요.

Quest 3로 v1.1.0에서 점검실 두 판의 완료와 초기화, 시선 측정실 왼쪽 표식 선택, 조각 거울 옆면 채록을 확인했습니다. 당시 확장판에서 프레임 저하가 있었습니다. v1.1.2 확장판의 착용 시험에서는 DX11로 실행해 시작 구간을 뺀 엔진 속도가 평균 72.0 fps였습니다.

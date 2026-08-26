[JS 모듈화 구조]

HTML에서는 main.js 하나만 불러옵니다.

<script type="module" src="js/main.js"></script>

구조
js/
├─ main.js                 ← 유일한 진입점
├─ main/
│  ├─ mainPage.js          ← 메인 초기화
│  ├─ state.js             ← 메인 상태
│  ├─ header.js            ← 헤더
│  ├─ slider.js            ← 상단 배너
│  ├─ products.js          ← 최근 상품
│  ├─ deal.js              ← 타임특가/카운트다운
│  ├─ themes.js            ← 원형 테마
│  └─ footer.js             ← 푸터
├─ sub/
│  ├─ subPage.js           ← 서브 초기화/데이터 로드
│  ├─ renderer.js           ← 상품 상세 화면
│  ├─ gallery.js            ← 이미지 갤러리
│  ├─ pricing.js            ← 인원/가격 계산
│  ├─ tabs.js               ← 상세 탭 스크롤
│  ├─ state.js              ← 서브 상태
│  └─ utils.js              ← 공통 DOM 유틸
└─ data/
   ├─ mainData.js           ← 메인 JSON 로더
   └─ fallbackProducts.js   ← 서브 백업 상품 데이터

중요
1. 기존 app.js / subApp.js를 HTML에서 동시에 불러오지 마세요.
2. 메인 페이지와 서브 페이지 모두 main.js만 불러오면 됩니다.
3. type="module"이 반드시 필요합니다.
4. 기존 json/data.json, subData.json 경로는 그대로 사용합니다.
5. 기능별 수정은 해당 파일에서 하고 main.js는 가급적 수정하지 않습니다.

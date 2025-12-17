# 검 강화하기 게임 (GitHub Pages용)

이 저장소는 **정적 웹사이트(HTML/CSS/JS)** 로 구성된 “검 강화하기” 게임입니다.  
별도 설치 없이 **GitHub Pages** 로 바로 배포할 수 있어요.

## 폴더 구조
- `index.html` : 메인 화면
- `styles.css` : UI 스타일
- `game.js` : 게임 로직(강화/판매/킵/인벤/배틀/저장/이펙트)
- `assets/` : 검 PNG 25개 + 아이콘 PNG 25개

## 로컬 실행(내 PC에서 바로 실행)
1. 이 폴더를 다운로드/압축해제
2. `index.html` 더블 클릭  
   - 크롬/엣지에서 열면 됩니다.

> 참고: GitHub Pages 배포하면 더 안정적으로 동작합니다.

## GitHub Pages로 사이트 만들기 (완전 친절 튜토리얼)

### 1) 새 레포 만들기
1. GitHub 접속 → 우측 상단 **+** → **New repository**
2. Repository name 예: `sword-upgrade-game`
3. Public(추천) 선택
4. **Create repository**

### 2) 파일 업로드
#### 방법 A: 웹에서 업로드(가장 쉬움)
1. 만든 레포 화면에서 **Add file → Upload files**
2. 이 프로젝트 폴더 안의 파일/폴더를 전부 드래그해서 업로드  
   - `index.html`, `styles.css`, `game.js`, `assets/` 폴더, `README.md`
3. 아래쪽 **Commit changes** 버튼 클릭

#### 방법 B: Git으로 업로드(좀 더 개발자식)
```bash
git clone https://github.com/너의아이디/sword-upgrade-game.git
cd sword-upgrade-game
# 이 프로젝트 파일들을 여기로 복사
git add .
git commit -m "Initial upload"
git push
```

### 3) GitHub Pages 켜기
1. 레포 상단 **Settings** 클릭
2. 좌측 메뉴 **Pages** 클릭
3. **Build and deployment**에서
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`  ✅ (index.html이 루트에 있으니까)
4. **Save**

### 4) 배포 주소 확인
- Pages 설정 화면에 사이트 주소가 뜹니다.
- 보통 이런 형태:
  - `https://너의아이디.github.io/sword-upgrade-game/`

### 5) 업데이트(수정한 뒤 다시 올리기)
- 파일 수정 → 다시 업로드/커밋하면 자동으로 사이트도 업데이트됩니다.

## 성공/실패/파괴 화면 이펙트
- **성공**: “작게” (은은한 초록 플래시 + 작은 링 + 약한 흔들림)
- **실패**: 노란 플래시 + 흔들림 + 파편
- **파괴**: 강한 흔들림 + 더블 플래시 + 대량 파편 + “파괴” 텍스트

---
원하면 “성공 이펙트” 강도를 더 줄이거나, 사운드(성공/실패/파괴 효과음)도 추가해줄 수 있어요.

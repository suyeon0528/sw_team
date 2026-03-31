# 🐝 Vocarchive (보카이브)
> 1조: 벌집처럼 촘촘하게 학습하는 AI 지능형 단어장

## 🍯 주요 기능
- **AI 스마트 퀴즈**: 문맥을 파악하는 실시간 AI 문제 생성
- **나무 대시보드**: 학습 성과에 따라 차오르는 3대 벌집(출석, 정답률, 진행률)
- **벌집 단어장**: 50개의 엄선된 꿀단지 단어 리스트
- **출석체크**: 매일 꿀을 수확하는 게이미피케이션 요소

## 🛠 기술 스택
- React (Vite)
- Tailwind CSS
- OpenRouter AI API


## 🤝 Convention (협업 규약)

우리 팀의 원활한 협업과 코드 품질 유지를 위해 아래 컨벤션을 준수합니다.

### 1. 💻 코드 컨벤션 (Code Convention)

| 대상 | 표기법 (Case) | 규칙 및 특징 | 예시 (Example) |
| :--- | :--- | :--- | :--- |
| **Project** | PascalCase | 첫 글자를 대문자로 작성 | `ProjectName` |
| **Package/Folder**| lowercase | 모두 소문자, 숫자 시작 금지 | `controller`, `data` |
| **Class** | PascalCase | 명사형으로 작성 | `UserService`, `VocaData` |
| **Method** | camelCase | 동사형으로 시작 | `getUserInfo`, `saveWord` |
| **Variable** | camelCase | 의미 있는 명사형 | `userName`, `vocaList` |

---

### 2. 🌿 브랜치 전략 (Git Flow)

기능 개발은 `feature` 브랜치에서 진행하며, 완료 후 `develop`으로 Merge합니다. 배포 직전에만 `develop`을 `main`으로 Merge합니다.

* 🚀 **main**: 배포가 이루어지는 메인 브랜치
* 🧪 **develop**: 모든 기능(feature) 브랜치가 병합되는 개발 중심 브랜치
* ✨ **feature**: 새로운 기능 개발을 위한 브랜치
* 📝 **docs**: 문서 관련 작업(README 등)을 위한 브랜치
* ♻️ **refactor**: 코드 리팩토링을 위한 브랜치
* 🐛 **fix**: 버그 수정을 위한 브랜치

> **규칙**: `feature` → merge → `develop` → (배포 직전) merge → `main`

---

### 3. 📝 깃허브 컨벤션 (GitHub Convention)

#### 🌿 브랜치 이름 규칙 (Branch Naming)
`Type/#이슈번호-작업내용` 형식을 사용합니다.

* 예시: `feat/#2-login`, `fix/#3-word-db`

#### 💬 커밋 메시지 & PR 제목 (Commit & PR Title)
`[Tag] 기능명 요약` 형식을 사용합니다.

* 예시: `[Feat] 사용자 로그인 API 구현`

| Tag | Description (작업 내용) |
| :--- | :--- |
| **feat** | 새로운 기능 추가 |
| **fix** | 버그 수정 |
| **docs** | 문서 추가, 수정, 삭제 |
| **test** | 테스트 코드 추가, 수정, 삭제 |
| **style** | 코드 형식 변경 (로직 수정 없음) |
| **refactor** | 코드 리팩토링 |
| **perf** | 성능 개선 |
| **ci** | CI 관련 설정 수정 |
| **chore** | 빌드 업무 수정, 패키지 매니저 설정 등 기타 변경 |
| **remove** | 코드 및 파일 제거 |

---

### 📄 PR 템플릿 (Pull Request Template)

PR 작성 시 아래 내용을 포함하여 작성합니다.

1.  관련 이슈 번호 (ex: #12)
2.  작업 내용 요약
3.  리뷰어가 중점적으로 봐줬으면 하는 부분
4.  테스트 완료 여부 (체크박스)
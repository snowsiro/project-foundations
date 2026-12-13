# project-foundations

**만들고 싶은 걸 설명하면, 첫날부터 일관되고 안전하게 만드는 규칙을 깔아 줘요.**

[English](README.md)

AI 코딩 도구(Claude Code, Codex, Cursor, Gemini CLI 등 `SKILL.md`를 읽는 도구)에 넣는
[에이전트 스킬](https://agentskills.io)이에요. 코드를 짜기 전에, 이런 한 단락을

> "동네 독서 모임을 하고 있어. 사람들이 다음 모임을 보고 폰으로 신청하고, 읽을 책을 추천받고,
> 나는 모임마다 포스터를 만들 수 있는 페이지가 있으면 좋겠어."

이후 모든 AI 작업이 읽는 파일들로 바꿔 줘요.

- `AGENTS.md`: 프로젝트 소개, 승인하는 사람, 기술 스택, 늘 지킬 규칙
- `DESIGN.md`: 대비를 계산해 둔 색, 글자, 아이콘, 움직임, 배치
- 분야별(화면·서버·DB·시험), 묶음별(다국어·결제 등) 규칙 파일. 그 파일을 고칠 때만 읽혀요. Claude Code면 `.claude/rules/`, 아니면 `docs/rules/` 한 곳에만
- Claude Code용 `.claude/settings.json`과 훅: 비밀 파일 못 읽게, 고칠 때마다 문법 검사, force push·main 직접 push 막기
- `docs/prd/0001-….md`: 첫 기능 계획서. 모르는 건 지어내지 않고 질문으로 남겨요
- PR 틀, 결정 기록(`open-items.md`), 비밀값을 AI가 못 읽게 하는 설정

앱을 대신 만들지는 않아요. 앱이 올라설 바닥을 깔아서, 열 번째 화면이 첫 화면과 같아 보이고, 비밀키가
git에 들어가지 않고, DB를 바꾸다 서비스가 멈추지 않게 해요.

## 규칙은 어디서 왔나요

여러 서비스를 AI로 만들고(바이브코딩) 실제로 운영하면서 얻은 지식이에요. 예약·운영 앱, 주문 앱,
홈페이지, 채팅 서비스 등이요. 모든 규칙은 없어서 문제가 생겼던 데서 나왔고, 규칙마다 이유가 붙어
있어서 내 프로젝트에 안 맞으면 스스로 판단할 수 있어요.

## 어떻게 돌아가나요

1. **설명을 읽고** 누가 쓰는지, 어떤 데이터를 다루는지, 돈이나 AI 그림이 들어가는지 알아내요.
2. **스스로 알 수 없는 것만 최대 7개** 물어요. 질문마다 추천 답이 있어요.
3. **기술 스택 비교표**를 보여 주고 고르게 해요(몰래 정해 두는 기본값 없음).
4. **모든 프로젝트에 들어가는 공통 규칙**에, 필요한 **묶음**만 더해요.

   | 묶음 | 언제 |
   |---|---|
   | 운영 앱 | 직원이 하루 종일 쓰는 도구, 주로 태블릿 |
   | 손님용 앱 | 일반인이 가입·예약하는 서비스 |
   | 추천 | 제품·콘텐츠 추천, 제휴 링크 |
   | 민감 정보 | 키·몸무게, 건강, 위치, 사람 사진 |
   | AI 미디어 | AI로 만드는 그림·영상·목소리 |
   | 결제 | 돈이 오갈 때 |
   | 여러 언어 | 두 언어 이상 |

5. **사용자 언어로 파일을 쓰고** 확인한 뒤(대비 계산, 비밀값 없음, 규칙마다 이유), 만들기 전에 첫 계획서 승인을 받아요.

이미 있는 프로젝트에서는 빠진 것만 제안하고, 있는 규칙을 덮어쓰지 않아요.

## 설치

[skills CLI](https://github.com/vercel-labs/skills)로, 쓰는 AI 도구에 맞게:

```sh
npx skills add snowsiro/project-foundations
```

직접 복사해도 돼요. Claude Code라면:

```sh
git clone https://github.com/snowsiro/project-foundations
cp -r project-foundations/skills/project-foundations ~/.claude/skills/        # 모든 프로젝트
# 또는: cp -r project-foundations/skills/project-foundations .claude/skills/   # 이 프로젝트만
```

다른 도구는 그 도구가 스킬을 읽는 폴더에 `skills/project-foundations/`를 넣으세요.

## 쓰는 법

빈 폴더(또는 이미 있는 프로젝트)에서 AI에게 만들고 싶은 걸 말하면 돼요.

> 작은 요가 스튜디오 예약 앱을 만들고 싶어. 회원은 폰으로 수업을 예약하고, 선생님은 태블릿으로 출석을 체크해.

이렇게 설명하면 스킬이 알아서 켜져요. "project-foundations 써 줘"라고 불러도 돼요.

성격이 아주 다른 두 아이디어로 만든 결과는 [`examples/`](examples/)에 있어요.

## 라이선스

[MIT](LICENSE)

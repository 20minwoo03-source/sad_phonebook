# TASK: 웹 기반 전화번호 관리 시스템 구현

## 진행 상태 표기
- [ ] 미완료
- [x] 완료

---

## Phase 1 — 프로젝트 초기 설정

- [x] **T-01** Next.js 프로젝트 생성 (`create-next-app`, TypeScript + Tailwind CSS)
- [x] **T-02** Supabase 프로젝트 생성 및 API 키 확인
- [x] **T-03** 환경 변수 설정 (`.env.local`에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- [x] **T-04** Supabase JS 클라이언트 패키지 설치 (`@supabase/supabase-js`)
- [x] **T-05** Supabase 클라이언트 초기화 파일 작성 (`lib/supabase.ts`)

---

## Phase 2 — 데이터베이스 설정

- [x] **T-06** Supabase에서 `contacts` 테이블 생성
  ```sql
  create table contacts (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    created_at timestamptz default now()
  );
  ```
- [x] **T-07** Supabase Row Level Security(RLS) 설정 — 전체 읽기/쓰기 허용 (로그인 불필요)

---

## Phase 3 — 백엔드 (API Routes)

- [x] **T-08** 연락처 전체 조회 API (`GET /api/contacts`)
- [x] **T-09** 연락처 추가 API (`POST /api/contacts`)
- [x] **T-10** 연락처 수정 API (`PATCH /api/contacts/[id]`)
- [x] **T-11** 연락처 삭제 API (`DELETE /api/contacts/[id]`)

---

## Phase 4 — 프론트엔드 UI 구현

- [x] **T-12** 연락처 목록 테이블 컴포넌트 (`components/ContactTable.tsx`)
  - 이름, 전화번호, 등록일, 수정/삭제 버튼 표시
- [x] **T-13** 연락처 추가/수정 모달 컴포넌트 (`components/ContactModal.tsx`)
  - 이름, 전화번호 입력 폼
  - 추가 / 수정 모드 분기 처리
- [x] **T-14** 삭제 확인 프롬프트 (`window.confirm` 또는 인라인 확인 UI)
- [x] **T-15** 메인 페이지 구성 (`app/page.tsx`)
  - 목록 조회, 추가 버튼, 모달 연동

---

## Phase 5 — 연동 및 검증

- [x] **T-16** API와 UI 연동 — CRUD 동작 전체 확인
- [x] **T-17** 필수 입력값 누락 시 유효성 검사 메시지 표시
- [x] **T-18** 로컬 환경에서 동작 최종 확인 (`npm run dev`)

---

## Phase 6 — 배포

- [ ] **T-19** GitHub 저장소 생성 및 코드 푸시
- [ ] **T-20** Vercel에 프로젝트 연결 및 환경 변수 등록
- [ ] **T-21** Vercel 배포 후 실제 URL에서 동작 확인

---

## 의존 관계

```
T-01 → T-03 → T-05
T-02 → T-03 → T-06 → T-07
T-05, T-07 → T-08~T-11 → T-16
T-12~T-14 → T-15 → T-16
T-16 → T-17 → T-18 → T-19 → T-20 → T-21
```

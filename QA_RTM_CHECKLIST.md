# SkillUp QA + RTM Checklist

This file maps roadmap requirements to current implementation status.

## Sanity/Auth

- `TC_SANITY_AUTH_001` Login works via `/api/auth/login` and NextAuth credentials flow. **Status:** Implemented
- `TC_SANITY_AUTH_002` Google OAuth works via `/api/auth/oauth/google` and NextAuth Google provider. **Status:** Implemented
- `TC_SEC_SESSION_001` Logout revokes refresh token in `/api/auth/logout`. **Status:** Implemented (verify UI sign-out coverage)
- `TC_SEC_SQL_001` SQL injection defenses rely on Prisma parameterization and input validation. **Status:** Implemented

## Roadmap + Locked Access

- `TC_SEC_LOCKED_001` Locked prerequisites enforced server-side before course fetch/enroll. **Status:** Implemented
- `TC_PERF_ROADMAP_001` Lazy-loading and stress profile for roadmap. **Status:** Pending

## Course + Session + Quiz Gating

- Session content route with enrollment checks exists. **Status:** Implemented
- Session progression requires prior sessions complete. **Status:** Implemented
- Quiz pass gate (80%) required before marking session complete. **Status:** Implemented
- Retake behavior for failed quizzes. **Status:** Implemented

## Final Exam Integrity

- Server-validated exam timing and timeout rules. **Status:** Implemented
- Client timer with auto-submit on zero. **Status:** Implemented
- Tab-switch flag logging endpoint. **Status:** Implemented

## Certificates

- Async certificate generation queue from exam pass path. **Status:** Implemented
- Certificate ID persistence + retrieval endpoint. **Status:** Implemented
- Queue durability/retry/dead-letter behavior. **Status:** Pending

## Dashboard + Admin

- Student dashboard surface for courses, badges, recommendations. **Status:** Implemented
- Admin route protection and CRUD/reporting API surface. **Status:** Implemented (needs full test pass)

## Security Hardening

- Helmet + rate limiting + HTTPS redirect middleware present. **Status:** Partially Implemented
- CSP strict policy tuning and OWASP ZAP baseline scan. **Status:** Pending

## Performance + Stress

- k6 scenario for 500 concurrent roadmap/quiz users. **Status:** Pending
- Playwright TTI under 4G profile. **Status:** Pending

## Assessment Test Coverage

- Backend bypass tests for progression/quiz-gating in `backend/src/routes/courses.test.ts`. **Status:** Implemented
- Frontend E2E happy-path assessment flow. **Status:** Pending

# Remaining work until the final release (13 December 2026)

Version 1.4, 29 November 2026 (after the final release v3.0.0-final, f7acc5c; version 1.3 of 25 Nov and 1.2 of 23 Nov are in Git). Only the final report and the video are still open. Final examination period: 1 to 11 December, so the main work is planned before 1 December and the last days are only for bounded completion, re-tests and the video. Owners: one name per line. Reviewer of every PR: the other team member.

Status words: Planned, In progress, Implemented, Tested, Accepted (see docs/features.md).

| Feature or defect | Current status (29 Nov, after v3.0.0-final) | Remaining action | Depends on | Owner | Target |
|---|---|---|---|---|---|
| F-04, F-05, F-06, F-07, F-08 | Accepted in v2.0.0-sprint2 (b731f38), re-tested on v3.0.0-final (CI 46227888762, deploy run 46278982226) | None | none | Heloise (code), Yohann (review) | 13 Dec |
| R-02 | Accepted in v2.0.0-sprint2; v2.3.0-d2 deployed by run 45344515492 (smoke test passed, /api/version = a68f7ce); MC-02 and MC-03 last passed on v2.2.0-sprint3 (23 Nov). Final release: deploy run 46278982226, smoke test passed, /api/version = f7acc5c, MC-02 and MC-03 passed on 29 Nov (evidence/final-release 01 to 04) | None | final release | Heloise | done 29 Nov |
| F-10 Attendance | Accepted in v2.1.0-d2 (AC-55 to AC-59, TEST-77 to TEST-83), re-tested on v3.0.0-final | None | none | Heloise (code), Yohann (review) | done 23 Nov |
| F-11 Summary | Accepted in v2.2.0-sprint3 (AC-60 to AC-63, TEST-84 to TEST-88), re-tested on v3.0.0-final | None | F-10 | Heloise (code), Yohann (review) | done 23 Nov |
| F-09 Weekly slots | Accepted in v2.2.0-sprint3 (AC-51 to AC-54, TEST-72 to TEST-76), re-tested on v3.0.0-final | None | F-02 | Heloise (code), Yohann (review) | done 23 Nov |
| R-03 Quality | Accepted in v2.2.0-sprint3 (AC-64, AC-65); on v3.0.0-final TEST-89 median 9.4 ms in the deploy run 46278982226 (9.9 ms in CI 46227888762), TEST-90 passed | None | all screens | Heloise (code), Yohann (review) | done 29 Nov |
| FD-03 Lab 6 UAT findings | Lab 6 finding F-B1 was in TokTickIT, fixed and re-tested ACCEPTED (22 Nov). Its lesson (check the help texts) gave CH-11, accepted in v3.0.0-final (PR #45, TEST-98). The SlotBook UAT of 29 Nov has no finding | None | Lab 6 report | Yohann | done 29 Nov |
| FD-04 Lab 7 CH-09 (booking closes 3 h before) | Accepted in v2.3.0-d2 (PR #31, a68f7ce, deploy run 45344515492; TEST-92 to TEST-97 passed); Issue #30 closed on 25 Nov; TEST-92 to TEST-97 passed again in CI 46227888762 (TEST-96 inside its time window) | None | none | Heloise (code), Yohann (review) | done 24 Nov |
| FD-05 Shared local test database | Accepted (environment); "fresh database" note added to the README test section on 25 Nov | None: the final evidence runs are the CI runs, each on a new empty database | none | Yohann | done 29 Nov |
| Independent UAT | Done on 29 Nov on the deployed a68f7ce (v2.3.0-d2), Issue #46: 5 of 5 cases passed (UAT-01, 02, 03, 06, 10), decision ACCEPTED, no finding. The UAT ran before the final release and was not repeated on f7acc5c: the only change after a68f7ce is CH-11 (one help sentence on two pages), checked by the automated test TEST-98 (evidence/final-release/05) | None | F-09, F-11, FD-03 | Yohann | done 29 Nov |
| Final regression and release | Done on 29 Nov: release PR #47 (sprint-3-staging into main), CI 46227888762 (89 server tests, 16 E2E), merge commit f7acc5c, deploy run 46278982226, tag v3.0.0-final | None | everything above | both | done 29 Nov |
| Final video | Planned | Record the main journeys on the deployed final version | final release | both | 13 Dec |

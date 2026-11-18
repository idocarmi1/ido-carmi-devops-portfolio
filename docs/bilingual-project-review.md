# Public project inventory and bilingual review

Verified on 2026-11-18 using the unauthenticated public GitHub owner-repositories
endpoint (100 results per page): 9 repositories on page 1; page 2 empty.
Private repositories were not requested or used.

## Inclusion decisions

| Repository                     | Evidence reviewed                                                                  | Presentation                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| devsecops-ci-cd-pipeline       | README, root tree with Jenkinsfile, Docker Compose, frontend/backend and Terraform | Featured first; portfolio project, simulated deployment and mock incident assistant  |
| apartment-budget-demo          | Public repository metadata: size 0, no source tree or README                       | Included second as an explicitly empty public repository; no invented stack or demo  |
| ai-business-automation-advisor | README, package.json, source tree                                                  | AutoBiz classroom demo; rule-based advisory flow                                     |
| studentcoach-app               | README, package.json, source tree                                                  | StudentCoach frontend prototype; mock coaching/calendar flows                        |
| tokenlab-ai-course             | README, package.json, src/App.jsx                                                  | Educational project; source confirms both simulation and real gpt-tokenizer BPE mode |
| ido-carmi-devops-portfolio     | Existing local implementation and public repository                                | Portfolio project                                                                    |
| python-file-organizer          | README and file-organizer.py                                                       | Python utility using os and shutil                                                   |
| python-api-user-finder         | user_locator.py                                                                    | Python Requests utility using JSONPlaceholder and Random User                        |
| python-word-guess-game         | GussMain (Python source despite lacking extension)                                 | CLI phrase game using random and time                                                |

All 9 public repositories are included. No repository was omitted.
All returned fork flags were false. No source/demo duplicate repository pair was
found. AutoBiz's source and demo are links on one card, rather than two projects.
The empty apartment repository is not presented as a completed implementation.
No "in development" claim was inferred solely from recent activity.

## Verified public demos

Each returned HTTP 200 without authentication and an appropriate application title:

- https://ai-business-automation-advisor.vercel.app/
- https://studentcoach-app.vercel.app/
- https://tokenlab-ai-course.vercel.app/
- https://ido-carmi-devops-portfolio.vercel.app/

No demo URL was guessed.

## Local content architecture

- src/data/projectCatalog.js is the single project inventory: 9 unique entries,
  bilingual descriptions, verified technology names, repository URLs, and optional demos.
- No browser GitHub API calls or credentials are required to render Projects.
- src/i18n/he.json contains UI translations, including accessible names, roadmap,
  draft notes, navigation, and skills.
- LanguageContext defaults to English, persists the choice in localStorage, and
  sets HTML lang/dir and the meta description. Storage failures fall back safely.
- Changing language does not change route or browser history.
- English technology names and repository identifiers remain unchanged.

## Resume assets

The original public/resume/Ido-Carmi-Resume.pdf remains unchanged.
The user supplied a Hebrew PDF during this task. It was copied without editing to
public/resume/Ido-Carmi-Resume-Hebrew.pdf and verified by matching SHA-256 hashes.
The home CTA selects the appropriate file by language. Contact offers both downloads.

## Verification

- npm run build.
- Desktop and mobile Projects in both languages; nine cards and no horizontal overflow.
- Language switch on an internal page preserves the URL.
- Refresh preserves Hebrew and sets lang=he, dir=rtl.
- English first-visit default and lang=en, dir=ltr verified.
- Keyboard language selection and mobile menu navigation.
- Both resume download links, including the supplied Hebrew file.
- All six routes checked in Hebrew; technology names intentionally remain English.
- Browser errors and warnings checked after interaction.
- Source review confirms project rendering has no runtime dependency on GitHub.

These checks describe the local release candidate; production is verified separately after deployment.

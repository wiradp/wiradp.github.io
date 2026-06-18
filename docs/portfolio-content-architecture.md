# Portfolio Content Architecture

**Project:** Wira Dhana Putra Personal Portfolio  
**Branch:** `refactor/content-architecture`  
**Scope:** Content architecture and project priority only  
**Status:** Proposed final architecture for Phase 1

---

## 1. Purpose

This document defines the target content order, project hierarchy, and role of each section before any HTML restructuring or copywriting revision begins.

This phase does not include:

- Final hero copy
- Final About copy
- Visual redesign
- Accessibility refactoring
- SEO implementation
- Tailwind refactoring
- JavaScript changes

---

## 2. Target Portfolio Positioning

The portfolio should present Wira as a Data and AI practitioner who can build end-to-end solutions across:

- Data analytics
- Data engineering
- Machine learning
- AI applications
- Data quality and governance
- Deployment and technical documentation

The portfolio should not present all projects with equal weight.

---

## 3. Final Section Order

| Order | Section | Purpose |
|---:|---|---|
| 1 | Header / Navigation | Give direct access to the most important recruiter information |
| 2 | Hero | State role, value proposition, and primary calls to action |
| 3 | Featured Projects | Present the strongest evidence of end-to-end Data and AI capability |
| 4 | Technical Capabilities | Summarize capability groups supported by project evidence |
| 5 | Experience | Explain professional background and transferable experience |
| 6 | Selected Writing | Demonstrate technical communication through selected case studies |
| 7 | About & Education | Provide career-transition context, education, and learning background |
| 8 | Contact | Provide a clear recruitment and collaboration call to action |
| 9 | Footer | Provide secondary navigation and professional links |

---

## 4. Target Navigation

Recommended navigation labels:

- Work
- Skills
- Experience
- Writing
- About
- Contact
- Resume

### Navigation mapping

| Navigation label | Target section |
|---|---|
| Work | Featured Projects |
| Skills | Technical Capabilities |
| Experience | Experience |
| Writing | Selected Writing |
| About | About & Education |
| Contact | Contact |
| Resume | External resume file or URL |

The navigation labels may be refined later, but their function and destination are fixed in this phase.

---

## 5. Featured Project Priority

### Current portfolio order while Credit Risk is unfinished

| Priority | Project | Portfolio role | Evidence status |
|---:|---|---|---|
| 1 | DataSentry AI | Flagship AI Engineering and Data Quality project | VERIFIED |
| 2 | Web Scrape Laptop Analytics | Primary Analytics and Data Engineering project | VERIFIED WITH GAPS |
| 3 | CekFakta AI | Supporting AI Application project | VERIFIED WITH GAPS |
| 4 | Sales Conversion | Supporting Business Analytics and Statistics project | VERIFIED WITH GAPS |

### Future order after Credit Risk is complete and verified

| Priority | Project | Portfolio role |
|---:|---|---|
| 1 | DataSentry AI | Flagship AI Engineering and Data Quality project |
| 2 | Credit Risk Scoring & Fairness Audit | Flagship Machine Learning and Responsible AI project |
| 3 | Web Scrape Laptop Analytics | Primary Analytics and Data Engineering project |
| 4 | CekFakta AI | Supporting AI Application project |

Sales Conversion should then move to Other Projects or Selected Writing.

---

## 6. Project Placement Decisions

### Featured now

- DataSentry AI
- Web Scrape Laptop Analytics
- CekFakta AI
- Sales Conversion

### Deferred

- Credit Risk Scoring & Fairness Audit

Reason:

The project is still in progress and should not be scored or presented as complete until its public evidence, demo, documentation, and limitations are verified.

### Supporting project

- Supply Chain Analytics

Recommended placement:

- Selected Writing
- Tableau / BI example
- Other Projects
- Earlier Work

### Earlier Work

- Heart Disease Prediction
- Healthcare Charges Analysis
- Olist E-Commerce
- Amazon Sales Analytics

### Remove from main landing-page project list

- Simple Cashier Program

No repository or historical work should be deleted during this phase.

---

## 7. Featured Projects Section Contract

### Purpose

Show the strongest and most differentiated evidence of Wira's ability to build end-to-end Data and AI solutions.

### Required project count

- Current target: 4 projects
- Maximum on the main landing page: 6 projects
- Preferred stable range: 4–5 projects

### Required information per project

Each featured project must eventually provide:

- Project title
- One-line positioning
- Problem
- What was built
- Key technical decisions
- Results or validation evidence
- Technology stack
- Repository link
- Demo link, if available
- Case study link, if available
- Limitations or disclaimer, if relevant

### Must not

- Give all projects equal visual weight
- Use unsupported impact claims
- Use technical labels that are not implemented
- Hide missing or expired demos
- Present unfinished projects as complete

---

## 8. Technical Capabilities Section Contract

### Purpose

Help recruiters scan the main capability areas quickly.

### Recommended capability groups

- Data Analytics
- Data Engineering
- Machine Learning
- AI Engineering
- Data Quality and Governance
- Visualization and Business Intelligence
- Deployment and Software Engineering

### Evidence rule

Every listed capability must be supported by at least one of:

- A featured project
- A public repository
- A documented case study
- Professional experience

### Must not

- Display unsupported tools
- List every tool ever used
- Use icons without readable labels
- Claim AI capability when the implementation is only planned

---

## 9. Experience Section Contract

### Purpose

Explain Wira's professional background and transferable value as a career switcher.

### Content focus

- Analytical decision-making
- Process improvement
- Operational ownership
- Data handling
- Reporting
- Stakeholder communication
- Inventory or business-domain experience

### Must not

- Hide previous experience because it is outside Data or AI
- Include unrelated responsibilities without transferable value
- Overstate the level of direct Data or AI work

---

## 10. Selected Writing Section Contract

### Purpose

Show technical communication and link the portfolio to Medium.

### Maximum articles

Three selected articles.

### Current recommended articles

1. DataSentry AI article — once published
2. Web Scrape Laptop Analytics
3. CekFakta AI or Sales Conversion

Supply Chain Analytics may be used as an alternative article when emphasizing Tableau or BI skills.

---

## 11. About & Education Section Contract

### Purpose

Provide professional context after the recruiter has already seen the strongest work.

### Content focus

- Career transition
- Motivation grounded in problem-solving
- Working style
- Formal education
- Relevant bootcamp or training
- Current learning direction

### Must not

- Lead with beginner language
- Use phrases that reduce perceived readiness
- Repeat the hero value proposition
- Become longer than the project evidence section

---

## 12. Contact Section Contract

### Purpose

Reduce recruiter friction and provide clear next actions.

### Required links

- Email
- LinkedIn
- GitHub
- Medium
- Resume

### Recommended message

State availability for Data and AI opportunities without making unsupported seniority claims.

---

## 13. Content Exclusions from Phase 1

The following items are intentionally postponed:

- Final copywriting
- Final project-card text
- Visual design
- Typography
- Colors
- Responsive fine-tuning
- Accessibility implementation
- SEO metadata
- Performance optimization
- Code refactoring

---

## 14. Phase 1 Completion Criteria

Phase 1 can be marked complete when:

- [x] Repository baseline is safe
- [x] Current content inventory is documented
- [x] DataSentry AI evidence is verified
- [x] Credit Risk is marked deferred
- [x] CekFakta AI evidence is verified
- [x] Three analytics candidates are compared
- [x] Current featured-project order is defined
- [x] Future featured-project order is defined
- [x] Target section order is defined
- [x] Navigation destinations are defined
- [x] Project placement decisions are defined
- [x] Section contracts are defined
- [ ] Minimal HTML structure is implemented
- [ ] Content-architecture changes are validated locally
- [ ] Content-architecture commit is created

---

## 15. Approved Implementation Sequence

When implementation begins, use this order:

1. Preserve the current working version in Git.
2. Add section placeholders and IDs.
3. Move Featured Projects directly below Hero.
4. Separate Technical Capabilities from About.
5. Add Experience placeholder.
6. Add Selected Writing placeholder.
7. Move About lower on the page.
8. Add dedicated Contact placeholder.
9. Reorder project cards according to the approved priority.
10. Remove lower-priority projects from the main project list without deleting their repositories.
11. Verify all navigation anchors.
12. Test the structure locally.
13. Commit only the content-architecture change.

No final copywriting or visual redesign should be mixed into that commit.

# Project Evidence Matrix

**Project:** Wira Dhana Putra Personal Portfolio  
**Branch:** `refactor/content-architecture`  
**Scope:** Featured-project evidence verification  
**Status:** Draft — evidence not yet fully verified

---

## 1. Purpose

This document verifies whether each candidate project has sufficient public, technical, and recruiter-friendly evidence to be displayed as a featured portfolio project.

A project should not be prioritized only because it is new or technically complex. It must also be understandable, accessible, and supported by verifiable evidence.

---

## 2. Evidence Status

| Status | Meaning |
|---|---|
| VERIFIED | Evidence exists and has been checked |
| PARTIAL | Evidence exists but is incomplete or difficult to access |
| MISSING | Evidence is not available |
| NOT APPLICABLE | Evidence is not required for this project |
| NEEDS REVIEW | Evidence has not been checked |

---

## 3. Evidence Requirements

| Evidence | Description |
|---|---|
| Public repository | Source code or technical documentation is publicly accessible |
| Live demo | Application or dashboard can be accessed |
| Case study | README, Medium article, or project page explains the work |
| Problem definition | The problem and intended users are clearly stated |
| Technical implementation | Architecture, methodology, pipeline, or model is explained |
| Results | Metrics, validation results, findings, or outputs are available |
| Engineering quality | Testing, modularity, configuration, or deployment is demonstrated |
| Visual evidence | Screenshots, dashboard previews, or diagrams are available |
| Limitations | Risks, constraints, and known limitations are disclosed |
| Recruiter accessibility | Project can be understood without reading the full repository |

---

## 4. Candidate Project Summary

| Project | Repository | Demo | Case study | Results | Visuals | Limitations | Overall status |
|---|---|---|---|---|---|---|---|
| DataSentry AI | VERIFIED | VERIFIED | MISSING | VERIFIED | VERIFIED | VERIFIED | VERIFIED |
| Credit Risk Scoring & Fairness Audit | DEFERRED | DEFERRED | DEFERRED | DEFERRED | DEFERRED | DEFERRED | DEFERRED — PROJECT IN PROGRESS |
| CekFakta AI | VERIFIED | PARTIAL | VERIFIED | PARTIAL | VERIFIED | PARTIAL | VERIFIED WITH GAPS |
| Sales Conversion | VERIFIED | NOT APPLICABLE | VERIFIED | PARTIAL | VERIFIED | MISSING | PARTIAL |
| Supply Chain Analytics | MISSING | PARTIAL | VERIFIED | PARTIAL | VERIFIED | MISSING | PARTIAL |
| Web Scrape Laptop Analytics | VERIFIED | PARTIAL | VERIFIED | VERIFIED | VERIFIED | MISSING | VERIFIED WITH GAPS |

---

## 5. DataSentry AI

### Public links

- Repository: https://github.com/wiradp/datasentry-ai
- Live demo: https://datasentry-ai.streamlit.app
- Case study: Not published on Medium at the time of verification
- Additional documentation: Repository README and `assets/screenshots/`

### Evidence checklist

| Evidence | Status | Notes |
|---|---|---|
| Repository publicly accessible | VERIFIED | Public GitHub repository with application, source modules, tests, sample data, configuration, and documentation |
| Business problem clearly explained | VERIFIED | README explains the risks of poor data quality and the intended users |
| Architecture documented | VERIFIED | README documents the end-to-end flow from CSV validation to the Streamlit dashboard |
| Deterministic audit engine demonstrated | VERIFIED | Python modules calculate quality metrics, scoring, readiness, and structured audit results |
| Gemini tool-calling design documented | VERIFIED | Read-only audit tools and the separation between factual computation and AI explanation are documented |
| Automated test results available | VERIFIED | README reports 212 passing tests and additional validation checks |
| Live deployment accessible | VERIFIED | Manually verified in an incognito browser: the app opens without login, sample CSV loads, Summary and Issues render, AI Copilot works, and no API or configuration error appears |
| Screenshots available | VERIFIED | Repository contains dashboard, summary, issues, recommendations, and AI Copilot screenshots |
| Limitations disclosed | VERIFIED | README lists workflow, connectivity, authentication, persistence, scoring, and API limitations |
| Recruiter-friendly explanation available | VERIFIED | README provides problem, solution, architecture, features, results, testing, screenshots, limitations, and disclaimer |

**Potential portfolio role:** Flagship project 1  
**Current decision:** VERIFIED — suitable as the first featured project

---

## 6. Credit Risk Scoring & Fairness Audit

### Public links

- Repository:
- Live demo:
- Case study:
- Additional documentation:

### Evidence checklist

| Evidence | Status | Notes |
|---|---|---|
| Repository publicly accessible | NEEDS REVIEW | |
| Business and risk problem documented | NEEDS REVIEW | |
| Feature governance documented | NEEDS REVIEW | |
| Leakage controls documented | NEEDS REVIEW | |
| Model results available | NEEDS REVIEW | |
| Calibration and threshold policy explained | NEEDS REVIEW | |
| Fairness results available | NEEDS REVIEW | |
| Explainability results available | NEEDS REVIEW | |
| Demo accessible | NEEDS REVIEW | |
| Limitations disclosed | NEEDS REVIEW | |
| Recruiter-friendly explanation available | NEEDS REVIEW | |

**Potential portfolio role:** Flagship candidate 2  
**Current decision:** DEFERRED — project is still in progress and is excluded from the current public-evidence scoring

---

## 7. CekFakta AI

### Public links

- Primary repository: https://github.com/wiradp/chatbot-ai-azure
- Current backend repository: https://github.com/wiradp/chatbot-ai-backend
- Live demo: https://wiradp.github.io/chatbot-ai/
- Case study: https://medium.com/@wiradp/chatbot-ai-azure-detecting-scams-hoaxes-gambling-promotions-8b2901293ccb
- Previous Azure deployment: https://cekfakta-ai-app.azurewebsites.net

### Evidence checklist

| Evidence | Status | Notes |
|---|---|---|
| Repository publicly accessible | VERIFIED | The original Flask/Azure repository and the current JavaScript backend repository are both public |
| Live demo accessible | PARTIAL | The public interface loads, but successful Gemini API analysis still requires manual browser verification |
| Problem and target users documented | VERIFIED | The README and Medium case study explain the hoax, scam, and gambling-promotion detection use case |
| AI architecture explained | PARTIAL | The Azure/Flask architecture is documented, but the current Gemini/Netlify architecture is split across repositories and lacks one consolidated explanation |
| Multilingual functionality documented | VERIFIED | Indonesian, English, Arabic, RTL support, language detection, sentiment, and fallback behavior are described |
| Deployment approach documented | PARTIAL | The expired Azure deployment is documented; the active GitHub Pages and Netlify backend setup is visible but not documented as clearly |
| Screenshots available | VERIFIED | The Medium case study includes workflow and demo visuals |
| AI-output limitations disclosed | PARTIAL | The expired Azure service is disclosed, but classification reliability, hallucination risk, non-professional-use boundaries, and validation limitations need clearer disclosure |
| Recruiter-friendly explanation available | PARTIAL | The case study is understandable, but Azure and Gemini naming/version differences can confuse reviewers |

**Potential portfolio role:** Strong supporting AI project  
**Current decision:** VERIFIED WITH GAPS — retain as a featured supporting project after naming, architecture, and limitation disclosures are aligned

---

## 8. Sales Conversion

### Public links

- Repository: https://github.com/wiradp/sales-conversion
- Dashboard or demo: Not applicable; this is a notebook-based analysis
- Case study: https://medium.com/@wiradp/data-driven-campaign-strategy-optimizing-funnel-conversion-and-targeting-for-maximum-roi-816fc1495810
- Additional documentation: Repository README and Jupyter notebook

### Evidence checklist

| Evidence | Status | Notes |
|---|---|---|
| Repository publicly accessible | VERIFIED | Public repository contains the source dataset, notebook, README, and MIT license |
| Business problem clearly defined | VERIFIED | Covers campaign efficiency, demographics, funnel performance, targeting, and cost efficiency |
| Dataset and methodology documented | VERIFIED | The article documents 1,143 observations, exploratory analysis, regression, hypothesis tests, segmentation, and funnel analysis |
| Statistical or ML analysis demonstrated | VERIFIED WITH CAVEATS | Regression, ANOVA, z-test, t-test, logistic regression, and error metrics are presented, but methodological framing requires review |
| Funnel metrics available | VERIFIED | CTR, click-to-conversion, and conversion-to-approved rates are reported |
| Recommendations supported by evidence | PARTIAL | Recommendations follow descriptive and statistical results, but some causal explanations are speculative |
| Visual outputs available | VERIFIED | The article and notebook contain distributions, correlations, funnel, segmentation, hypothesis-test, and cost-efficiency visuals |
| Limitations disclosed | MISSING | The project does not clearly discuss observational-data limits, model validation, or metric-definition constraints |
| Recruiter-friendly explanation available | VERIFIED WITH GAPS | The article is detailed and understandable, but it is long and some terminology overstates what the data supports |

### Methodological cautions

- The dataset contains spend and conversion outcomes but no documented revenue or profit field; therefore, “ROI” should be renamed to a conversion-efficiency or return-per-spend proxy unless revenue assumptions are explicitly defined.
- Comparing existing interest groups with a t-test is not a true randomized A/B test.
- Funnel-drop explanations such as poor landing-page experience are hypotheses, not findings directly observed in the dataset.
- Predictive-model evaluation should clearly document train/test separation, target construction, baseline comparison, and validation metrics.

**Potential portfolio role:** Secondary business analytics / statistics project  
**Current decision:** VERIFIED WITH GAPS — strong backup candidate, but not the primary analytics project

---

## 9. Supply Chain Analytics

### Public links

- Repository: Not found in the public GitHub repository list
- Dashboard or demo: https://public.tableau.com/app/profile/wira.dhana.putra/viz/DataCoSupplyChain_17096195602610/Dashboard1
- Case study: https://medium.com/@wiradp/from-order-to-delivery-exploring-key-metrics-in-supply-chain-optimization-8387d3aed7db
- Additional documentation: Medium article and Tableau Public dashboard

### Evidence checklist

| Evidence | Status | Notes |
|---|---|---|
| Repository publicly accessible | MISSING | No public source repository was found for the cleaning or metric-generation code |
| Business problem clearly defined | VERIFIED | Focuses on delivery delays, profitability variation, and uneven sales distribution |
| Dataset and methodology documented | PARTIAL | Dataset source, persona, cleaning outline, and KPI formulas are described, but the full reproducible workflow is unavailable |
| Supply-chain metrics available | VERIFIED | Lead time, shipping status, delivery delay, profit, sales, return rate, and segment/market views are presented |
| Dashboard or visual analysis accessible | PARTIAL | A Tableau Public link exists; interactive behavior still requires manual browser verification |
| Recommendations supported by evidence | PARTIAL | Recommendations are aligned with observed KPI patterns, but several operational proposals are generic and not impact-tested |
| Limitations disclosed | MISSING | Dataset limitations, metric validity, assumptions, and causal constraints are not explicitly discussed |
| Recruiter-friendly explanation available | PARTIAL | The business context is clear, but reproducibility and technical depth are weaker than the other candidates |

### Methodological cautions

- “Shipping on time” should not be defined solely from a completed order status; it should compare actual and scheduled shipment or delivery dates.
- The stated goal of reducing delays by 20% in six months is a scenario target, not a measured project result.
- Recommendations such as changing carriers or logistics networks are plausible proposals, not validated outcomes.
- A public repository or downloadable methodology would materially improve technical credibility.

**Potential portfolio role:** Tableau/dashboard supporting project or selected writing  
**Current decision:** PARTIAL — useful as supporting evidence for BI skills, but not the primary analytics project

---

## 10. Web Scrape Laptop Analytics

### Public links

- Repository: https://github.com/wiradp/web-scrape
- Dashboard or demo: https://web-scrape-dashboard.streamlit.app
- Case study: https://medium.com/@wiradp/engineering-a-robust-data-pipeline-to-track-laptop-prices-in-real-time-643bffe0e65a
- Additional documentation: Repository README, notebooks, source modules, workflow configuration, Docker files, and article screenshots

### Evidence checklist

| Evidence | Status | Notes |
|---|---|---|
| Repository publicly accessible | VERIFIED | Public repository with 25 commits, notebooks, modular source code, GitHub workflow files, Dockerfile, and Docker Compose |
| Data collection method documented | VERIFIED | Scraping, parsing, pagination, and dynamic source-data handling are described |
| Scraping limitations disclosed | MISSING | Terms-of-service, robots, source availability, schema-change risk, and responsible request-rate limits are not clearly documented |
| Cleaning and transformation documented | VERIFIED | Regex feature extraction, text standardization, ETL, SCD Type 2, change logging, and SQLite-to-Supabase synchronization are explained |
| Analysis results available | VERIFIED | The project reports more than 10,000 data points and describes market, specification, brand, and price insights |
| Business or consumer relevance clear | VERIFIED | Supports product comparison, price monitoring, new-arrival detection, and price-change discovery |
| Visual outputs available | VERIFIED | Streamlit dashboard, filters, product list, price analysis, and “What’s New” examples are documented |
| Repository structure understandable | VERIFIED | README explains the orchestration flow and responsibilities of scraper, ETL, seeder, and dashboard modules |
| Recruiter-friendly explanation available | VERIFIED WITH GAPS | The end-to-end story is strong, but current branding overstates real-time and AI capability |

### Engineering and presentation cautions

- The article title says “real-time,” while the documented cron schedule runs every two weeks. Use “automated” or “periodically refreshed” unless the actual schedule changes.
- The repository describes the project as Data & AI, but semantic search and forecasting are listed as future work. Current positioning should emphasize Data Engineering and Analytics.
- No automated test evidence was found in the public README; parsing, ETL, SCD Type 2, and cloud-sync tests would strengthen engineering credibility.
- The project should disclose scraping ethics, request throttling, source instability, and data freshness.
- The live Streamlit URL exists, but automated access redirected to Streamlit authentication; manual incognito verification is still required.

**Potential portfolio role:** Primary analytics and data-engineering project  
**Current decision:** VERIFIED WITH GAPS — strongest analytics candidate and recommended featured project

---

## 11. Evidence Gaps

Evidence gaps will be recorded here after verification.

Verified gaps and follow-up items:

- DataSentry AI has no published Medium case study visible at the time of verification.
- CekFakta AI mixes the names CekFakta AI, Chatbot AI Azure, and a current Gemini-powered version.
- CekFakta AI's current frontend and backend are split across repositories without one consolidated architecture document.
- CekFakta AI needs clearer limitations covering classification reliability, hallucination risk, and non-professional-use boundaries.
- CekFakta AI's live Gemini analysis still requires manual browser verification.
- Sales Conversion uses ROI language without a documented revenue or profit variable and labels an observational comparison as A/B testing.
- Sales Conversion needs clearer validation and limitations for its predictive/statistical methods.
- Supply Chain Analytics has no public source repository and needs stronger KPI-definition validation.
- Web Scrape Laptop Analytics uses “real-time” and “AI” positioning that is not fully aligned with its documented current implementation.
- Web Scrape Laptop Analytics needs explicit scraping limitations and automated test evidence.
- Web Scrape Laptop Analytics live-demo access still requires manual incognito verification.

Potential gaps for remaining projects include:

- Broken demo links
- Private or missing repositories
- README files without technical results
- Missing screenshots
- Missing architecture diagrams
- Results without methodology
- Claims without reproducible evidence
- Missing limitations
- Articles that no longer match the current implementation

---

## 12. Verification Status

- [x] DataSentry AI evidence verified
- [ ] Credit Risk evidence verified — DEFERRED
- [x] CekFakta AI evidence verified
- [x] Sales Conversion evidence verified
- [x] Supply Chain evidence verified
- [x] Web Scrape Laptop Analytics evidence verified
- [ ] Evidence gaps documented
- [ ] Projects ready for scoring


---

## 13. Analytics Candidate Scoring

### Scoring model

| Criterion | Weight |
|---|---:|
| Relevance to target roles | 25% |
| Technical depth | 20% |
| End-to-end ownership | 20% |
| Business value | 15% |
| Quality of public evidence | 10% |
| Differentiation | 10% |

Scores use a 1–5 scale.

| Project | Relevance | Technical depth | End-to-end | Business value | Evidence | Differentiation | Weighted score |
|---|---:|---:|---:|---:|---:|---:|---:|
| Web Scrape Laptop Analytics | 5.0 | 4.5 | 5.0 | 4.0 | 4.5 | 5.0 | **4.70 / 5.00 (94/100)** |
| Sales Conversion | 4.0 | 4.0 | 3.0 | 4.0 | 4.0 | 3.0 | **3.70 / 5.00 (74/100)** |
| Supply Chain Analytics | 4.0 | 3.0 | 3.0 | 4.0 | 3.0 | 3.0 | **3.40 / 5.00 (68/100)** |

### Decision

1. **Primary analytics project:** Web Scrape Laptop Analytics
2. **Secondary analytics/statistics project:** Sales Conversion
3. **Tableau/BI supporting project:** Supply Chain Analytics

### Portfolio placement recommendation

- Feature Web Scrape Laptop Analytics on the main landing page.
- Keep Sales Conversion as an optional fifth featured project while Credit Risk remains unfinished, or move it to Other Projects after Credit Risk is published.
- Use Supply Chain Analytics in Selected Writing, a BI-specific section, or Earlier Work rather than giving it equal prominence to the primary featured projects.

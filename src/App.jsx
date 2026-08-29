import DenialField from "./DenialField";
import Figure from "./Figure";
import Rail from "./Rail";
import { BASELINE, WAGE_MODELS, MATCH_BY_YEAR } from "./data";

const REPO = "https://github.com/MuhammadMoiz20/h1b-gatekeeping";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Rail />

      <header className="wrap masthead">
        <p className="who"><strong>Muhammad Moiz</strong> · QSS 45 · Dartmouth College</p>
        <p className="who">Summer 2026 · <a href="/slides/">Presented slides (archived) →</a></p>
      </header>

      <main id="main-content" tabIndex="-1">
        {/* ---------------------------------------------------------- hero */}
        <section className="wrap hero">
          <h1>Employer characteristics helped predict H-1B denials—until the policy environment <em>changed</em>.</h1>
          <p className="lede">
            From FY2018 to FY2022, the initial denial rate fell from 24.3% to 2.2%—
            an order of magnitude without a statutory change. Models trained on the
            earlier years missed that collapse.
          </p>
          <DenialField />
        </section>

        {/* ------------------------------------------------------ question */}
        <section id="question" className="section">
          <div className="wrap">
            <h2 className="eyebrow"><span className="num">01</span> The question</h2>
            <div className="col">
              <p className="lede" style={{ marginBottom: "1.6rem" }}>
                Among initial H-1B petitions filed from FY2017 onward, how well do
                employer sponsorship history, industry, firm size, geography, offered
                wage relative to the prevailing wage, and policy year predict a USCIS
                denial?
              </p>
              <p>
                The H-1B visa is one of the main routes into U.S. specialty-occupation
                jobs for workers with a bachelor's degree or its equivalent. For
                cap-subject cases, a lottery determines who may file; USCIS then makes
                a separate adjudication decision. I focus on that second stage and ask
                whether its outcomes are patterned rather than random.
              </p>
              <p>
                Three ideas make this more than a prediction exercise.
                <strong> Street-level bureaucracy</strong> holds that the policy people
                actually experience is made by front-line officials interpreting
                ambiguous rules — and "specialty occupation" is exactly that kind of
                rule. <strong>Screening</strong> suggests the state ends up evaluating
                the employer as much as the worker, so repeat institutional filers
                should fare better. And <strong>segmented labor markets</strong> predict
                that visa-tied workers cluster at the bottom of the wage scale, because
                their mobility is constrained.
              </p>
              <p>
                Each one implies something measurable. This project tests all three
                against 176,404 canonical employer-years.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- data */}
        <section id="data" className="section">
          <div className="wrap">
            <h2 className="eyebrow"><span className="num">02</span> The data</h2>
            <div className="col">
              <p className="lede" style={{ marginBottom: "1.6rem" }}>
                Two federal datasets that answer different halves of the question, and
                which the government never links.
              </p>
              <p>
                <strong>USCIS</strong> publishes adjudication outcomes — who was denied —
                but no wages, no occupation, and no petition-level detail. The counts
                arrive pre-aggregated, so the unit of analysis is the employer-year.
              </p>
              <p>
                <strong>DOL</strong> publishes every Labor Condition Application: the
                wage attestation an employer must file <em>before</em> it can petition.
                That has the wages, and says nothing about the outcome.
              </p>
            </div>

            <dl className="stats">
              <div><dt>USCIS raw rows</dt><dd>374,253</dd></div>
              <div><dt>Employer-years</dt><dd>176,404</dd></div>
              <div><dt>Certified LCAs</dt><dd>3.75M</dd></div>
              <div><dt>DOL workbooks</dt><dd>1.8 GB</dd></div>
            </dl>

            <div className="col">
              <h3 style={{ fontSize: "1.35rem", margin: "2.5rem 0 1rem" }}>
                Joining them is the hard part
              </h3>
              <p>
                The two agencies share no employer identifier — no EIN, no registration
                number. The only common field is the name as typed, and they type it
                differently. Both sides pass through the same reduction: strip
                punctuation, map long forms onto short forms, drop corporate suffixes.
              </p>
            </div>

            <div className="join">
              <div className="join-row">
                <span className="src">USCIS</span>
                <span className="val">UNIV OF N CAROLINA AT CHARLOTTE</span>
              </div>
              <div className="join-row">
                <span className="src">DOL</span>
                <span className="val">UNIVERSITY OF NORTH CAROLINA AT CHARLOTTE</span>
              </div>
              <div className="join-row key">
                <span className="src">Key</span>
                <span className="val">UNIV OF N CAROLINA AT CHARLOTTE</span>
              </div>
            </div>

            <div className="col">
              <p>
                That matches <strong>72.0% of employer-years, covering 87.0% of initial
                petitions</strong>. The gap between those two numbers is the caveat that
                matters: large sponsors match reliably and single-petition employers
                often do not, so the wage results describe a sample tilted toward bigger
                firms.
              </p>
              <p className="fine">
                Diagnosis, not excuse: about two in five (41.6%) of the unmatched rows have an employer that
                <em> is</em> in the DOL data, just under a different fiscal year — an LCA
                is certified months before the petition it supports. Relaxing the join to
                ±1 year would reach 82.7% of employer-years. It was not adopted here because
                it changes what the wage variables measure.
              </p>
            </div>

            <div className="table-scroll">
              <table>
                <caption>Exact USCIS–DOL match rates by fiscal year</caption>
                <thead>
                  <tr><th scope="col">Fiscal year</th><th scope="col">Employer-years matched</th><th scope="col">Petitions covered</th></tr>
                </thead>
                <tbody>
                  {MATCH_BY_YEAR.map(([fy, rows, wtd]) => (
                    <tr key={fy}><td className="num">FY{fy}</td><td className="num">{rows}</td><td className="num">{wtd}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- method */}
        <section id="method" className="section">
          <div className="wrap">
            <h2 className="eyebrow"><span className="num">03</span> The method</h2>
            <div className="col">
              <p className="lede" style={{ marginBottom: "1.6rem" }}>
                A linear model and a gradient-boosted one, on two framings of the same
                outcome, tested two different ways.
              </p>
              <p>
                The target is the share of an employer-year's initial petitions that were
                denied. It is extremely lumpy — 79.7% of employer-years are exactly zero
                and 8.9% are exactly one, because most employers file a single petition
                and a single petition can only be approved or denied. So a binary
                "any denial" classifier is fitted alongside the continuous rate.
              </p>
              <p>
                Predictors: petition volume, renewal intensity, prior-year sponsorship
                history, tenure, industry, state, and fiscal year. Every history feature
                is built by lagging strictly backward, so none can leak the current
                year's outcome.
              </p>
              <p>
                <strong>Two tests.</strong> A sponsor-disjoint 56/14/30 train, validation,
                and test split asks whether the model works for employers it has never
                seen. I repeat that split over ten seeds. A temporal test — train through
                FY2021, test on FY2022, and omit the year feature — asks the harder
                question: does any of it transfer across a change in policy?
              </p>
            </div>

            <div className="table-scroll">
              <table>
                <caption>Mean performance across ten sponsor-disjoint splits</caption>
                <thead>
                  <tr><th scope="col">Model</th><th scope="col">Target</th><th scope="col">Metric</th><th scope="col">Held out</th></tr>
                </thead>
                <tbody>
                  {BASELINE.map((r, k) => (
                    <tr key={k}>
                      <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td className="num">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="fine col">
              These are ten-split means. Employer characteristics explain meaningful
              variation within familiar years, but not a stable rule that travels forward.
            </p>

            <Figure n="1" src="01_denial_rate_timeseries.png"
                    alt="Line chart showing the initial H-1B denial rate peaking at 24.3 percent in FY2018 and falling to 2.2 percent in FY2022; continuing-petition rates follow the same pattern at lower levels."
                    title="Initial and continuing H-1B denial rates by fiscal year, FY2017 to FY2023">
              Initial and continuing denial rates move together at roughly 2:1. The
              timing tracks the <em>Buy American, Hire American</em> adjudication posture
              and its unwinding after the 2020 <em>ITServe Alliance v. Cissna</em>{" "}
              settlement.
            </Figure>
          </div>
        </section>

        {/* -------------------------------------------------------- result */}
        <section id="result" className="section night">
          <div className="wrap">
            <h2 className="eyebrow"><span className="num">04</span> The result</h2>
            <div className="col">
              <h2 style={{ fontSize: "clamp(1.9rem, 5vw, 2.9rem)", marginBottom: "1.3rem" }}>
                A good within-period model misses FY2022 badly.
              </h2>
              <p className="lede">
                Trained on FY2017–FY2021 and asked to predict FY2022, both models do
                worse than assigning the FY2022 mean to every employer-year.
              </p>
            </div>

            <dl className="r2">
              <div><dt>WLS, temporal test</dt><dd>−1.720</dd></div>
              <div><dt>LightGBM, temporal test</dt><dd>−1.240</dd></div>
            </dl>

            <div className="col" style={{ marginTop: "2.5rem" }}>
              <p>
                The negative scores come from a level shift. The pre-2022 LightGBM model
                predicts an 11.6% denial rate in FY2022; the observed rate is 2.2%.
                Employer profiles retain some ordering, but the model misses the level.
              </p>
              <p>
                This supports the street-level bureaucracy account, but it is not a
                causal policy estimate. Fiscal year also absorbs changes in case mix,
                applicant selection, and economic conditions.
              </p>
            </div>

            <Figure n="2" src="09_temporal_failure.png"
                    alt="Line chart comparing actual and predicted denial rates. The model follows its training years but predicts 11.6 percent for FY2022, when the observed rate is 2.2 percent."
                    title="Actual versus predicted mean denial rate by fiscal year for the temporal model">
              The model tracks the years it trained on and then fails to follow the
              collapse. Held-out FY2022 is shaded.
            </Figure>
          </div>
        </section>

        {/* ---------------------------------------------------- wage result */}
        <section className="section">
          <div className="wrap">
            <h2 className="eyebrow">Wages</h2>
            <div className="col">
              <h3 style={{ fontSize: "1.6rem", marginBottom: "1.1rem" }}>
                Many sponsored jobs cluster near the wage floor
              </h3>
              <p>
                The median offered-to-prevailing wage ratio is <strong>1.035</strong>, and
                27.9% of matched employer-years offer at or below the prevailing wage.
                The share of certified positions at wage levels I or II falls from 79.1%
                in 2017 to 60.8% in 2022, but remains a majority in every year.
              </p>
              <p>
                This pattern is consistent with Costa and Hira's (2020) account of wage
                arbitrage. In these data, the concentration appears at the employer-year
                level and in each of the six full fiscal years.
              </p>
            </div>

            <Figure n="3" src="10_11_wage_panels.png"
                    alt="Two-panel chart showing offered wages concentrated near prevailing wages and the share of positions at wage levels I or II declining from 79.1 percent in FY2017 to 60.8 percent in FY2022."
                    title="Offered wages and prevailing-wage levels among exact USCIS–DOL matches">
              The left panel shows offered pay relative to prevailing pay; the right
              panel shows the position-weighted share at wage levels I or II by year.
            </Figure>

            <div className="col">
              <p>
                Adding the wage block to the model improves prediction on both targets and
                for both model families — so the gain is not an artifact of tree
                flexibility. Both rows below are fitted on the <em>same</em> matched
                subsample, with the baseline refitted on those rows, so the comparison
                isolates the features rather than the change of sample.
              </p>
            </div>

            <div className="table-scroll">
              <table>
                <caption>Mean model performance on the exact-match wage sample</caption>
                <thead>
                  <tr><th scope="col">Model</th><th scope="col">Features</th><th scope="col">R²</th><th scope="col">AUC</th></tr>
                </thead>
                <tbody>
                  {WAGE_MODELS.map((r, k) => (
                    <tr key={k} className={r[4] ? "emph" : undefined}>
                      <td>{r[0]}</td><td>{r[1]}</td>
                      <td className="num">{r[2]}</td><td className="num">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="col">
              <p className="fine">
                One honest caution. Employers who pay at the floor are disproportionately
                the small, staffing-style petitioners who also attract the most
                adjudicator scrutiny. The association is real; the causal story is not
                settled by this data.
              </p>
            </div>

            <div className="gallery">
              <Figure n="4" src="12_denial_by_wage_band.png"
                      alt="Bar chart showing a non-monotonic relationship between wage ratio and denial: 14.8 percent at or below the prevailing wage and 21.3 percent just above it."
                      title="Initial denial rate by band of offered wage relative to prevailing wage">
                Denial peaks just above the prevailing wage, not at it: 14.8% at the
                floor against 21.3% in the 1.00–1.05 band. The gradient is not monotonic.
              </Figure>
              <Figure n="5" src="14_shap_bar_wages.png"
                      alt="Horizontal bar chart ranking the wage-augmented LightGBM model's predictors by mean absolute SHAP value."
                      title="Mean absolute SHAP feature importance with wage features included">
                What the model actually leans on once wages are available.
              </Figure>
              <Figure n="6" src="05_size_band.png"
                      alt="Bar chart showing that initial denial rates vary across employer petition-volume bands but do not rise or fall monotonically with sponsor size."
                      title="Initial denial rate by employer petition-volume band">
                Denial is not monotonic in sponsor size, so the screening prediction
                receives only partial support.
              </Figure>
              <Figure n="7" src="03_sector_bars.png"
                      alt="Bar chart showing initial petition volume and denial rates by industry; professional and technical services has by far the largest volume and an above-average 17.9 percent denial rate, while the highest rates are in the small accommodation and food (26.6 percent) and agriculture (20.4 percent) sectors."
                      title="Initial denial rate by industry sector">
                Professional and technical services files by far the most initial petitions
                and is denied 17.9% of the time; the highest rates sit in small sectors,
                accommodation and food (26.6%) and agriculture (20.4%).
              </Figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ takeaway */}
        <section id="takeaway" className="section">
          <div className="wrap">
            <h2 className="eyebrow"><span className="num">05</span> The takeaway</h2>
            <div className="col">
              <h2 style={{ fontSize: "clamp(1.9rem, 5vw, 2.9rem)", marginBottom: "1.4rem" }}>
                Prediction worked within a policy period, not across one.
              </h2>
              <p>
                Three findings, in the order they matter.
              </p>
              <p>
                <strong>One.</strong> Denial is modestly predictable from employer
                characteristics — AUC around 0.80. Size, sponsorship history and industry
                genuinely sort employer-years. Adjudication outcomes are not randomly
                distributed across employers, even after the cap lottery has taken place.
              </p>
              <p>
                <strong>Two.</strong> That predictability does not survive a policy
                change. This is the finding I would defend hardest, because it is the one
                that a purely predictive framing would have missed entirely: a model with
                a respectable held-out score can still know nothing durable.
              </p>
              <p>
                <strong>Three.</strong> The wage block adds predictive signal, but the
                offered-to-prevailing ratio is not significant in WLS after controls
                (p = 0.141), although a fractional-logit robustness check finds a negative
                association (p = 0.001). The functional form matters; the concentration
                near the wage floor is the more stable finding.
              </p>
              <p>
                For someone whose ability to work in this country runs through this
                channel, the practical reading is uncomfortable but clear. The
                characteristics of your employer matter. They matter less than the year
                you happen to file in.
              </p>
              <p className="fine">
                Everything here is an association measured on observational, pre-aggregated
                data, at employer-year grain. A certified LCA is an attestation, not a
                payroll record. Employer names are matched without a shared identifier.
                None of this identifies a causal effect.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-links">
            <a href={REPO}>Code and data on GitHub →</a>
            <a href="https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub">USCIS Employer Data Hub</a>
            <a href="https://www.dol.gov/agencies/eta/foreign-labor/performance">DOL OFLC disclosure data</a>
          </div>
          <div className="refs">
            <p>Borjas, G. (2026). Wage effects of high-skilled immigration.</p>
            <p>Bourveau, T., et al. (2025). H-1B wage discounts within firms.</p>
            <p>Costa, D., &amp; Hira, R. (2020). <em>H-1B visas and prevailing wage levels</em>. EPI.</p>
            <p>Glennon, B. (2024). How do restrictions on high-skilled immigration affect offshoring?</p>
            <p>Ke, R., &amp; Qiao, S. (2019). Predicting LCA certification outcomes.</p>
            <p>Lipsky, M. (1980). <em>Street-Level Bureaucracy</em>.</p>
            <p>Mayda, A. M., et al. (2020). The effect of the H-1B quota on employment.</p>
            <p>Peri, G., Shih, K., &amp; Sparber, C. (2015). STEM workers, H-1B visas, and productivity.</p>
            <p>Piore, M. (1979). <em>Birds of Passage</em>.</p>
            <p>Spence, M. (1973). Job market signaling.</p>
          </div>
          <p className="fine" style={{ marginTop: "2rem" }}>
            QSS 45, Artificial Intelligence &amp; Machine Learning for Social Science ·
            Dartmouth College, Summer 2026 · Muhammad Moiz. Figures generated by the
            notebooks in the linked repository.
          </p>
        </div>
      </footer>
    </>
  );
}

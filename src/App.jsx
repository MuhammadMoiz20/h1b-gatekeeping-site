import DenialField from "./DenialField";
import Figure from "./Figure";
import Rail from "./Rail";
import { BASELINE, WAGE_MODELS, MATCH_BY_YEAR, YEARS } from "./data";

const REPO = "https://github.com/MuhammadMoiz20/h1b-gatekeeping";

export default function App() {
  return (
    <>
      <Rail />

      <header className="wrap masthead">
        <p className="who"><strong>Muhammad Moiz</strong> · QSS 45 · Dartmouth College</p>
        <p className="who">Summer 2026 · <a href="/slides/">Presentation slides →</a></p>
      </header>

      <main>
        {/* ---------------------------------------------------------- hero */}
        <section className="wrap hero">
          <h1>Whether an H-1B petition is denied depends less on who filed it than on <em>when</em>.</h1>
          <p className="lede">
            Between 2018 and 2022 the initial denial rate fell from 24.3% to 2.2% —
            an order of magnitude, with no change in the law. This is what that
            collapse looks like from the petitioner's side of the counter.
          </p>
          <DenialField />
        </section>

        {/* ------------------------------------------------------ question */}
        <section id="question" className="section">
          <div className="wrap">
            <p className="eyebrow"><span className="num">01</span> The question</p>
            <div className="col">
              <p className="lede" style={{ marginBottom: "1.6rem" }}>
                Among initial H-1B petitions filed from FY2017 onward, how well do
                employer sponsorship history, industry, firm size, geography, offered
                wage relative to the prevailing wage, and policy year predict a USCIS
                denial?
              </p>
              <p>
                The H-1B visa is the main legal channel through which people with a
                bachelor's degree or higher enter the U.S. labor market. It is also
                famously opaque. Employers file, a lottery allocates the cap, USCIS
                adjudicates, and from the outside the outcome looks random. The
                question is whether it actually is.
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
                against 184,301 employer-years.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- data */}
        <section id="data" className="section">
          <div className="wrap">
            <p className="eyebrow"><span className="num">02</span> The data</p>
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
              <div><dt>Employer-years</dt><dd>184,301</dd></div>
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
                That matches <strong>72.6% of employer-years, covering 86.0% of initial
                petitions</strong>. The gap between those two numbers is the caveat that
                matters: large sponsors match reliably and single-petition employers
                often do not, so the wage results describe a sample tilted toward bigger
                firms.
              </p>
              <p className="fine">
                Diagnosis, not excuse: half of the unmatched rows have an employer that
                <em> is</em> in the DOL data, just under a different fiscal year — an LCA
                is certified months before the petition it supports. Relaxing the join to
                ±1 year would reach 89.8% of petitions. It was not adopted here because
                it changes what the wage variables measure.
              </p>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>Fiscal year</th><th>Employer-years matched</th><th>Petitions covered</th></tr>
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
            <p className="eyebrow"><span className="num">03</span> The method</p>
            <div className="col">
              <p className="lede" style={{ marginBottom: "1.6rem" }}>
                A linear model and a gradient-boosted one, on two framings of the same
                outcome, tested two different ways.
              </p>
              <p>
                The target is the share of an employer-year's initial petitions that were
                denied. It is extremely lumpy — 79.7% of employer-years are exactly zero
                and 9.3% are exactly one, because most employers file a single petition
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
                <strong>Two splits.</strong> A random 70/30 split answers "how predictable
                is this?" A temporal split — train on FY2017–FY2021, test on FY2022, with
                the year feature dropped — answers the harder question: does any of it
                transfer across a change in policy?
              </p>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>Model</th><th>Target</th><th>Metric</th><th>Held out</th></tr>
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
              Modest, and that is the substantive result: employer characteristics
              explain some of the variance in denial outcomes, not most of it.
            </p>

            <Figure n="1" src="01_denial_rate_timeseries.png"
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
            <p className="eyebrow"><span className="num">04</span> The result</p>
            <div className="col">
              <h2 style={{ fontSize: "clamp(1.9rem, 5vw, 2.9rem)", marginBottom: "1.3rem" }}>
                Nothing learned before the regime change survives it.
              </h2>
              <p className="lede">
                Trained on FY2017–FY2021 and asked to predict FY2022, both models do
                worse than guessing the training average for every single employer-year.
              </p>
            </div>

            <dl className="r2">
              <div><dt>OLS, temporal split</dt><dd>−0.618</dd></div>
              <div><dt>LightGBM, temporal split</dt><dd>−0.709</dd></div>
            </dl>

            <div className="col" style={{ marginTop: "2.5rem" }}>
              <p>
                Note which model does worse. The more flexible one. That is the signature
                of a level shift rather than a modelling deficiency: LightGBM learned the
                FY2017–FY2021 denial regime more precisely, and is therefore more
                confidently wrong about FY2022.
              </p>
              <p>
                This is the street-level bureaucracy prediction, confirmed about as
                sharply as observational data allows. The features that sort employers
                within a regime carry almost no information across one, because the
                binding variable is not the employer. It is the guidance the adjudicator
                is working under.
              </p>
            </div>

            <Figure n="2" src="09_temporal_failure.png"
                    title="Actual versus predicted mean denial rate by fiscal year for the temporal model">
              The model tracks the years it trained on and then fails to follow the
              collapse. Held-out FY2022 is shaded.
            </Figure>
          </div>
        </section>

        {/* ---------------------------------------------------- wage result */}
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">Wages</p>
            <div className="col">
              <h3 style={{ fontSize: "1.6rem", marginBottom: "1.1rem" }}>
                The typical sponsor pays the floor, exactly
              </h3>
              <p>
                Median offered-to-prevailing wage ratio: <strong>1.036</strong>. The 25th
                percentile is <strong>1.000</strong>, and 27.9% of employer-years pay the
                legal minimum to the dollar. And for the median employer-year,{" "}
                <em>every</em> certified position sits at prevailing-wage level I or II.
              </p>
              <p>
                That is the Costa and Hira (2020) wage-arbitrage finding, reproduced here
                at employer grain and stable across all six years rather than a feature of
                one.
              </p>
            </div>

            <Figure n="3" src="10_wage_ratio_hist.png"
                    title="Distribution of median offered wage divided by median prevailing wage per employer-year">
              Offered wage relative to prevailing wage, per employer-year. The spike at
              exactly 1.0 is not a rounding artifact.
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
                <thead>
                  <tr><th>Model</th><th>Features</th><th>R²</th><th>AUC</th></tr>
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
                      title="Initial denial rate by band of offered wage relative to prevailing wage">
                Denial peaks just above the prevailing wage, not at it: 14.9% at the
                floor against 21.3% in the 1.00–1.05 band. The gradient is not monotonic.
              </Figure>
              <Figure n="5" src="14_shap_bar_wages.png"
                      title="Mean absolute SHAP feature importance with wage features included">
                What the model actually leans on once wages are available.
              </Figure>
              <Figure n="6" src="05_size_decile.png"
                      title="Initial denial rate by decile of employer petition volume">
                Denial rate by petition volume. Not the clean decline the screening
                account would predict.
              </Figure>
              <Figure n="7" src="03_sector_bars.png"
                      title="Initial denial rate by industry sector">
                Professional and technical services carries both the most petitions and
                the highest denial rate.
              </Figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ takeaway */}
        <section id="takeaway" className="section">
          <div className="wrap">
            <p className="eyebrow"><span className="num">05</span> The takeaway</p>
            <div className="col">
              <h2 style={{ fontSize: "clamp(1.9rem, 5vw, 2.9rem)", marginBottom: "1.4rem" }}>
                A lottery you can partly predict, inside a regime you cannot.
              </h2>
              <p>
                Three findings, in the order they matter.
              </p>
              <p>
                <strong>One.</strong> Denial is modestly predictable from employer
                characteristics — AUC around 0.80. Size, sponsorship history and industry
                genuinely sort petitions. A system that is nominally a worker-level
                lottery behaves, at the adjudication stage, like an employer-level sorting
                mechanism.
              </p>
              <p>
                <strong>Two.</strong> That predictability does not survive a policy
                change. This is the finding I would defend hardest, because it is the one
                that a purely predictive framing would have missed entirely: a model with
                a respectable held-out score can still know nothing durable.
              </p>
              <p>
                <strong>Three.</strong> The wage block adds predictive signal, but the
                offered-to-prevailing ratio itself is not significant once occupation and
                employer type are controlled for (p = 0.73). The distribution is the real
                finding — sponsorship concentrated at the legal floor, six years running.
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
            <p>Ke, R., &amp; Qiao, S. (2021). Predicting LCA certification outcomes.</p>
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

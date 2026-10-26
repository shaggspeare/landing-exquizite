import React from 'react';
import { useData } from '../hooks/useData';
import { Icon, Lbl } from './ui';

type Cell = boolean | string;
type Row = { title: string; hint: string; beta?: boolean; free: Cell; pro: Cell };
type Plan = { label: string; price: string; per: string; note?: string };

/** Free against PRO, as in the app's paywall table: a check, a dash, or a short value. */
const Pricing: React.FC = () => {
  const data = useData();
  const d = data.pricing;

  const cell = (v: Cell) =>
    v === true ? <span className="ckd" role="img" aria-label={d.included}><Icon name="check" /></span>
    : v === false ? <span className="cmp-no" role="img" aria-label={d.notIncluded} />
    : <span className="cmp-tx">{v}</span>;

  return (
    <section id="pricing" className="sec sec-flush">
      <div className="wrap free-grid">
        <div className="rv">
          <Lbl>(07) {d.sectionLabel}</Lbl>
          <h2 className="free-h"><span>{d.sectionTitle}</span>{' '}<span className="x">{d.sectionTitleAccent}</span></h2>
          <p className="lead">{d.sectionSubtitle}</p>
          <div className="prices">
            {d.plans.map((p: Plan) => (
              <div key={p.label} className="price">
                <span className="lbl">{p.label}{p.note && <em className="pro-tag">{p.note}</em>}</span>
                <b>{p.price}<small>{p.per}</small></b>
              </div>
            ))}
          </div>
          <p className="trial"><Icon name="shield" />{d.trialNote}</p>
        </div>
        <div className="plan-wrap rv">
          <div className="sheet sheet-2" />
          <div className="sheet sheet-1" />
          <div className="plan">
            <table className="cmp">
              <thead>
                <tr>
                  <td><Lbl>{d.tableLabel}</Lbl></td>
                  <th scope="col">{d.free}</th>
                  <th scope="col" className="pro"><span className="pro-tag">PRO</span></th>
                </tr>
              </thead>
              <tbody>
                {d.rows.map((r: Row) => (
                  <tr key={r.title}>
                    <th scope="row">
                      {r.title}{r.beta && <span className="pro-tag">{d.beta}</span>}
                      <small>{r.hint}</small>
                    </th>
                    <td>{cell(r.free)}</td>
                    <td className="pro">{cell(r.pro)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a className="btn btn-ink" href={data.hero.appStoreUrl}>{d.ctaButton}<Icon name="arrowRight" /></a>
            <p className="plan-fine">{d.fine}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

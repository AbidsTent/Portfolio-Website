import { EvidenceLinks } from './CaseStudySection.jsx';
import { contentText, isCaseStudyId, resolveEvidence, uniqueItems } from '../../utils/caseStudy.js';

function metricValue(value) {
  return typeof value === 'number' && Number.isFinite(value) ? String(value) : contentText(value);
}

export default function CaseStudyMetrics({ metrics, resources }) {
  const supported = uniqueItems(metrics, metric => (
    isCaseStudyId(metric?.id) && contentText(metric.label) && metricValue(metric.value)
    && resolveEvidence(metric.evidenceIds, resources).length > 0
  ));
  if (!supported.length) return null;

  return (
    <section className="detail-section case-study-metrics-section">
      <h2>Project metrics</h2>
      <dl className="case-study-metrics">
        {supported.map(metric => (
          <div key={metric.id} className="case-study-metric">
            <dt>{contentText(metric.label)}</dt>
            <dd className="case-study-metric-value">{metricValue(metric.value)}</dd>
            {contentText(metric.qualifier) && <dd className="case-study-metric-qualifier">{metric.qualifier}</dd>}
            <dd><EvidenceLinks resources={resolveEvidence(metric.evidenceIds, resources)} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

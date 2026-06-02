import React, { useEffect, useState } from 'react';
import { fetchAwsFindings, grafanaEmbedUrl } from '../../apis/dashboardApi';

export default function Dashboard() {
  const [findings, setFindings] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchAwsFindings()
      .then(data => { if (mounted) setFindings(data); })
      .catch(e => { if (mounted) setErr(String(e)); });
    return () => { mounted = false; };
  }, []);

  return (
    <div style={{ padding: 12 }}>
      <h2>Dashboard</h2>
      <section style={{ height: 360, marginBottom: 12 }}>
        <h3>Overall health / SLO compliance (Grafana)</h3>
        <iframe
          title="overall-health"
          src={grafanaEmbedUrl('d/your-dashboard-uid/overall-health?orgId=1&kiosk=tv')}
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      </section>
      <section style={{ height: 320, marginBottom: 12 }}>
        <h3>Service health (Grafana)</h3>
        <iframe
          title="service-health"
          src={grafanaEmbedUrl('d/your-dashboard-uid/service-health?orgId=1&kiosk=tv')}
          style={{ width: '100%', height: '100%', border: 0 }}
        />
      </section>
      <section>
        <h3>AWS Findings (Inspector)</h3>
        {err && <div style={{ color: 'red' }}>{err}</div>}
        {!findings && !err && <div>Loading...</div>}
        {findings && (
          <pre style={{ maxHeight: 400, overflow: 'auto', background: '#f7f7f7', padding: 8 }}>
            {JSON.stringify(findings, null, 2)}
          </pre>
        )}
      </section>
    </div>
  );
}
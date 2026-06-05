import { useEffect, useState } from 'react';
import {
  fetchAwsFindings,
  type GrafanaPanelResponse,
  resolveGrafanaPanel,
} from '../../apis/dashboardApi';

const grafanaPanelRequests = [
  {
    title: 'Live pods',
    dashboardTitle: 'K9s',
    panelTitle: 'LIVE PODS',
    height: 420,
  },
  {
    title: 'Pod CPU Usage',
    dashboardTitle: 'K9s',
    panelTitle: 'Pod CPU Usage',
    height: 320,
  },
];

export default function Dashboard() {
  const [findings, setFindings] = useState<any>(null);
  const [panels, setPanels] = useState<
    Array<(typeof grafanaPanelRequests)[number] & Partial<GrafanaPanelResponse>>
  >([]);
  const [loadingPanels, setLoadingPanels] = useState(true);
  const [grafanaErr, setGrafanaErr] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    Promise.all(
      grafanaPanelRequests.map(async panel => ({
        ...panel,
        ...(await resolveGrafanaPanel({
          dashboardTitle: panel.dashboardTitle,
          panelTitle: panel.panelTitle,
          renderHeight: panel.height,
        })),
      })),
    )
      .then(data => {
        if (mounted) {
          setPanels(data);
          setGrafanaErr(null);
        }
      })
      .catch(e => {
        if (mounted) setGrafanaErr(String(e));
      })
      .finally(() => {
        if (mounted) setLoadingPanels(false);
      });

    fetchAwsFindings()
      .then(data => { if (mounted) setFindings(data); })
      .catch(e => { if (mounted) setErr(String(e)); });
    return () => { mounted = false; };
  }, []);

  return (
    <div style={{ padding: 12 }}>
      <h2>Dashboard</h2>
      {loadingPanels && <div>Loading Grafana panels...</div>}
      {grafanaErr && <div style={{ color: 'red' }}>{grafanaErr}</div>}
      {panels.map(panel => (
        <section key={panel.title} style={{ marginBottom: 24 }}>
          <h3>{panel.title}</h3>
          {panel.renderUrl ? (
            <img
              src={panel.renderUrl}
              alt={panel.title}
              style={{
                width: '100%',
                height: panel.height,
                objectFit: 'contain',
                border: 0,
                background: '#f7f7f7',
              }}
            />
          ) : (
            <div
              style={{
                height: panel.height,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f7f7f7',
              }}
            >
              Grafana panel is not available.
            </div>
          )}
          {panel.dashboardUrl && (
            <p>
              <a href={panel.dashboardUrl} target="_blank" rel="noreferrer">
                Open in Grafana
              </a>
            </p>
          )}
        </section>
      ))}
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

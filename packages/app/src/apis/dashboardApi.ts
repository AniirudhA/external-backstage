export async function fetchAwsFindings() {
  const resp = await fetch('/api/dashboard-plugin/aws/findings');
  if (!resp.ok) throw new Error(`AWS findings fetch failed: ${resp.statusText}`);
  return resp.json();
}

export type GrafanaPanelRequest = {
  dashboardTitle: string;
  panelTitle: string;
  renderHeight: number;
};

export type GrafanaPanelResponse = {
  dashboardTitle: string;
  panelTitle: string;
  panelId: number;
  dashboardUrl?: string;
  url: string;
  renderUrl?: string;
};

export async function resolveGrafanaPanel({
  dashboardTitle,
  panelTitle,
  renderHeight,
}: GrafanaPanelRequest): Promise<GrafanaPanelResponse> {
  const query = new URLSearchParams({
    dashboardTitle,
    panelTitle,
    renderHeight: String(renderHeight),
  });
  const resp = await fetch(`/api/dashboard-plugin/grafana/panel-url?${query}`);

  if (!resp.ok) {
    throw new Error(`Grafana panel fetch failed: ${resp.statusText}`);
  }

  return resp.json();
}

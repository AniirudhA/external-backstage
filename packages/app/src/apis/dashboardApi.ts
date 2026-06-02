export async function fetchAwsFindings() {
  const resp = await fetch('/api/dashboard-plugin-backend/aws/findings');
  if (!resp.ok) throw new Error(`AWS findings fetch failed: ${resp.statusText}`);
  return resp.json();
}

export function grafanaEmbedUrl(panel: string) {
  return `/api/dashboard-plugin-backend/grafana/embed?panel=${encodeURIComponent(panel)}`;
}
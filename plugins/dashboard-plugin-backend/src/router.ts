import express from 'express';
import fetch from 'node-fetch';
import { Inspector2Client, ListFindingsCommand } from '@aws-sdk/client-inspector2';
export default async function createRouter() {
  const router = express.Router();

  // Grafana embed proxy
  const grafanaUrl = process.env.GRAFANA_URL;
  const grafanaApiKey = process.env.GRAFANA_API_KEY;

  router.get('/grafana/embed', async (req, res) => {
    try {
      const panel = String(req.query.panel ?? '');
      if (!grafanaUrl) {
        return res.status(500).json({ error: 'GRAFANA_URL not configured' });
      }
      const embedUrl = `${grafanaUrl.replace(/\/$/, '')}/${panel}`;
      const grafanaRes = await fetch(embedUrl, {
        headers: grafanaApiKey ? { Authorization: `Bearer ${grafanaApiKey}` } : {},
      });
      const body = await grafanaRes.text();
      res.status(grafanaRes.status).send(body);
    } catch (e) {
      res.status(500).json({ error: 'grafana proxy failed' });
    }
  });

  // AWS Inspector2 findings
  router.get('/aws/findings', async (_req, res) => {
    try {
      const region = process.env.AWS_REGION || 'us-east-1';
      const client = new Inspector2Client({ region });
      const cmd = new ListFindingsCommand({});
      const data = await client.send(cmd);
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: 'aws findings fetch failed' });
    }
  });

  return router;
}
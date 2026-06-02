import type { DashboardOverview } from '../../../dashboard-plugin-common/src/dashboard';

export class DashboardService {
  async getOverview(): Promise<DashboardOverview> {
    const res = await fetch('/api/dashboard/overview');
    return res.json();
  }
}
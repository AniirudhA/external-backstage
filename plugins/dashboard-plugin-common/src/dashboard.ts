export type DashboardOverview = {
  overallHealth: string;
  healthyServices: number;
  totalServices: number;
  sloCompliance: number;
  openIncidents: number;
  awsFindings: number;
  services: {
    name: string;
    status: string;
    slo: number;
    errorBudget: number;
  }[];
  incidents: {
    title: string;
    service: string;
    severity: string;
    status: string;
  }[];
  findings: {
    id: string;
    severity: string;
    title: string;
  }[];
};
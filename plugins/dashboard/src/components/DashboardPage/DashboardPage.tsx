import React from 'react';
import { Content, Page, ResponseErrorPanel } from '@backstage/core-components';
import {
  configApiRef,
  fetchApiRef,
  identityApiRef,
  useApi,
} from '@backstage/core-plugin-api';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Typography,
} from '@material-ui/core';
import Skeleton from '@material-ui/lab/Skeleton';
import { makeStyles } from '@material-ui/core/styles';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import AssignmentTurnedInIcon from '@material-ui/icons/AssignmentTurnedIn';
import BugReportIcon from '@material-ui/icons/BugReport';
import GroupAddIcon from '@material-ui/icons/GroupAdd';
import LibraryBooksIcon from '@material-ui/icons/LibraryBooks';
import OpenInNewIcon from '@material-ui/icons/OpenInNew';
import ReportProblemIcon from '@material-ui/icons/ReportProblem';
import SecurityIcon from '@material-ui/icons/Security';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';

type GrafanaPanelRequest = {
  title: string;
  dashboardTitle: string;
  panelTitle: string;
  description: string;
  height: number;
  fallbackUrl: string;
  fallbackDashboardUrl: string;
  fallbackPanelId: number;
};

type GrafanaPanel = GrafanaPanelRequest & {
  url: string;
  renderUrl?: string;
  dashboardUrl?: string;
  panelId: number;
};

type ServiceStatus = 'healthy' | 'degraded' | 'critical';

type Service = {
  name: string;
  owner: string;
  status: ServiceStatus;
  namespace: string;
  slo: number;
  errorBudget: number;
};

const grafanaPanels: GrafanaPanelRequest[] = [
  {
    title: 'LIVE PODS',
    dashboardTitle: 'K9s',
    panelTitle: 'LIVE PODS',
    description: 'Infrastructure / K9s',
    height: 520,
    fallbackPanelId: 1,
    fallbackDashboardUrl:
      'https://grafana-lab.ctrm-xceler.com/d/eb861460-f2a1-49f5-bc21-b571832a8492/k9s',
    fallbackUrl:
      'https://grafana-lab.ctrm-xceler.com/d-solo/eb861460-f2a1-49f5-bc21-b571832a8492/k9s?orgId=1&panelId=1&from=now-1h&to=now&refresh=10s&theme=light',
  },
  {
    title: 'Pod CPU Usage',
    dashboardTitle: 'K9s',
    panelTitle: 'Pod CPU Usage',
    description: 'Infrastructure / K9s',
    height: 340,
    fallbackPanelId: 3,
    fallbackDashboardUrl:
      'https://grafana-lab.ctrm-xceler.com/d/eb861460-f2a1-49f5-bc21-b571832a8492/k9s',
    fallbackUrl:
      'https://grafana-lab.ctrm-xceler.com/d-solo/eb861460-f2a1-49f5-bc21-b571832a8492/k9s?orgId=1&panelId=3&from=now-1h&to=now&refresh=10s&theme=light',
  },
  {
    title: 'Pod Memory Usage',
    dashboardTitle: 'K9s',
    panelTitle: 'Pod Memory Usage',
    description: 'Infrastructure / K9s',
    height: 340,
    fallbackPanelId: 4,
    fallbackDashboardUrl:
      'https://grafana-lab.ctrm-xceler.com/d/eb861460-f2a1-49f5-bc21-b571832a8492/k9s',
    fallbackUrl:
      'https://grafana-lab.ctrm-xceler.com/d-solo/eb861460-f2a1-49f5-bc21-b571832a8492/k9s?orgId=1&panelId=4&from=now-1h&to=now&refresh=10s&theme=light',
  },
];

const services: Service[] = [
  {
    name: 'kubernetes-workloads',
    owner: 'platform',
    status: 'healthy',
    namespace: 'all namespaces',
    slo: 99.9,
    errorBudget: 82,
  },
  {
    name: 'cluster-observability',
    owner: 'sre',
    status: 'healthy',
    namespace: 'monitoring',
    slo: 99.6,
    errorBudget: 71,
  },
  {
    name: 'pod-availability',
    owner: 'infrastructure',
    status: 'degraded',
    namespace: 'workloads',
    slo: 98.8,
    errorBudget: 28,
  },
];

const useStyles = makeStyles(theme => ({
  root: { marginTop: theme.spacing(2) },
  panel: { height: '100%' },
  row: { padding: theme.spacing(1.5, 0) },
  meta: { color: theme.palette.text.secondary },
  greetingMeta: {
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(0.75),
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 6,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(1.5),
    background: theme.palette.grey[100],
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(1.5),
  },
  iframe: {
    width: '100%',
    border: 0,
    display: 'block',
    background: theme.palette.grey[100],
  },
  panelImage: {
    width: '100%',
    display: 'block',
    objectFit: 'contain',
    background: theme.palette.grey[100],
  },
  actions: {
    display: 'grid',
    gap: theme.spacing(1),
  },
  actionButton: {
    justifyContent: 'flex-start',
    textTransform: 'none',
    borderRadius: 4,
  },
}));

const getStatusColor = (status: ServiceStatus) => {
  if (status === 'healthy') return '#2e7d32';
  if (status === 'degraded') return '#ed6c02';
  return '#d32f2f';
};

const getStatusLabel = (status: ServiceStatus) =>
  status.charAt(0).toUpperCase() + status.slice(1);

const formatDayDateTime = (date: Date) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);

const getFallbackRenderUrl = (panel: GrafanaPanelRequest) => {
  try {
    const fallbackUrl = new URL(panel.fallbackUrl);
    const match = fallbackUrl.pathname.match(/^\/d-solo\/([^/]+)\/([^/]+)/);

    if (!match) {
      return undefined;
    }

    const params = new URLSearchParams(fallbackUrl.search);
    params.delete('refresh');
    params.set('width', '1200');
    params.set('height', String(panel.height));

    return `/api/dashboard-plugin/grafana/render/d-solo/${encodeURIComponent(
      match[1],
    )}/${encodeURIComponent(match[2])}?${params}`;
  } catch {
    return undefined;
  }
};

const withCacheBuster = (url: string | undefined, value: number) => {
  if (!url) {
    return undefined;
  }

  return `${url}${url.includes('?') ? '&' : '?'}_ts=${value}`;
};

const GrafanaPanelContent = ({
  panel,
  iframeClassName,
  imageClassName,
}: {
  panel: GrafanaPanel;
  iframeClassName: string;
  imageClassName: string;
}) => {
  const [renderFailed, setRenderFailed] = React.useState(false);

  if (panel.renderUrl && !renderFailed) {
    return (
      <img
        src={panel.renderUrl}
        alt={panel.title}
        className={imageClassName}
        style={{ height: panel.height }}
        onError={() => setRenderFailed(true)}
      />
    );
  }

  return (
    <iframe
      title={panel.title}
      src={panel.url}
      className={iframeClassName}
      style={{ height: panel.height }}
    />
  );
};

export const DashboardPage = () => {
  const classes = useStyles();
  const configApi = useApi(configApiRef);
  const fetchApi = useApi(fetchApiRef);
  const identityApi = useApi(identityApiRef);

  const [user, setUser] = React.useState('there');
  const [now, setNow] = React.useState(new Date());
  const [panels, setPanels] = React.useState<GrafanaPanel[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<Error>();

  React.useEffect(() => {
    identityApi.getProfileInfo().then(profile => {
      setUser(profile.displayName ?? profile.email ?? 'there');
    });
  }, [identityApi]);

  React.useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  React.useEffect(() => {
    let active = true;

    const loadPanels = async () => {
      try {
        const resolved = await Promise.all(
          grafanaPanels.map(async panel => {
            try {
              const query = new URLSearchParams({
                dashboardTitle: panel.dashboardTitle,
                panelTitle: panel.panelTitle,
                renderHeight: String(panel.height),
              });
              const response = await fetchApi.fetch(
                `/api/dashboard-plugin/grafana/panel-url?${query}`,
              );

              if (!response.ok) {
                throw new Error(
                  `Failed to resolve ${panel.panelTitle}: ${response.status} ${response.statusText}`,
                );
              }

              return {
                ...panel,
                ...(await response.json()),
              } as GrafanaPanel;
            } catch {
              return {
                ...panel,
                panelId: panel.fallbackPanelId,
                dashboardUrl: panel.fallbackDashboardUrl,
                url: panel.fallbackUrl,
                renderUrl: getFallbackRenderUrl(panel),
              } as GrafanaPanel;
            }
          }),
        );

        if (active) {
          const loadedAt = Date.now();

          setPanels(
            resolved.map(panel => ({
              ...panel,
              renderUrl: withCacheBuster(panel.renderUrl, loadedAt),
            })),
          );

          setError(undefined);
          setLoading(false);
        }
      } catch (e) {
        if (active) {
          setError(e as Error);
          setLoading(false);
        }
      }
    };

    loadPanels();
    const interval = setInterval(loadPanels, 60000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [fetchApi]);

  const healthyCount = services.filter(service => service.status === 'healthy')
    .length;
  const sloAvg =
    services.reduce((sum, service) => sum + service.slo, 0) / services.length;
  const grafanaDomain =
    configApi.getOptionalString('grafana.domain') ?? 'Grafana';

  return (
    <Page themeId="home">
      <Content className={classes.root}>
        <Box mb={3}>
          <Typography variant="h4">
            Good {now.getHours() < 12 ? 'Morning' : 'Evening'}
          </Typography>
          <Typography variant="h6">{user}</Typography>

          <Typography variant="body1" className={classes.greetingMeta}>
            {formatDayDateTime(now)}
          </Typography>
        </Box>

        {error && (
          <Box mb={3}>
            <ResponseErrorPanel
              error={error}
              title="Unable to load Grafana panels"
            />
          </Box>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <span className={classes.statIcon}>
                  <AssignmentTurnedInIcon />
                </span>
                <Typography>Health</Typography>
                <Typography variant="h5">
                  {healthyCount}/{services.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <span className={classes.statIcon}>
                  <TrendingUpIcon />
                </span>
                <Typography>SLO Avg</Typography>
                <Typography variant="h5">{sloAvg.toFixed(2)}%</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <span className={classes.statIcon}>
                  <BugReportIcon />
                </span>
                <Typography>Grafana Panels</Typography>
                <Typography variant="h5">
                  {loading ? 'Loading' : panels.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <span className={classes.statIcon}>
                  <SecurityIcon />
                </span>
                <Typography>Source</Typography>
                <Typography variant="h5">K9s</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box mt={4}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card className={classes.panel}>
                <CardContent>
                  <Box className={classes.panelHeader}>
                    <Box>
                      <Typography variant="h6">Grafana</Typography>
                      <Typography className={classes.meta}>
                        {grafanaDomain}
                      </Typography>
                    </Box>
                    <Chip size="small" label="Refreshes every 60s" />
                  </Box>
                  <Divider />

                  <Box mt={2}>
                    {loading ? (
                      <Skeleton variant="rect" height={520} />
                    ) : (
                      panels.map(panel => (
                        <Box key={panel.title} mb={3}>
                          <Box className={classes.panelHeader}>
                            <Box>
                              <Typography variant="subtitle1">
                                {panel.title}
                              </Typography>
                              <Typography className={classes.meta}>
                                {panel.description} • Panel {panel.panelId}
                              </Typography>
                            </Box>
                            {panel.dashboardUrl && (
                              <Button
                                href={panel.dashboardUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                endIcon={<OpenInNewIcon />}
                              >
                                Open
                              </Button>
                            )}
                          </Box>
                          <GrafanaPanelContent
                            panel={panel}
                            iframeClassName={classes.iframe}
                            imageClassName={classes.panelImage}
                          />
                        </Box>
                      ))
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">Services</Typography>
                      <Divider />
                      {services.map(service => (
                        <Box key={service.name} className={classes.row}>
                          <Grid container spacing={1}>
                            <Grid item xs={6}>
                              <Typography>{service.name}</Typography>
                              <Typography className={classes.meta}>
                                {service.owner} • {service.namespace}
                              </Typography>
                            </Grid>
                            <Grid item xs={3}>
                              <span
                                style={{
                                  color: getStatusColor(service.status),
                                }}
                              >
                                {getStatusLabel(service.status)}
                              </span>
                            </Grid>
                            <Grid item xs={3}>
                              <Typography variant="caption">
                                {service.slo}%
                              </Typography>
                              <LinearProgress
                                variant="determinate"
                                value={service.slo} 
                              />
                            </Grid>
                          </Grid>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">Quick Actions</Typography>
                      <Box mt={2} className={classes.actions}>
                        <Button
                          className={classes.actionButton}
                          href="/catalog-import"
                          variant="outlined"
                          startIcon={<AddCircleOutlineIcon />}
                        >
                          Register service
                        </Button>
                        <Button
                          className={classes.actionButton}
                          href="/create"
                          variant="outlined"
                          startIcon={<ReportProblemIcon />}
                        >
                          Raise incident
                        </Button>
                        <Button
                          className={classes.actionButton}
                          href="/catalog?filters%5Bkind%5D=user"
                          variant="outlined"
                          startIcon={<GroupAddIcon />}
                        >
                          Invite teammate
                        </Button>
                        <Button
                          className={classes.actionButton}
                          href="/docs"
                          variant="outlined"
                          startIcon={<LibraryBooksIcon />}
                        >
                          View runbooks
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Content>
    </Page>
  );
};

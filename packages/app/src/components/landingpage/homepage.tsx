// import React from 'react';
// import { Content, Page } from '@backstage/core-components';
// import { identityApiRef, useApi } from '@backstage/core-plugin-api';
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Chip,
//   Divider,
//   Grid,
//   LinearProgress,
//   Typography,
//   makeStyles,
// } from '@material-ui/core';
// import Skeleton from '@material-ui/lab/Skeleton';
// import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
// import AssignmentTurnedInIcon from '@material-ui/icons/AssignmentTurnedIn';
// import BugReportIcon from '@material-ui/icons/BugReport';
// import GroupAddIcon from '@material-ui/icons/GroupAdd';
// import LibraryBooksIcon from '@material-ui/icons/LibraryBooks';
// import ReportProblemIcon from '@material-ui/icons/ReportProblem';
// import SecurityIcon from '@material-ui/icons/Security';
// import TrendingUpIcon from '@material-ui/icons/TrendingUp';
// import { Link as RouterLink } from 'react-router-dom';

// type ServiceStatus = 'healthy' | 'degraded' | 'critical';

// type Service = {
//   name: string;
//   owner: string;
//   status: ServiceStatus;
//   slo: number;
//   errorBudget: number;
// };

// type Incident = {
//   title: string;
//   service: string;
//   severity: 'SEV-1' | 'SEV-2' | 'SEV-3';
//   status: 'Active' | 'Monitoring';
// };

// type Cve = {
//   id: string;
//   service: string;
//   severity: 'Critical' | 'High' | 'Medium';
// };

// type TenantDashboard = {
//   tenantId: string;
//   tenantName: string;
//   services: Service[];
//   incidents: Incident[];
//   cves: Cve[];
// };

// const activeTenantId = 'tenant-acme';

// const dashboards: TenantDashboard[] = [
//   {
//     tenantId: 'tenant-acme',
//     tenantName: 'Acme Payments',
//     services: [
//       {
//         name: 'api-gateway',
//         owner: 'platform',
//         status: 'healthy',
//         slo: 99.9,
//         errorBudget: 82,
//       },
//       {
//         name: 'auth-service',
//         owner: 'identity',
//         status: 'healthy',
//         slo: 99.5,
//         errorBudget: 68,
//       },
//       {
//         name: 'payment-svc',
//         owner: 'payments',
//         status: 'degraded',
//         slo: 98.1,
//         errorBudget: 18,
//       },
//       {
//         name: 'notification-svc',
//         owner: 'engagement',
//         status: 'healthy',
//         slo: 99.2,
//         errorBudget: 55,
//       },
//     ],
//     incidents: [
//       {
//         title: 'payment-svc latency spike',
//         service: 'payment-svc',
//         severity: 'SEV-2',
//         status: 'Active',
//       },
//       {
//         title: 'auth-service elevated error rate',
//         service: 'auth-service',
//         severity: 'SEV-3',
//         status: 'Monitoring',
//       },
//     ],
//     cves: [
//       { id: 'CVE-2026-1842', service: 'payment-svc', severity: 'High' },
//       { id: 'CVE-2026-1027', service: 'api-gateway', severity: 'High' },
//       { id: 'CVE-2026-0918', service: 'auth-service', severity: 'Medium' },
//       { id: 'CVE-2026-0744', service: 'notification-svc', severity: 'Medium' },
//       { id: 'CVE-2026-0331', service: 'api-gateway', severity: 'Medium' },
//     ],
//   },
//   {
//     tenantId: 'tenant-other',
//     tenantName: 'Other Tenant',
//     services: [
//       {
//         name: 'do-not-render',
//         owner: 'external',
//         status: 'critical',
//         slo: 72.2,
//         errorBudget: 0,
//       },
//     ],
//     incidents: [
//       {
//         title: 'Should never be visible',
//         service: 'do-not-render',
//         severity: 'SEV-1',
//         status: 'Active',
//       },
//     ],
//     cves: [{ id: 'CVE-HIDDEN', service: 'do-not-render', severity: 'Critical' }],
//   },
// ];

// const useStyles = makeStyles(theme => ({
//   greetingHeader: {
//     border: `1px solid ${theme.palette.divider}`,
//     borderRadius: 8,
//     background: theme.palette.background.paper,
//     padding: theme.spacing(3),
//     marginBottom: theme.spacing(3),
//   },
//   greetingName: {
//     fontWeight: 700,
//     marginTop: theme.spacing(0.5),
//   },
//   greetingMeta: {
//     color: theme.palette.text.secondary,
//     marginTop: theme.spacing(0.75),
//   },
//   hero: {
//     border: `1px solid ${theme.palette.divider}`,
//     borderRadius: 8,
//     background: theme.palette.background.paper,
//     padding: theme.spacing(3),
//     marginBottom: theme.spacing(3),
//   },
//   welcome: {
//     borderColor: theme.palette.primary.main,
//     background: theme.palette.type === 'dark' ? '#10243a' : '#eef6ff',
//   },
//   metricCard: {
//     height: '100%',
//     minHeight: 146,
//   },
//   metricIcon: {
//     alignItems: 'center',
//     borderRadius: 8,
//     display: 'inline-flex',
//     height: 40,
//     justifyContent: 'center',
//     marginBottom: theme.spacing(2),
//     width: 40,
//   },
//   metricValue: {
//     fontWeight: 700,
//     marginTop: theme.spacing(0.5),
//   },
//   panel: {
//     height: '100%',
//   },
//   panelHeader: {
//     alignItems: 'center',
//     display: 'flex',
//     justifyContent: 'space-between',
//     marginBottom: theme.spacing(1.5),
//   },
//   row: {
//     padding: theme.spacing(1.5, 0),
//   },
//   rowMeta: {
//     color: theme.palette.text.secondary,
//   },
//   emptyState: {
//     border: `1px dashed ${theme.palette.divider}`,
//     borderRadius: 8,
//     color: theme.palette.text.secondary,
//     padding: theme.spacing(3),
//     textAlign: 'center',
//   },
//   quickAction: {
//     justifyContent: 'flex-start',
//     minHeight: 44,
//     textTransform: 'none',
//   },
//   statusHealthy: {
//     color: '#1b5e20',
//   },
//   statusDegraded: {
//     color: '#b26a00',
//   },
//   statusCritical: {
//     color: theme.palette.error.main,
//   },
// }));

// const fetchTenantDashboard = async () =>
//   new Promise<TenantDashboard | undefined>(resolve => {
//     window.setTimeout(
//       () => resolve(dashboards.find(item => item.tenantId === activeTenantId)),
//       650,
//     );
//   });

// const getStatusLabel = (status: ServiceStatus) => {
//   if (status === 'healthy') {
//     return 'Healthy';
//   }
//   if (status === 'degraded') {
//     return 'Degraded';
//   }
//   return 'Critical';
// };

// const getGreeting = (date: Date) => {
//   const minutes = date.getHours() * 60 + date.getMinutes();

//   if (minutes < 12 * 60) {
//     return 'Good Morning';
//   }
//   if (minutes <= 15 * 60 + 30) {
//     return 'Good Noon';
//   }
//   return 'Good Evening';
// };

// const formatDayDateTime = (date: Date) =>
//   new Intl.DateTimeFormat(undefined, {
//     weekday: 'long',
//     month: 'long',
//     day: 'numeric',
//     year: 'numeric',
//     hour: 'numeric',
//     minute: '2-digit',
//     second: '2-digit',
//     hour12: true,
//   }).format(date);

// const MetricCard = ({
//   icon,
//   label,
//   value,
//   caption,
//   loading,
//   tone,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
//   caption: string;
//   loading: boolean;
//   tone: string;
// }) => {
//   const classes = useStyles();

//   return (
//     <Card className={classes.metricCard}>
//       <CardContent>
//         <Box className={classes.metricIcon} style={{ backgroundColor: tone }}>
//           {icon}
//         </Box>
//         <Typography variant="subtitle2" color="textSecondary">
//           {label}
//         </Typography>
//         {loading ? (
//           <>
//             <Skeleton width="60%" height={38} />
//             <Skeleton width="80%" />
//           </>
//         ) : (
//           <>
//             <Typography variant="h4" className={classes.metricValue}>
//               {value}
//             </Typography>
//             <Typography variant="body2" color="textSecondary">
//               {caption}
//             </Typography>
//           </>
//         )}
//       </CardContent>
//     </Card>
//   );
// };

// const EmptyState = ({ message }: { message: string }) => {
//   const classes = useStyles();

//   return (
//     <Box className={classes.emptyState}>
//       <Typography variant="body2">{message}</Typography>
//     </Box>
//   );
// };

// const PanelSkeleton = () => (
//   <>
//     <Skeleton height={34} />
//     <Skeleton height={34} />
//     <Skeleton height={34} />
//   </>
// );

// export const HomePage = () => {
//   const classes = useStyles();
//   const identityApi = useApi(identityApiRef);
//   const [dashboard, setDashboard] = React.useState<TenantDashboard>();
//   const [loading, setLoading] = React.useState(true);
//   const [now, setNow] = React.useState(() => new Date());
//   const [userName, setUserName] = React.useState('there');

//   React.useEffect(() => {
//     let mounted = true;

//     fetchTenantDashboard().then(data => {
//       if (mounted) {
//         setDashboard(data);
//         setLoading(false);
//       }
//     });

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   React.useEffect(() => {
//     const timer = window.setInterval(() => {
//       setNow(new Date());
//     }, 1000);

//     return () => {
//       window.clearInterval(timer);
//     };
//   }, []);

//   React.useEffect(() => {
//     let mounted = true;

//     identityApi
//       .getProfileInfo()
//       .then(profile => {
//         if (mounted) {
//           setUserName(profile.displayName ?? profile.email ?? 'there');
//         }
//       })
//       .catch(() => {
//         if (mounted) {
//           setUserName('there');
//         }
//       });

//     return () => {
//       mounted = false;
//     };
//   }, [identityApi]);

//   const services = dashboard?.services ?? [];
//   const incidents = dashboard?.incidents ?? [];
//   const cves = dashboard?.cves ?? [];
//   const serviceCount = services.length;
//   const healthyCount = services.filter(service => service.status === 'healthy')
//     .length;
//   const openIncidentCount = incidents.length;
//   const sloCompliance =
//     serviceCount === 0
//       ? undefined
//       : services.reduce((total, service) => total + service.slo, 0) /
//         serviceCount;
//   const overallHealth =
//     serviceCount === 0
//       ? 'No services'
//       : services.some(service => service.status === 'critical')
//       ? 'Critical'
//       : services.some(service => service.status === 'degraded')
//       ? 'Degraded'
//       : 'Healthy';
//   const highCveCount = cves.filter(
//     cve => cve.severity === 'Critical' || cve.severity === 'High',
//   ).length;

//   return (
//     <Page themeId="home">
//       <Content>
//         <Box className={classes.greetingHeader}>
//           <Typography variant="h4">{getGreeting(now)}</Typography>
//           <Typography variant="h5" className={classes.greetingName}>
//             {userName}
//           </Typography>
//           <Typography variant="body1" className={classes.greetingMeta}>
//             {formatDayDateTime(now)}
//           </Typography>
//         </Box>

//         {!loading && serviceCount === 0 && (
//           <Box className={`${classes.hero} ${classes.welcome}`}>
//             <Typography variant="h5">Welcome to your service workspace</Typography>
//             <Typography color="textSecondary">
//               Register your first service to unlock health, SLO, incident, and
//               vulnerability tracking.
//             </Typography>
//             <Box mt={2}>
//               <Button
//                 variant="contained"
//                 color="primary"
//                 startIcon={<AddCircleOutlineIcon />}
//                 component={RouterLink}
//                 to="/catalog-import"
//               >
//                 Register service
//               </Button>
//             </Box>
//           </Box>
//         )}

//         <Box className={classes.hero}>
//           <Grid container spacing={2} alignItems="center">
//             <Grid item xs={12} md={8}>
//               <Typography variant="h4">Service operations</Typography>
//               <Typography color="textSecondary">
//                 {loading
//                   ? 'Loading tenant dashboard'
//                   : `${dashboard?.tenantName ?? 'Current tenant'} dashboard`}
//               </Typography>
//             </Grid>
//             <Grid item xs={12} md={4}>
//               <Chip label="Tenant scoped" color="primary" variant="outlined" />
//             </Grid>
//           </Grid>
//         </Box>

//         <Grid container spacing={3}>
//           <Grid item xs={12} sm={6} lg={3}>
//             <MetricCard
//               icon={<AssignmentTurnedInIcon />}
//               label="Overall health"
//               value={overallHealth}
//               caption={`${healthyCount} of ${serviceCount} services healthy`}
//               loading={loading}
//               tone="#e8f5e9"
//             />
//           </Grid>
//           <Grid item xs={12} sm={6} lg={3}>
//             <MetricCard
//               icon={<TrendingUpIcon />}
//               label="SLO compliance"
//               value={
//                 sloCompliance === undefined
//                   ? 'No data'
//                   : `${sloCompliance.toFixed(1)}%`
//               }
//               caption={
//                 sloCompliance === undefined
//                   ? 'Register services to begin tracking'
//                   : sloCompliance >= 99
//                   ? 'Above target'
//                   : 'Needs attention'
//               }
//               loading={loading}
//               tone="#e3f2fd"
//             />
//           </Grid>
//           <Grid item xs={12} sm={6} lg={3}>
//             <MetricCard
//               icon={<ReportProblemIcon />}
//               label="Open incidents"
//               value={String(openIncidentCount)}
//               caption={`${incidents.filter(item => item.status === 'Active').length} active`}
//               loading={loading}
//               tone="#fff3e0"
//             />
//           </Grid>
//           <Grid item xs={12} sm={6} lg={3}>
//             <MetricCard
//               icon={<SecurityIcon />}
//               label="CVEs"
//               value={String(cves.length)}
//               caption={`${highCveCount} critical or high`}
//               loading={loading}
//               tone="#fce4ec"
//             />
//           </Grid>
//         </Grid>

//         <Box mt={3}>
//           <Grid container spacing={3}>
//             <Grid item xs={12} md={8}>
//               <Card className={classes.panel}>
//                 <CardContent>
//                   <Box className={classes.panelHeader}>
//                     <Typography variant="h6">Service health</Typography>
//                     {!loading && <Chip label={`${serviceCount} services`} />}
//                   </Box>
//                   <Divider />
//                   {loading ? (
//                     <Box mt={2}>
//                       <PanelSkeleton />
//                     </Box>
//                   ) : serviceCount === 0 ? (
//                     <Box mt={2}>
//                       <EmptyState message="No services registered yet." />
//                     </Box>
//                   ) : (
//                     services.map(service => {
//                       const statusClass =
//                         service.status === 'healthy'
//                           ? classes.statusHealthy
//                           : service.status === 'degraded'
//                           ? classes.statusDegraded
//                           : classes.statusCritical;

//                       return (
//                         <Box key={service.name} className={classes.row}>
//                           <Grid container spacing={2} alignItems="center">
//                             <Grid item xs={12} sm={4}>
//                               <Typography variant="subtitle2">
//                                 {service.name}
//                               </Typography>
//                               <Typography
//                                 variant="caption"
//                                 className={classes.rowMeta}
//                               >
//                                 Owner: {service.owner}
//                               </Typography>
//                             </Grid>
//                             <Grid item xs={6} sm={2}>
//                               <Typography
//                                 variant="body2"
//                                 className={statusClass}
//                               >
//                                 {getStatusLabel(service.status)}
//                               </Typography>
//                             </Grid>
//                             <Grid item xs={6} sm={3}>
//                               <Typography variant="body2">
//                                 SLO {service.slo}%
//                               </Typography>
//                               <LinearProgress
//                                 variant="determinate"
//                                 value={service.slo}
//                               />
//                             </Grid>
//                             <Grid item xs={12} sm={3}>
//                               <Typography variant="body2">
//                                 Error budget {service.errorBudget}%
//                               </Typography>
//                               <LinearProgress
//                                 variant="determinate"
//                                 value={service.errorBudget}
//                               />
//                             </Grid>
//                           </Grid>
//                         </Box>
//                       );
//                     })
//                   )}
//                 </CardContent>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={4}>
//               <Card className={classes.panel}>
//                 <CardContent>
//                   <Typography variant="h6">Quick actions</Typography>
//                   <Box mt={2} display="grid" gridGap={12}>
//                     <Button
//                       className={classes.quickAction}
//                       variant="outlined"
//                       startIcon={<AddCircleOutlineIcon />}
//                       component={RouterLink}
//                       to="/catalog-import"
//                     >
//                       Register service
//                     </Button>
//                     <Button
//                       className={classes.quickAction}
//                       variant="outlined"
//                       startIcon={<ReportProblemIcon />}
//                       component={RouterLink}
//                       to="/create"
//                     >
//                       Raise incident
//                     </Button>
//                     <Button
//                       className={classes.quickAction}
//                       variant="outlined"
//                       startIcon={<GroupAddIcon />}
//                       component={RouterLink}
//                       to="/settings"
//                     >
//                       Invite teammate
//                     </Button>
//                     <Button
//                       className={classes.quickAction}
//                       variant="outlined"
//                       startIcon={<LibraryBooksIcon />}
//                       component={RouterLink}
//                       to="/docs"
//                     >
//                       View runbooks
//                     </Button>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           </Grid>
//         </Box>

//         <Box mt={3}>
//           <Grid container spacing={3}>
//             <Grid item xs={12} md={6}>
//               <Card className={classes.panel}>
//                 <CardContent>
//                   <Box className={classes.panelHeader}>
//                     <Typography variant="h6">Open incidents</Typography>
//                     {!loading && <Chip label={String(openIncidentCount)} />}
//                   </Box>
//                   <Divider />
//                   {loading ? (
//                     <Box mt={2}>
//                       <PanelSkeleton />
//                     </Box>
//                   ) : incidents.length === 0 ? (
//                     <Box mt={2}>
//                       <EmptyState message="No open incidents." />
//                     </Box>
//                   ) : (
//                     incidents.map(incident => (
//                       <Box key={incident.title} className={classes.row}>
//                         <Grid container spacing={2} alignItems="center">
//                           <Grid item xs={12} sm={7}>
//                             <Typography variant="subtitle2">
//                               {incident.title}
//                             </Typography>
//                             <Typography
//                               variant="caption"
//                               className={classes.rowMeta}
//                             >
//                               {incident.service}
//                             </Typography>
//                           </Grid>
//                           <Grid item xs={6} sm={2}>
//                             <Chip size="small" label={incident.severity} />
//                           </Grid>
//                           <Grid item xs={6} sm={3}>
//                             <Chip
//                               size="small"
//                               label={incident.status}
//                               color={
//                                 incident.status === 'Active'
//                                   ? 'secondary'
//                                   : 'default'
//                               }
//                             />
//                           </Grid>
//                         </Grid>
//                       </Box>
//                     ))
//                   )}
//                 </CardContent>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card className={classes.panel}>
//                 <CardContent>
//                   <Box className={classes.panelHeader}>
//                     <Typography variant="h6">Vulnerability watch</Typography>
//                     {!loading && <Chip label={`${cves.length} CVEs`} />}
//                   </Box>
//                   <Divider />
//                   {loading ? (
//                     <Box mt={2}>
//                       <PanelSkeleton />
//                     </Box>
//                   ) : cves.length === 0 ? (
//                     <Box mt={2}>
//                       <EmptyState message="No CVEs found for this tenant." />
//                     </Box>
//                   ) : (
//                     cves.map(cve => (
//                       <Box key={cve.id} className={classes.row}>
//                         <Grid container spacing={2} alignItems="center">
//                           <Grid item xs={12} sm={5}>
//                             <Typography variant="subtitle2">{cve.id}</Typography>
//                             <Typography
//                               variant="caption"
//                               className={classes.rowMeta}
//                             >
//                               {cve.service}
//                             </Typography>
//                           </Grid>
//                           <Grid item xs={12} sm={4}>
//                             <Chip size="small" label={cve.severity} />
//                           </Grid>
//                           <Grid item xs={12} sm={3}>
//                             <BugReportIcon color="action" />
//                           </Grid>
//                         </Grid>
//                       </Box>
//                     ))
//                   )}
//                 </CardContent>
//               </Card>
//             </Grid>
//           </Grid>
//         </Box>
//       </Content>
//     </Page>
//   );
// };


import React from 'react';
import { Content, Page } from '@backstage/core-components';
import { identityApiRef, useApi } from '@backstage/core-plugin-api';
import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  LinearProgress,
  Typography,
} from '@material-ui/core';
import Skeleton from '@material-ui/lab/Skeleton';
import AssignmentTurnedInIcon from '@material-ui/icons/AssignmentTurnedIn';
import ReportProblemIcon from '@material-ui/icons/ReportProblem';
import SecurityIcon from '@material-ui/icons/Security';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';
import { makeStyles } from '@material-ui/core/styles';

/* ---------------- TYPES ---------------- */

type ServiceStatus = 'healthy' | 'degraded' | 'critical';

type Service = {
  name: string;
  owner: string;
  status: ServiceStatus;
  namespace: string;
  slo: number;
  errorBudget: number;
};

type Incident = {
  title: string;
  service: string;
  severity: 'SEV-1' | 'SEV-2' | 'SEV-3';
  status: 'Active' | 'Monitoring';
};

type Cve = {
  id: string;
  service: string;
  severity: 'Critical' | 'High' | 'Medium';
};

type TenantDashboard = {
  tenantId: string;
  tenantName: string;
  services: Service[];
  incidents: Incident[];
  cves: Cve[];
};

/* ---------------- API ---------------- */

const fetchTenantDashboard = async (): Promise<TenantDashboard> => {
  const res = await fetch('/api/grafana/tenant-dashboard');
  if (!res.ok) {
    throw new Error('Failed to fetch dashboard');
  }
  return res.json();
};

/* ---------------- STYLES ---------------- */

const useStyles = makeStyles(theme => ({
  root: { marginTop: theme.spacing(2) },
  panel: { height: '100%' },
  row: { padding: theme.spacing(1.5, 0) },
  meta: { color: theme.palette.text.secondary },
  greetingMeta: {
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0.75),
},
}));



/* ---------------- HELPERS ---------------- */

const getStatusColor = (status: ServiceStatus) => {
  if (status === 'healthy') return '#2e7d32';
  if (status === 'degraded') return '#ed6c02';
  return '#d32f2f';
};

const getStatusLabel = (status: ServiceStatus) =>
  status.charAt(0).toUpperCase() + status.slice(1);

/* ---------------- MAIN PAGE ---------------- */

export const HomePage = () => {
  const classes = useStyles();
  const identityApi = useApi(identityApiRef);

  const [data, setData] = React.useState<TenantDashboard | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState('there');
  const [now, setNow] = React.useState(new Date());

  /* ---------- user ---------- */
  React.useEffect(() => {
    identityApi.getProfileInfo().then(p => {
      setUser(p.displayName ?? p.email ?? 'there');
    });
  }, [identityApi]);

  /* ---------- clock ---------- */
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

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

  /* ---------- real-time polling ---------- */
  React.useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const res = await fetchTenantDashboard();
        if (active) {
          setData(res);
          setLoading(false);
        }
      } catch (e) {
        console.error(e);
      }
    };

    load(); // initial

    const interval = setInterval(load, 10000); // refresh every 10s

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  /* ---------- derived ---------- */

  const services = data?.services ?? [];
  const incidents = data?.incidents ?? [];
  const cves = data?.cves ?? [];

  const healthyCount = services.filter(s => s.status === 'healthy').length;

  const sloAvg =
    services.length > 0
      ? services.reduce((a, b) => a + b.slo, 0) / services.length
      : 0;

  const openIncidents = incidents.length;
  const highCves = cves.filter(c => c.severity !== 'Medium').length;

  /* ---------- UI ---------- */

  return (
    <Page themeId="home">
      <Content className={classes.root}>
        {/* HEADER */}
        <Box mb={3}>
          <Typography variant="h4">
            Good {now.getHours() < 12 ? 'Morning' : 'Evening'}
          </Typography>
          <Typography variant="h6">{user}</Typography>

          <Typography variant="body1" className={classes.greetingMeta}>
            {formatDayDateTime(now)}
          </Typography>
        </Box>

        {/* METRICS */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <AssignmentTurnedInIcon />
                <Typography>Health</Typography>
                <Typography variant="h5">
                  {services.length === 0
                    ? 'No data'
                    : `${healthyCount}/${services.length}`}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <TrendingUpIcon />
                <Typography>SLO Avg</Typography>
                <Typography variant="h5">
                  {sloAvg.toFixed(2)}%
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <ReportProblemIcon />
                <Typography>Incidents</Typography>
                <Typography variant="h5">{openIncidents}</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card>
              <CardContent>
                <SecurityIcon />
                <Typography>CVEs</Typography>
                <Typography variant="h5">{highCves}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* SERVICES */}
        <Box mt={4}>
          <Card className={classes.panel}>
            <CardContent>
              <Typography variant="h6">Services</Typography>
              <Divider />

              {loading ? (
                <Skeleton height={80} />
              ) : (
                services.map(s => (
                  <Box key={s.name} className={classes.row}>
                    <Grid container>
                      <Grid item xs={4}>
                        <Typography>{s.name}</Typography>
                        <Typography className={classes.meta}>
                          {s.owner}
                        </Typography>
                      </Grid>

                      <Grid item xs={2}>
                        <span style={{ color: getStatusColor(s.status) }}>
                          {getStatusLabel(s.status)}
                        </span>
                      </Grid>

                      <Grid item xs={3}>
                        SLO: {s.slo}%
                        <LinearProgress variant="determinate" value={s.slo} />
                      </Grid>

                      <Grid item xs={3}>
                        Budget: {s.errorBudget}%
                        <LinearProgress
                          variant="determinate"
                          value={s.errorBudget}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Box>

        {/* INCIDENTS + CVES */}
        <Box mt={4}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography>Incidents</Typography>
                  <Divider />
                  {incidents.map(i => (
                    <Box key={i.title} className={classes.row}>
                      <Typography>{i.title}</Typography>
                      <Typography className={classes.meta}>
                        {i.service} • {i.severity} • {i.status}
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography>CVEs</Typography>
                  <Divider />
                  {cves.map(c => (
                    <Box key={c.id} className={classes.row}>
                      <Typography>{c.id}</Typography>
                      <Typography className={classes.meta}>
                        {c.service} • {c.severity}
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Content>
    </Page>
  );
};

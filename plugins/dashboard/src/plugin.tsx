import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
import DashboardIcon from '@material-ui/icons/Dashboard';
import { rootRouteRef } from './routes';

const dashboardPage = PageBlueprint.make({
  params: {
    path: '/',
    routeRef: rootRouteRef,
    title: 'Dashboard',
    icon: <DashboardIcon fontSize="inherit" />,
    loader: () =>
      import('./components/DashboardPage').then(m => <m.DashboardPage />),
  },
});

export const dashboardPlugin = createFrontendPlugin({
  pluginId: 'dashboard',
  title: 'Dashboard',
  icon: <DashboardIcon fontSize="inherit" />,
  extensions: [dashboardPage],
  routes: {
    root: rootRouteRef,
  },
});

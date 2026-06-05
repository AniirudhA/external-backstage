import {
  createFrontendPlugin,
  createRouteRef,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
import DashboardIcon from '@material-ui/icons/Dashboard';
import HomeIcon from '@material-ui/icons/Home';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import VpnKeyIcon from '@material-ui/icons/VpnKey';

const rootRouteRef = createRouteRef();
const homeRouteRef = createRouteRef();
const signInRouteRef = createRouteRef();
const signUpRouteRef = createRouteRef();

const landingPage = PageBlueprint.make({
  params: {
    path: '/request',
    routeRef: rootRouteRef,
    title: 'New Request',
    icon: <HomeIcon fontSize="inherit" />,
    noHeader: true,
    loader: () =>
      import('../components/landingpage/LandingPage').then(m => (
        <m.default />
      )),
  },
});

const homePage = PageBlueprint.make({
  name: 'homepage',
  params: {
    path: '/home',
    routeRef: homeRouteRef,
    title: 'Homepage',
    icon: <DashboardIcon fontSize="inherit" />,
    loader: () =>
      import('../components/landingpage/homepage').then(m => (
        <m.HomePage />
      )),
  },
});

const signInPage = PageBlueprint.make({
  name: 'signin',
  params: {
    path: '/signin',
    routeRef: signInRouteRef,
    title: 'Sign In',
    icon: <VpnKeyIcon fontSize="inherit" />,
    noHeader: true,
    loader: () =>
      import('../components/landingpage/SignInPage').then(m => (
        <m.default />
      )),
  },
});

const signUpPage = PageBlueprint.make({
  name: 'signup',
  params: {
    path: '/signup',
    routeRef: signUpRouteRef,
    title: 'Sign Up',
    icon: <PersonAddIcon fontSize="inherit" />,
    noHeader: true,
    loader: () =>
      import('../components/landingpage/SignUpPage').then(m => (
        <m.default />
      )),
  },
});

export const landingPlugin = createFrontendPlugin({
  pluginId: 'landing',
  title: 'Home',
  icon: <HomeIcon fontSize="inherit" />,
  extensions: [landingPage, homePage, signInPage, signUpPage],
});

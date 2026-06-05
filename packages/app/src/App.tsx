import { createApp } from '@backstage/frontend-defaults';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import dashboardPlugin from '@internal/backstage-plugin-dashboard';
import { landingPlugin } from './plugins/landing';
import { navModule } from './modules/nav';

export default createApp({
  features: [
    dashboardPlugin,
    landingPlugin,
    catalogPlugin,
    navModule,
  ],
});

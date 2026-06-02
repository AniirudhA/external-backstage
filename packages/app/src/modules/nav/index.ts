import { createFrontendModule } from '@backstage/frontend-plugin-api';
import { LandingPageChromeWrapper } from './LandingPageChrome';
import { SidebarContent } from './Sidebar';
export const navModule = createFrontendModule({
  pluginId: 'app',
  extensions: [SidebarContent, LandingPageChromeWrapper],
});

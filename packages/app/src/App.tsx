import { createApp } from '@backstage/frontend-defaults';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { navModule } from './modules/nav';
import { landingPlugin } from './plugins/landing';

export default createApp({
  features: [landingPlugin, catalogPlugin, navModule],
});

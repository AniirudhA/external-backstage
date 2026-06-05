// import {
//   coreServices,
//   createBackendPlugin,
// } from '@backstage/backend-plugin-api';
// import { createRouter } from './router';
// import { todoListServiceRef } from './services/TodoListService';

// /**
//  * dashboardPluginPlugin backend plugin
//  *
//  * @public
//  */
// export const dashboardPluginPlugin = createBackendPlugin({
//   pluginId: 'dashboard-plugin',
//   register(env) {
//     env.registerInit({
//       deps: {
//         config: coreServices.rootConfig,
//         httpAuth: coreServices.httpAuth,
//         httpRouter: coreServices.httpRouter,
//         todoList: todoListServiceRef,
//       },
//       async init({ config, httpAuth, httpRouter, todoList }) {
//         // Allow unauthenticated access to Grafana endpoint
//         httpRouter.addAuthPolicy({
//           path: '/grafana/panel-url',
//           allow: 'unauthenticated',
//         });
//         httpRouter.addAuthPolicy({
//           path: '/grafana/render/d-solo/:uid/:slug',
//           allow: 'unauthenticated',
//         });

//         // Allow unauthenticated access to AWS findings endpoint
//         httpRouter.addAuthPolicy({
//           path: '/aws/findings',
//           allow: 'unauthenticated',
//         });

//         httpRouter.use(
//           await createRouter({
//             config,
//             httpAuth,
//             todoList,
//           }),
//         );
//       },
//     });
//   },
// });

// export default dashboardPluginPlugin;
import {
  coreServices,
  createBackendPlugin,
} from '@backstage/backend-plugin-api';
import { createRouter } from './router';
import { todoListServiceRef } from './services/TodoListService';

/**
 * dashboardPluginPlugin backend plugin
 *
 * @public
 */
export const dashboardPluginPlugin = createBackendPlugin({
  pluginId: 'dashboard-plugin',
  register(env) {
    env.registerInit({
      deps: {
        config: coreServices.rootConfig,
        httpAuth: coreServices.httpAuth,
        httpRouter: coreServices.httpRouter,
        todoList: todoListServiceRef,
      },
      async init({ config, httpAuth, httpRouter, todoList }) {
        // Allow unauthenticated access to Grafana endpoint
        httpRouter.addAuthPolicy({
          path: '/grafana/panel-url',
          allow: 'unauthenticated',
        });
        httpRouter.addAuthPolicy({
          path: '/grafana/render/d-solo/:uid/:slug',
          allow: 'unauthenticated',
        });

        // Allow unauthenticated access to AWS findings endpoint
        httpRouter.addAuthPolicy({
          path: '/aws/findings',
          allow: 'unauthenticated',
        });

        httpRouter.use(
          await createRouter(),
        );
      },
    });
  },
});

export default dashboardPluginPlugin;
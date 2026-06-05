// // import express from 'express';
// // import { Inspector2Client, ListFindingsCommand } from '@aws-sdk/client-inspector2';
// // import type {
// //   BackstageCredentials,
// //   BackstageUserPrincipal,
// //   HttpAuthService,
// //   RootConfigService,
// // } from '@backstage/backend-plugin-api';
// // import { InputError, NotFoundError } from '@backstage/errors';
// // import type { TodoItem, TodoListService } from './services/TodoListService';

// // type TodoList = Pick<TodoListService, 'createTodo' | 'listTodos' | 'getTodo'>;

// // type RouterOptions = {
// //   config?: RootConfigService;
// //   httpAuth: HttpAuthService;
// //   todoList: TodoList;
// // };

// // type GrafanaSearchResult = {
// //   uid?: string;
// //   title?: string;
// //   url?: string;
// // };

// // type GrafanaPanel = {
// //   id?: number;
// //   title?: string;
// //   type?: string;
// //   panels?: GrafanaPanel[];
// // };

// // type GrafanaDashboardResponse = {
// //   dashboard?: {
// //     title?: string;
// //     panels?: GrafanaPanel[];
// //   };
// //   meta?: {
// //     url?: string;
// //   };
// // };

// // const normalizeGrafanaToken = (token?: string) => {
// //   if (!token) {
// //     return undefined;
// //   }

// //   return token.toLowerCase().startsWith('bearer ') ? token : `Bearer ${token}`;
// // };

// // const getGrafanaSettings = (config?: RootConfigService) => {
// //   const grafanaUrl =
// //     process.env.GRAFANA_URL ?? config?.getOptionalString('grafana.domain');
// //   const configuredHeader = config?.getOptionalString(
// //     'proxy./grafana/api.headers.Authorization',
// //   );
// //   const grafanaToken =
// //     process.env.GRAFANA_API_KEY ??
// //     process.env.GRAFANA_TOKEN ??
// //     configuredHeader;

// //   if (!grafanaUrl) {
// //     throw new InputError('Grafana domain is not configured');
// //   }

// //   return {
// //     grafanaUrl: grafanaUrl.replace(/\/$/, ''),
// //     grafanaAuthHeader: normalizeGrafanaToken(grafanaToken),
// //   };
// // };

// // const grafanaFetch = async (
// //   config: RootConfigService | undefined,
// //   path: string,
// // ): Promise<Response> => {
// //   const { grafanaUrl, grafanaAuthHeader } = getGrafanaSettings(config);

// //   return fetch(`${grafanaUrl}${path}`, {
// //     headers: grafanaAuthHeader
// //       ? {
// //           Authorization: grafanaAuthHeader,
// //         }
// //       : undefined,
// //   });
// // };

// // const flattenPanels = (panels: GrafanaPanel[] = []): GrafanaPanel[] =>
// //   panels.flatMap(panel => [
// //     panel,
// //     ...(panel.panels ? flattenPanels(panel.panels) : []),
// //   ]);

// // const normalizeTitle = (value: string | undefined) =>
// //   value
// //     ?.replace(/[^\p{L}\p{N}]+/gu, ' ')
// //     .trim()
// //     .toLowerCase();

// // const panelTitleMatches = (actual: string | undefined, expected: string) => {
// //   const normalizedActual = normalizeTitle(actual);
// //   const normalizedExpected = normalizeTitle(expected);

// //   return (
// //     normalizedActual === normalizedExpected ||
// //     Boolean(
// //       normalizedExpected && normalizedActual?.includes(normalizedExpected),
// //     )
// //   );
// // };

// // const dashboardTitleMatches = (actual: string | undefined, expected: string) =>
// //   normalizeTitle(actual) === normalizeTitle(expected);

// // const slugFromDashboardUrl = (url: string | undefined, uid: string) => {
// //   const match = url?.match(new RegExp(`/d/${uid}/([^/?#]+)`));
// //   return match?.[1] ?? 'dashboard';
// // };

// // export async function createRouter(options: RouterOptions) {
// //   const router = express.Router();
// //   router.use(express.json());

// //   router.post('/todos', async (req, res, next) => {
// //     try {
// //       const credentials = await options.httpAuth.credentials(req, {
// //         allow: ['user'],
// //       });
// //       const item = await options.todoList.createTodo(
// //         {
// //           title: req.body.title,
// //           entityRef: req.body.entityRef,
// //         },
// //         {
// //           credentials:
// //             credentials as BackstageCredentials<BackstageUserPrincipal>,
// //         },
// //       );

// //       res.status(201).json(item satisfies TodoItem);
// //     } catch (e) {
// //       next(e);
// //     }
// //   });

// //   router.get('/todos', async (_req, res, next) => {
// //     try {
// //       res.json(await options.todoList.listTodos());
// //     } catch (e) {
// //       next(e);
// //     }
// //   });

// //   router.get('/todos/:id', async (req, res, next) => {
// //     try {
// //       res.json(await options.todoList.getTodo({ id: req.params.id }));
// //     } catch (e) {
// //       next(e);
// //     }
// //   });

// //   router.get('/grafana/panel-url', async (req, res, next) => {
// //     try {
// //       const dashboardTitle = String(req.query.dashboardTitle ?? '');
// //       const panelTitle = String(req.query.panelTitle ?? '');

// //       if (!dashboardTitle || !panelTitle) {
// //         throw new InputError('dashboardTitle and panelTitle are required');
// //       }

// //       const searchParams = new URLSearchParams({
// //         query: dashboardTitle,
// //         type: 'dash-db',
// //         limit: '100',
// //       });
// //       const searchResponse = await grafanaFetch(
// //         options.config,
// //         `/api/search?${searchParams}`,
// //       );

// //       if (!searchResponse.ok) {
// //         throw new Error(
// //           `Grafana dashboard search failed: ${searchResponse.status} ${searchResponse.statusText}`,
// //         );
// //       }

// //       const searchResults = (await searchResponse.json()) as GrafanaSearchResult[];
// //       const dashboard =
// //         searchResults.find(result =>
// //           dashboardTitleMatches(result.title, dashboardTitle),
// //         ) ??
// //         searchResults.find(result =>
// //           result.title?.toLowerCase().includes(dashboardTitle.toLowerCase()),
// //         );

// //       if (!dashboard?.uid) {
// //         throw new NotFoundError(`Grafana dashboard '${dashboardTitle}' not found`);
// //       }

// //       const dashboardResponse = await grafanaFetch(
// //         options.config,
// //         `/api/dashboards/uid/${encodeURIComponent(dashboard.uid)}`,
// //       );

// //       if (!dashboardResponse.ok) {
// //         throw new Error(
// //           `Grafana dashboard fetch failed: ${dashboardResponse.status} ${dashboardResponse.statusText}`,
// //         );
// //       }

// //       const dashboardJson =
// //         (await dashboardResponse.json()) as GrafanaDashboardResponse;
// //       const panel = flattenPanels(dashboardJson.dashboard?.panels).find(item =>
// //         panelTitleMatches(item.title, panelTitle),
// //       );

// //       if (!panel?.id) {
// //         throw new NotFoundError(
// //           `Grafana panel '${panelTitle}' not found in dashboard '${dashboardTitle}'`,
// //         );
// //       }

// //       const { grafanaUrl } = getGrafanaSettings(options.config);
// //       const dashboardPath = dashboardJson.meta?.url ?? dashboard.url;
// //       const slug = slugFromDashboardUrl(dashboardPath, dashboard.uid);
// //       const panelParams = new URLSearchParams({
// //         orgId: '1',
// //         panelId: String(panel.id),
// //         from: 'now-1h',
// //         to: 'now',
// //         refresh: '10s',
// //         theme: 'light',
// //       });
// //       const dashboardUrl = dashboardPath
// //         ? `${grafanaUrl}${dashboardPath}`
// //         : `${grafanaUrl}/d/${dashboard.uid}/${slug}`;

// //       res.json({
// //         dashboardTitle: dashboardJson.dashboard?.title ?? dashboard.title,
// //         panelTitle: panel.title,
// //         panelId: panel.id,
// //         dashboardUrl,
// //         url: `${grafanaUrl}/d-solo/${dashboard.uid}/${slug}?${panelParams}`,
// //       });
// //     } catch (e) {
// //       next(e);
// //     }
// //   });

// //   // AWS Inspector2 findings
// //   router.get('/aws/findings', async (_req, res, next) => {
// //     try {
// //       const region = process.env.AWS_REGION || 'us-east-1';
// //       const client = new Inspector2Client({ region });
// //       const cmd = new ListFindingsCommand({});
// //       const data = await client.send(cmd);
// //       res.json(data);
// //     } catch (e) {
// //       next(e);
// //     }
// //   });

// //   return router;
// // }

// // export default createRouter;
// import express from 'express';
// import { Inspector2Client, ListFindingsCommand } from '@aws-sdk/client-inspector2';
// import type {
//   HttpAuthService,
//   RootConfigService,
// } from '@backstage/backend-plugin-api';
// import { InputError, NotFoundError } from '@backstage/errors';

// type RouterOptions = {
//   config?: RootConfigService;
//   httpAuth: HttpAuthService;
//   todoList: any;
// };

// type GrafanaSearchResult = {
//   uid?: string;
//   title?: string;
//   type?: string;
//   url?: string;
// };

// type GrafanaPanel = {
//   id?: number;
//   title?: string;
//   panels?: GrafanaPanel[];
// };

// type GrafanaDashboardResponse = {
//   dashboard?: {
//     title?: string;
//     panels?: GrafanaPanel[];
//   };
//   meta?: {
//     url?: string;
//   };
// };

// const normalizeGrafanaToken = (token?: string) => {
//   if (!token || token.includes('${')) return undefined;
//   return token.toLowerCase().startsWith('bearer ')
//     ? token
//     : `Bearer ${token}`;
// };

// const isResolvedConfigValue = (value: string | undefined): value is string =>
//   Boolean(value && !value.includes('${'));

// const getOptionalConfigString = (
//   config: RootConfigService | undefined,
//   path: string,
// ) => {
//   try {
//     return config?.getOptionalString(path);
//   } catch {
//     return undefined;
//   }
// };

// const getGrafanaTokenFromConfig = (config?: RootConfigService) => {
//   const directToken =
//     getOptionalConfigString(config, 'grafana.token') ??
//     getOptionalConfigString(config, 'grafana.apiKey');

//   if (isResolvedConfigValue(directToken)) {
//     return directToken;
//   }

//   try {
//     const integrations = config?.getOptionalConfigArray('integrations.grafana');
//     const integrationToken = integrations
//       ?.map(integration => integration.getOptionalString('token'))
//       .find(isResolvedConfigValue);

//     if (integrationToken) {
//       return integrationToken;
//     }
//   } catch {
//     // Ignore malformed optional config and fall back to proxy headers below.
//   }

//   try {
//     const proxy = config?.getOptionalConfig('proxy');
//     const grafanaProxyKey = proxy
//       ?.keys()
//       .find(key => key.toLowerCase().includes('grafana'));
//     const grafanaProxy = grafanaProxyKey
//       ? proxy?.getOptionalConfig(grafanaProxyKey)
//       : undefined;

//     const proxyToken = grafanaProxy?.getOptionalString('headers.Authorization');
//     return isResolvedConfigValue(proxyToken) ? proxyToken : undefined;
//   } catch {
//     return undefined;
//   }
// };

// const getGrafanaSettings = (config?: RootConfigService) => {
//   const grafanaUrl =
//     process.env.GRAFANA_URL ?? config?.getOptionalString('grafana.domain');

//   const grafanaToken =
//     process.env.GRAFANA_API_KEY ??
//     process.env.GRAFANA_TOKEN ??
//     getGrafanaTokenFromConfig(config);

//   if (!grafanaUrl) {
//     throw new InputError('Grafana domain is not configured');
//   }

//   return {
//     grafanaUrl: grafanaUrl.replace(/\/$/, ''),
//     grafanaAuthHeader: normalizeGrafanaToken(grafanaToken),
//   };
// };

// const grafanaFetch = async (
//   config: RootConfigService | undefined,
//   path: string,
// ): Promise<Response> => {
//   const { grafanaUrl, grafanaAuthHeader } = getGrafanaSettings(config);

//   return fetch(`${grafanaUrl}${path}`, {
//     headers: grafanaAuthHeader
//       ? {
//           Authorization: grafanaAuthHeader,
//         }
//       : undefined,
//     redirect: 'manual',
//   });
// };

// const flattenPanels = (panels: GrafanaPanel[] = []): GrafanaPanel[] =>
//   panels.flatMap(p => [p, ...(p.panels ? flattenPanels(p.panels) : [])]);

// const normalizeTitle = (v?: string) =>
//   v?.replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLowerCase();

// const panelTitleMatches = (a?: string, b?: string) => {
//   const A = normalizeTitle(a);
//   const B = normalizeTitle(b);

//   if (!A || !B) return false;

//   return A === B || A.includes(B) || B.includes(A);
// };

// const dashboardTitleMatches = (a?: string, b?: string) =>
//   normalizeTitle(a) === normalizeTitle(b);

// const slugFromDashboardUrl = (url: string | undefined, uid: string) => {
//   const match = url?.match(new RegExp(`/d/${uid}/([^/?#]+)`));
//   return match?.[1] ?? 'dashboard';
// };

// const copyQueryParams = (
//   source: express.Request['query'],
//   keys: string[],
// ) => {
//   const params = new URLSearchParams();

//   for (const key of keys) {
//     const value = source[key];
//     if (typeof value === 'string') {
//       params.set(key, value);
//     }
//   }

//   return params;
// };

// export async function createRouter(options: RouterOptions) {
//   const router = express.Router();
//   router.use(express.json());

//   router.get('/grafana/panel-url', async (req, res, next) => {
//     try {
//       const dashboardTitle = String(req.query.dashboardTitle ?? '');
//       const panelTitle = String(req.query.panelTitle ?? '');

//       if (!dashboardTitle || !panelTitle) {
//         throw new InputError('dashboardTitle and panelTitle are required');
//       }

//       const searchResponse = await grafanaFetch(
//         options.config,
//         `/api/search?query=${encodeURIComponent(dashboardTitle)}&type=dash-db&limit=100`,
//       );

//       if (!searchResponse.ok) {
//         throw new Error(`Grafana search failed ${searchResponse.status}`);
//       }

//       const searchResults =
//         (await searchResponse.json()) as GrafanaSearchResult[];

//       const dashboard =
//         searchResults.find(r =>
//           r.type === 'dash-db' &&
//           dashboardTitleMatches(r.title, dashboardTitle),
//         ) ??
//         searchResults.find(r =>
//           r.type === 'dash-db' &&
//           r.title?.toLowerCase().includes(dashboardTitle.toLowerCase()),
//         );

//       if (!dashboard?.uid) {
//         throw new NotFoundError('Dashboard not found');
//       }

//       const dashRes = await grafanaFetch(
//         options.config,
//         `/api/dashboards/uid/${encodeURIComponent(dashboard.uid)}`,
//       );

//       if (!dashRes.ok) {
//         throw new Error(`Grafana dashboard fetch failed ${dashRes.status}`);
//       }

//       const dashJson = (await dashRes.json()) as GrafanaDashboardResponse;

//       const panel = flattenPanels(dashJson.dashboard?.panels).find(p =>
//         panelTitleMatches(p.title, panelTitle),
//       );

//       if (!panel?.id) {
//         throw new NotFoundError('Panel not found');
//       }

//       const { grafanaUrl } = getGrafanaSettings(options.config);
//       const dashboardPath = dashJson.meta?.url ?? dashboard.url;
//       const slug = slugFromDashboardUrl(dashboardPath, dashboard.uid);
//       const panelParams = new URLSearchParams({
//         orgId: '1',
//         panelId: String(panel.id),
//         from: 'now-1h',
//         to: 'now',
//         refresh: '10s',
//         theme: 'light',
//       });
//       const dashboardUrl = dashboardPath
//         ? `${grafanaUrl}${dashboardPath}`
//         : `${grafanaUrl}/d/${dashboard.uid}/${slug}`;
//       const renderParams = new URLSearchParams(panelParams);
//       renderParams.set('width', '1200');
//       renderParams.set(
//         'height',
//         typeof req.query.renderHeight === 'string'
//           ? req.query.renderHeight
//           : '600',
//       );

//       res.json({
//         dashboardTitle: dashJson.dashboard?.title ?? dashboard.title,
//         panelTitle: panel.title,
//         panelId: panel.id,
//         dashboardUrl,
//         url: `${grafanaUrl}/d-solo/${dashboard.uid}/${slug}?${panelParams}`,
//         renderUrl: `/api/dashboard-plugin/grafana/render/d-solo/${encodeURIComponent(
//           dashboard.uid,
//         )}/${encodeURIComponent(slug)}?${renderParams}`,
//       });
//     } catch (e) {
//       next(e);
//     }
//   });

//   router.get('/grafana/render/d-solo/:uid/:slug', async (req, res, next) => {
//     try {
//       const { uid, slug } = req.params;
//       const params = copyQueryParams(req.query, [
//         'orgId',
//         'panelId',
//         'from',
//         'to',
//         'theme',
//         'width',
//         'height',
//         'tz',
//       ]);

//       if (!params.get('panelId')) {
//         throw new InputError('panelId is required');
//       }

//       const renderResponse = await grafanaFetch(
//         options.config,
//         `/render/d-solo/${encodeURIComponent(uid)}/${encodeURIComponent(
//           slug,
//         )}?${params}`,
//       );

//       if (
//         renderResponse.status >= 300 &&
//         renderResponse.status < 400 &&
//         renderResponse.headers.get('location')
//       ) {
//         throw new Error('Grafana render redirected to a login page');
//       }

//       if (!renderResponse.ok) {
//         throw new Error(`Grafana render failed ${renderResponse.status}`);
//       }

//       const contentType = renderResponse.headers.get('content-type');
//       if (!contentType?.toLowerCase().startsWith('image/')) {
//         throw new Error(
//           `Grafana render returned ${contentType ?? 'unknown content type'}`,
//         );
//       }

//       if (contentType) {
//         res.setHeader('content-type', contentType);
//       }
//       res.setHeader('cache-control', 'no-store');
//       res.send(Buffer.from(await renderResponse.arrayBuffer()));
//     } catch (e) {
//       next(e);
//     }
//   });

//   router.get('/aws/findings', async (_req, res, next) => {
//     try {
//       const client = new Inspector2Client({
//         region: process.env.AWS_REGION || 'us-east-1',
//       });

//       const data = await client.send(new ListFindingsCommand({}));
//       res.json(data);
//     } catch (e) {
//       next(e);
//     }
//   });

//   return router;
// }

// export default createRouter;


import express, { Router } from 'express';
import type { BackendFeature } from '@backstage/backend-plugin-api';

export async function createRouter(): Promise<Router> {
  const router = express.Router();

  router.get('/grafana/panel-url', async (req, res) => {
    try {
      const { dashboardTitle, panelTitle } = req.query;

      if (!dashboardTitle || !panelTitle) {
        return res.status(400).json({
          error: 'Missing dashboardTitle or panelTitle',
        });
      }

      // Return proxy URLs (NOT direct Grafana URLs)
      const dashboardUid = dashboardTitle
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-');

      const panelUrl = `/api/proxy/grafana/d-solo/${dashboardUid}?panelTitle=${encodeURIComponent(
        String(panelTitle),
      )}`;

      res.json({
        url: panelUrl, // ✅ Points to Backstage proxy, NOT direct Grafana
        dashboardUrl: `/api/proxy/grafana/d/${dashboardUid}`,
        panelId: 0,
      });
    } catch (error) {
      res.status(500).json({ error: String(error) });
    }
  });

  router.get('/aws/findings', async (_req, res) => {
    try {
      res.json({ findings: [] }); // placeholder
    } catch (error) {
      res.status(500).json({ error: String(error) });
    }
  });

  return router;
}
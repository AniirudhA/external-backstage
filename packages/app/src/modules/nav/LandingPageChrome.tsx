import type { ReactNode } from 'react';
import { AppRootWrapperBlueprint } from '@backstage/plugin-app-react';
import { useLocation } from 'react-router-dom';

const landingPageChromeStyles = `
  [class*="BackstageSidebarPage-root"] {
    padding-left: 0 !important;
    padding-bottom: 0 !important;
  }

  nav[aria-label="sidebar nav"],
  [data-testid="sidebar-root"] {
    display: none !important;
  }
`;

const LandingPageChrome = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const hideSidebar =
    location.pathname === '/request' ||
    location.pathname === '/signin' ||
    location.pathname === '/signup';

  return (
    <>
      {hideSidebar && <style>{landingPageChromeStyles}</style>}
      {children}
    </>
  );
};

export const LandingPageChromeWrapper = AppRootWrapperBlueprint.make({
  params: {
    component: LandingPageChrome,
  },
});

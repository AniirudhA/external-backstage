import React from 'react';
import { FlatRoutes } from '@backstage/core-app-api';
import { Route } from 'react-router';
import Dashboard from './components/dashboard/Dashboard';

const routes = (
  <FlatRoutes>
    <Route path="/" element={<Dashboard />} />
    {/* Add other routes here if needed */}
  </FlatRoutes>
);

export default routes;

import { RootRoute, Route, Router } from '@tanstack/react-router';
import { Layout } from './routes/Layout';
import { CharacterList } from './routes/CharacterList';
import { CharacterDetails } from './routes/CharacterDetails';
export const rootRoute = new RootRoute({
  component: Layout,
});

export const characterListRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CharacterList,
});

export const characterDetailsRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/character/:id',
  component: CharacterDetails,
});

export const router = new Router({
  routeTree: rootRoute.addChildren([
    characterListRoute,
    characterDetailsRoute,
  ]),
});

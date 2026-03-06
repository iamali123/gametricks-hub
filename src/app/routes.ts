import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import PlatformGames from './pages/PlatformGames';
import GameDetails from './pages/GameDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/platform/:platformId',
    Component: PlatformGames,
  },
  {
    path: '/game/:gameId',
    Component: GameDetails,
  },
]);

import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  // Alle andere pagina's (Courses, Deadlines, Studietijd, Inbox, Profiel) zijn nog in opbouw
  route('*', 'routes/placeholder.tsx'),
] satisfies RouteConfig

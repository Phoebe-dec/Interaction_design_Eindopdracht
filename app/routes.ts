import { type RouteConfig, index, layout, route } from '@react-router/dev/routes'

export default [
  // Gedeelde layout: de planner-state blijft bewaard als je van pagina wisselt
  layout('routes/app-layout.tsx', [
    index('routes/home.tsx'),
    route('courses', 'routes/courses.tsx'),
    route('courses/:slug', 'routes/course.tsx'),
    route('courses/:slug/modules/:week', 'routes/module.tsx'),
    route('studietijd', 'routes/studietijd.tsx'),
    route('inbox', 'routes/inbox.tsx'),
    route('profiel', 'routes/profiel.tsx'),
    route('profiel/scores', 'routes/scores.tsx'),
    route('*', 'routes/placeholder.tsx'),
  ]),
] satisfies RouteConfig

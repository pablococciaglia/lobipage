import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blog } from './blog/blog';
import { AboutMe } from './about-me/about-me';
import { Services } from './services/services';
import { Faq } from './faq/faq';
import { Contact } from './contact/contact';
import { MyTeam } from './my-team/my-team';
import { RoutesPaths } from '../interfaces/routes.interface';
import { Layout } from './layout/layout';

const pagesRoutes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: RoutesPaths.HOME,
        component: Home,
        title: 'Psicología para personas neurodivergentes | PsicoValGodoy',
      },
      {
        path: RoutesPaths.BLOG,
        component: Blog,
        title: 'Blog de neurodivergencias y salud mental | PsicoValGodoy',
      },
      {
        path: RoutesPaths.ABOUT_ME,
        component: AboutMe,
        title: 'Sobre mí | PsicoValGodoy',
      },
      {
        path: RoutesPaths.MY_TEAM,
        component: MyTeam,
        title: 'Equipo de profesionales | PsicoValGodoy',
      },
      {
        path: RoutesPaths.SERVICES,
        component: Services,
        title: 'Psicología para TEA, TDAH y AACC | PsicoValGodoy',
      },
      {
        path: RoutesPaths.FAQ,
        component: Faq,
        title: 'Preguntas frecuentes sobre psicología | PsicoValGodoy',
      },
      {
        path: RoutesPaths.CONTACT,
        component: Contact,
        title: 'Contacto | PsicoValGodoy',
      },
    ],
  },
];

export default pagesRoutes;

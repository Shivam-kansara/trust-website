import { Routes } from '@angular/router';

import { Home } from './pages/home/home';

import { Temple } from './pages/temple/temple';

import { Contact } from './pages/contact/contact';

import { About } from './pages/about/about';

import { Events } from './pages/events/events';


import { ChhandMandal } from './pages/about/chhand-mandal/chhand-mandal';

import { Mahilamandal } from './pages/about/mahilamandal/mahilamandal';

import { BhajanMandal } from './pages/about/bhajan-mandal/bhajan-mandal';

export const routes: Routes = [

{path: '',component: Home},

{path: 'temple',component: Temple},

{ path: 'contact', component: Contact },

{ path: 'about', component: About },

{ path: 'events', component: Events },

{ path: 'about/chhand-mandal', component: ChhandMandal },

  { path: 'about/mahilamandal', component: Mahilamandal },

  { path: 'about/bhajan-mandal', component: BhajanMandal }

];

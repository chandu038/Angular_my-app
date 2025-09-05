import { Routes } from '@angular/router';
import { Hello } from './hello/hello';
import { Jobs } from './jobs/jobs';
import { Internships } from './internships/internships';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';
export const routes: Routes = [
  { path: 'home', component: Hello },
  {path:'jobs',component:Jobs},
  {path:'internships',component:Internships},
  {path:'contact',component:Contact},
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path:'**', component:Notfound}
];

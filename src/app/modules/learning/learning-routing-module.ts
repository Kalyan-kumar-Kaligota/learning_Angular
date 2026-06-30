import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Learning } from './learning/learning';

const routes: Routes = [
  {
    path: '',
    component: Learning,
    children: []
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LearningRoutingModule { }

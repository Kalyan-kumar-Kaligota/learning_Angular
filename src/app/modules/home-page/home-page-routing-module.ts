import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { SignUp } from './sign-up/sign-up';
import { SignIn } from './sign-in/sign-in';

const routes: Routes = [
  {
      path: '',
      component: Home,
      children: []
  },
  {
    path: 'signin',
    component: SignIn,
    children: []
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule { }

import { NgModule } from '@angular/core';

import { CommonModule } from '@angular/common';
import { VendorsModule } from 'vendors/src/lib/vendors.module';

import { HomePageRoutingModule } from './home-page-routing-module';
import { Home } from './home/home';
import { SignUp } from './sign-up/sign-up';
import { MatDrawerContainer } from '@angular/material/sidenav';
import { SignIn } from './sign-in/sign-in';


@NgModule({
  declarations: [
    Home,
    SignUp,
    SignIn
  ],
  imports: [
    CommonModule,
    VendorsModule,
    HomePageRoutingModule,
    MatDrawerContainer
  ],
  exports: [
    Home,
    SignUp,
    SignIn
  ]
})
export class HomePageModule { }

import { NgzorroModule } from './ngzorro/ngzorro-module';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withInterceptors, withJsonpSupport } from '@angular/common/http';
import { SafePipe } from 'safe-pipe'
import { NgxSliderModule } from '@angular-slider/ngx-slider';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { MaterialModule } from './material/material-module';



var importsAndExports = [
  CommonModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,
  MaterialModule,
  NgzorroModule,
  SafePipe,
  NgxSliderModule,
  CarouselModule,
  NgxSkeletonLoaderModule
]


@NgModule({
  declarations: [],
  imports: [
    ...importsAndExports,
  ],
  exports: [
    ...importsAndExports
  ],
  providers: [
    provideHttpClient(withInterceptors([]), withJsonpSupport()),
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class VendorsModule { }

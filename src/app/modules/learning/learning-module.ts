import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LearningRoutingModule } from './learning-routing-module';
import { Learning } from './learning/learning';
import { MatDrawerContainer } from "@angular/material/sidenav";
import { QrCodeNgZorro } from './learning/qr-code-ng-zorro/qr-code-ng-zorro';
import { VendorsModule } from 'vendors/src/lib/vendors.module';


@NgModule({
  declarations: [
    Learning,
    QrCodeNgZorro
  ],
  imports: [
    CommonModule,
    VendorsModule,
    LearningRoutingModule,
    MatDrawerContainer
],
  exports: [
    Learning
  ]
})
export class LearningModule { }

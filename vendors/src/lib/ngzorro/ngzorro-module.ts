import { NgModule } from '@angular/core';
import { NzQRCodeModule } from 'ng-zorro-antd/qr-code';
import { NzWatermarkModule } from 'ng-zorro-antd/watermark';

const importsAndExports = [
  NzQRCodeModule,
  NzWatermarkModule
]

@NgModule({
  declarations: [],
  imports: [ importsAndExports ],
  exports: [ importsAndExports ]
})
export class NgzorroModule { }

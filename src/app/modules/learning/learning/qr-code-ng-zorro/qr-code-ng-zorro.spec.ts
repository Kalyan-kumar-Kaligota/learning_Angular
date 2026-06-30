import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QrCodeNgZorro } from './qr-code-ng-zorro';

describe('QrCodeNgZorro', () => {
  let component: QrCodeNgZorro;
  let fixture: ComponentFixture<QrCodeNgZorro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QrCodeNgZorro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrCodeNgZorro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-learning',
  standalone: false,
  templateUrl: './learning.html',
  styleUrl: './learning.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Learning {

  qrcodeCount = signal<number>(10);

  qrCode = computed(() => {
    return Array.from({ length: this.qrcodeCount() }, (_, i) => i);
  })

}

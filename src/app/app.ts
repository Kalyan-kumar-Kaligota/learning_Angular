import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('learning_Angular');

  router = inject(Router);

  ngOnInit() {
    console.log('App Component Initialized');
     this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(event => {
      const scrollableElements = document.querySelectorAll('.lg-scrollbar-grey');
      scrollableElements.forEach((element) => {
        (element as HTMLElement).scrollTop = 0;
      });
    });
  }
}

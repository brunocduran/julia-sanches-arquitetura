import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {
  constructor() {
    // Compensa o menu fixo ao rolar até uma seção (#residencial, #contato...).
    inject(ViewportScroller).setOffset([0, 90]);
  }
}

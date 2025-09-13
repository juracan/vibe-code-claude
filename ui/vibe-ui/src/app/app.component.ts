// path: vibe-demo/ui/vibe-ui/src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { VibeListComponent } from './components/vibe-list/vibe-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, VibeListComponent],
  template: `
    <div class="app-container">
      <app-vibe-list></app-vibe-list>
    </div>
  `,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'vibe-ui';
}
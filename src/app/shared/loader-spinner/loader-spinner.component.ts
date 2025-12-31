import { AsyncPipe, CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { LoaderService } from "../loader.service";

@Component({
  selector: 'app-loader-spinner',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  template: `
    <div *ngIf="loader.loading$ | async" class="overlay">
      <div class="spinner"></div>
    </div>
  `,
  styles: [`
      .overlay {
        position: fixed,
        top: 0; left: 0;
        width: 100vw; height: 100vh;
        background: rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999;
      }
      .spinner {
        width: 50px; height: 50px;
        border: 6px solid #F3F3F3;
        border-top: 6px solid #3498db;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `]
})
export class LoaderSpinnerComponent {
  constructor(public loader: LoaderService) {}
}
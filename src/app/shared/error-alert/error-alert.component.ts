import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
  selector: 'app-error-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="message" class="alert">
      {{ message }}
    </div>
  `,
  styles: [`
      .alert {
        background-color: #f33446;
        color: white;
        padding: 10px;
        margin-top: 10px;
        border-radius: 5px;
      }
    `]
})
export class ErrorAlertComponent {
  @Input() message : string = '';
}
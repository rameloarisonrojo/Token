import { Component } from "@angular/core";
import { Router, RouterOutlet } from "@angular/router";
import { routeAnimations } from "./shared/animations/route-animations";
import { CommonModule } from "@angular/common";
import { AuthService } from "./auth/auth.service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [routeAnimations]
})
export class AppComponent {
  constructor(
    public auth: AuthService,
    public router: Router
  ) {}

// prepareRoute(outlet: RouterOutlet) {
//   return outlet?.activatedRouteData?.['animation'] || 'default';
// }

//   logout() {
//     this.auth.logout();
//     this.router.navigate(['/login']);
//   }
}
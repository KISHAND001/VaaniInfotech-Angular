import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
 selector:'app-root', standalone:true, imports:[RouterOutlet,RouterLink,RouterLinkActive],
 templateUrl:'./app.component.html'
})
export class AppComponent {
 year = new Date().getFullYear();
 menuOpen = false;

 toggleMenu() { this.menuOpen = !this.menuOpen; }
 closeMenu() { this.menuOpen = false; }
}

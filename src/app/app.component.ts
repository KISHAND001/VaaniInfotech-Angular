import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
 selector:'app-root', standalone:true, imports:[RouterOutlet,RouterLink,RouterLinkActive],
 templateUrl:'./app.component.html'
})
export class AppComponent {
 year = new Date().getFullYear();
 menuOpen = false;
 openMenu: 'products' | 'services' | null = null;
 dropdownDismissed = false;
 productCategories = ['Point of Sale', 'Printers', 'Barcode Scanners', 'Kiosk Systems', 'Labels & Rolls', 'GPS Systems', 'RFID & Card Readers'];
 serviceCategories = ['Business & IT Solutions', 'Power Sector Services', 'Web Development'];

 toggleMenu() {
  this.menuOpen = !this.menuOpen;
  if (!this.menuOpen) this.closeMenu();
  else this.dropdownDismissed = false;
 }
 toggleMenuSection(menu: 'products' | 'services') {
  this.dropdownDismissed = false;
  this.openMenu = this.openMenu === menu ? null : menu;
 }
 resetDropdownDismissal() {
  this.dropdownDismissed = false;
 }
 closeMenu() {
  this.menuOpen = false;
  this.openMenu = null;
  this.dropdownDismissed = true;
 }
}

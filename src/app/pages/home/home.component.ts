import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  categories = [
    { name: 'Point of Sale', icon: 'bi-display', desc: 'POS terminals and billing systems' },
    { name: 'Printers', icon: 'bi-printer', desc: 'Thermal and barcode printers' },
    { name: 'Barcode Scanners', icon: 'bi-upc-scan', desc: '1D, 2D and wireless scanners' },
    { name: 'Kiosk Systems', icon: 'bi-tablet', desc: 'Interactive self-service kiosks' },
    { name: 'Labels & Rolls', icon: 'bi-tags', desc: 'Thermal rolls and barcode labels' },
    { name: 'GPS Systems', icon: 'bi-geo-alt', desc: 'Tracking and navigation devices' }
  ];
  homeServices = [
    { title: 'ERP & Accounting', icon: 'bi-graph-up-arrow', desc: 'Sales, purchase, inventory and accounts in one system.' },
    { title: 'POS Billing Software', icon: 'bi-cart-check', desc: 'Fast and reliable billing for retail counters.' },
    { title: 'Restaurant & Hotel Management', icon: 'bi-cup-hot', desc: 'Tools for restaurants, hotels, salons and spas.' },
    { title: 'Web Development', icon: 'bi-code-slash', desc: 'Responsive websites and custom web applications.' },
    { title: 'Power Sector Services', icon: 'bi-lightning-charge', desc: 'Utility, metering and power-sector support.' },
    { title: 'Digital Marketing', icon: 'bi-megaphone', desc: 'Digital visibility and marketing assistance.' }
  ];
}

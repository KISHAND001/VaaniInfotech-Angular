import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  heroSlides = [
    {
      eyebrow: 'SMART SOLUTIONS FOR SMART BUSINESSES',
      title: 'Technology that moves your business forward.',
      description: 'Power your operations with dependable POS systems, business software, hardware and digital solutions from Vaani Infotech.',
      image: '/assets/template/img/carousel-1.jpg',
      mobileImage: '/assets/template/img/about-2.jpg'
    },
    {
      eyebrow: 'SOFTWARE + HARDWARE',
      title: 'Reliable technology for everyday business.',
      description: 'Explore business devices, connected software and support built around the way your business works.',
      image: '/assets/template/img/carousel-2.jpg',
      mobileImage: '/assets/template/img/about-1.jpg'
    }
  ];
  activeHeroSlide = 0;

  categories = [
    { name: 'Point of Sale', icon: 'bi-display', desc: 'POS terminals and billing systems' },
    { name: 'Printers', icon: 'bi-printer', desc: 'Thermal and barcode printers' },
    { name: 'Barcode Scanners', icon: 'bi-upc-scan', desc: '1D, 2D and wireless scanners' },
    { name: 'Kiosk Systems', icon: 'bi-tablet', desc: 'Interactive self-service kiosks' },
    { name: 'Labels & Rolls', icon: 'bi-tags', desc: 'Thermal rolls and barcode labels' },
    { name: 'GPS Systems', icon: 'bi-geo-alt', desc: 'Tracking and navigation devices' }
  ];
  homeServices = [
    {
      id: 1, category: 'Business & IT Solutions', title: 'ERP & Accounting',
      icon: 'bi-graph-up-arrow', desc: 'Manage sales, purchase, inventory and accounts from one connected system.'
    },
    {
      id: 2, category: 'Business & IT Solutions', title: 'POS Billing Software & Business Automation',
      icon: 'bi-cart-check', desc: 'Fast, reliable billing and workflow automation for retail counters.'
    },
    {
      id: 3, category: 'Business & IT Solutions', title: 'Restaurant & Hotel Management',
      icon: 'bi-cup-hot', desc: 'Purpose-built tools for restaurants, saloons, spas and hotels.'
    },
    {
      id: 18, category: 'Web Development', title: 'Web & App Development',
      icon: 'bi-code-slash', desc: 'Custom websites and mobile apps that connect with your customers.'
    },
    {
      category: 'Power Sector Services', title: 'Power Sector Services',
      icon: 'bi-lightning-charge', desc: 'Legal, metering, AMI and utility services for the power sector.'
    }
  ];

  showHeroSlide(index: number) {
    this.activeHeroSlide = index;
  }

  previousHeroSlide() {
    this.activeHeroSlide = (this.activeHeroSlide + this.heroSlides.length - 1) % this.heroSlides.length;
  }

  nextHeroSlide() {
    this.activeHeroSlide = (this.activeHeroSlide + 1) % this.heroSlides.length;
  }
}

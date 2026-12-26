import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { ServiceItem } from '../../models/catalog.models';

@Component({ standalone: true, imports: [RouterLink], templateUrl: './services.component.html' })
export class ServicesComponent implements OnInit {
  private api = inject(CatalogService);
  services: ServiceItem[] = [];
  loading = true;
  error = '';

  ngOnInit() {
    this.api.getServices().subscribe({
      next: services => {
        this.services = services;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load services. Please check the API.';
        this.loading = false;
      }
    });
  }
}

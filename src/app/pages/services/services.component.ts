import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { ServiceItem } from '../../models/catalog.models';

@Component({ standalone: true, imports: [RouterLink], templateUrl: './services.component.html' })
export class ServicesComponent implements OnInit {
  private api = inject(CatalogService);
  private route = inject(ActivatedRoute);
  services: ServiceItem[] = [];
  categories = ['All', 'Business & IT Solutions', 'Power Sector Services', 'Web Development'];
  selected = 'All';
  selectedServiceId?: number;
  loading = true;
  error = '';

  ngOnInit() {
    this.route.queryParamMap.subscribe(query => {
      const category = query.get('category');
      this.selected = category && this.categories.includes(category) ? category : 'All';
      const id = Number(query.get('id'));
      this.selectedServiceId = Number.isInteger(id) && id > 0 ? id : undefined;
      this.load();
    });
  }

  filter(category: string) {
    this.selected = category;
    this.selectedServiceId = undefined;
    this.load();
  }

  private load() {
    this.loading = true;
    this.error = '';
    this.api.getServices(this.selected === 'All' ? undefined : this.selected, this.selectedServiceId).subscribe({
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

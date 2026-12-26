import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { Product } from '../../models/catalog.models';

@Component({ standalone: true, imports: [RouterLink], templateUrl: './products.component.html' })
export class ProductsComponent implements OnInit {
  private api = inject(CatalogService);
  private route = inject(ActivatedRoute);
  products: Product[] = [];
  categories = ['All', 'Point of Sale', 'Printers', 'Barcode Scanners', 'Kiosk Systems', 'Labels & Rolls', 'GPS Systems', 'RFID'];
  selected = 'All';
  loading = true;
  error = '';

  ngOnInit() {
    this.route.queryParamMap.subscribe(query => {
      const category = query.get('category');
      this.selected = category && this.categories.includes(category) ? category : 'All';
      this.load();
    });
  }

  filter(category: string) {
    this.selected = category;
    this.load();
  }

  load() {
    this.loading = true;
    this.api.getProducts(this.selected === 'All' ? undefined : this.selected).subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load products. Please check that the .NET API is running.';
        this.loading = false;
      }
    });
  }
}

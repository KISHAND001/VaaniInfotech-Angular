import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { Product } from '../../models/catalog.models';

@Component({ standalone: true, imports: [RouterLink], templateUrl: './products.component.html' })
export class ProductsComponent implements OnInit {
  private api = inject(CatalogService);
  private route = inject(ActivatedRoute);
  products: Product[] = [];
  categories = ['All', 'Point of Sale', 'Printers', 'Barcode Scanners', 'Kiosk Systems', 'Labels & Rolls', 'GPS Systems', 'RFID & Card Readers'];
  brands = ['All brands', 'Sunmi', 'Denvas', 'Gprinter', 'NGX', 'SRK'];
  selected = 'All';
  selectedBrand = 'All brands';
  loading = true;
  error = '';

  ngOnInit() {
    this.route.queryParamMap.subscribe(query => {
      const category = query.get('category');
      this.selected = category && this.categories.includes(category) ? category : 'All';
      const brand = query.get('brand');
      this.selectedBrand = brand && this.brands.includes(brand) ? brand : 'All brands';
      this.load();
    });
  }

  filterCategory(category: string) {
    this.selected = category;
    this.selectedBrand = 'All brands';
    this.load();
  }

  filterBrand(brand: string) {
    this.selectedBrand = brand;
    this.selected = 'All';
    this.load();
  }

  load() {
    this.loading = true;
    this.error = '';
    this.api.getProducts(
      this.selected === 'All' ? undefined : this.selected,
      this.selectedBrand === 'All brands' ? undefined : this.selectedBrand
    ).subscribe({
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

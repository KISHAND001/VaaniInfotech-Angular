import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { Product } from '../../models/catalog.models';

@Component({ standalone: true, imports: [RouterLink], templateUrl: './product-detail.component.html' })
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(CatalogService);
  product?: Product;
  loading = true;
  error = '';

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getProduct(id).subscribe({
      next: product => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.error = 'Product not found or API is unavailable.';
        this.loading = false;
      }
    });
  }
}

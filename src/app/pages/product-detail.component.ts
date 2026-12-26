import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../services/catalog.service';
import { Product } from '../models/catalog.models';
@Component({standalone:true,imports:[RouterLink],template:`<section class="section"><div class="container"><a routerLink="/products" class="back-link"><i class="bi bi-arrow-left"></i> Back to products</a>@if(product){<div class="row align-items-center g-5 mt-2"><div class="col-md-5"><div class="product-detail-visual"><i class="bi" [class]="product.icon"></i></div></div><div class="col-md-7"><span class="eyebrow">{{product.category}}</span><h1>{{product.name}}</h1><p class="lead">{{product.description}}</p><p><b>Brand / Range:</b> {{product.brand}}</p><a class="btn btn-orange mt-3" routerLink="/contact">Enquire about this product</a></div></div>}@else if(error){<div class="alert alert-warning mt-4">{{error}}</div>}@else{<p class="mt-4">Loading product...</p>}</div></section>`})
export class ProductDetailComponent implements OnInit {
 private route=inject(ActivatedRoute); private api=inject(CatalogService); product?:Product; error='';
 ngOnInit(){const id=Number(this.route.snapshot.paramMap.get('id'));this.api.getProduct(id).subscribe({next:p=>this.product=p,error:()=>this.error='Product not found or API is unavailable.'});}
}

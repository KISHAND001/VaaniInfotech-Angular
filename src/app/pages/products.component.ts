import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../services/catalog.service';
import { Product } from '../models/catalog.models';
@Component({standalone:true,imports:[RouterLink],template:`
<section class="page-hero"><div class="container"><span class="eyebrow">PRODUCT CATALOGUE</span><h1>Hardware that works as hard as you do.</h1><p>Explore business devices and peripherals for billing, retail, inventory and operations.</p></div></section>
<section class="section"><div class="container"><div class="filter-row">@for(c of categories;track c){<button class="filter-pill" [class.active]="selected===c" (click)="filter(c)">{{c}}</button>}</div>
@if(loading){<p class="mt-4">Loading products...</p>} @else if(error){<div class="alert alert-warning mt-4">{{error}}</div>} @else {<div class="row g-4 mt-2">@for(p of products;track p.id){<div class="col-sm-6 col-lg-4"><div class="product-card"><div class="product-visual"><i class="bi" [class]="p.icon"></i><span>VAANI INFOTECH</span></div><div class="product-info"><small>{{p.category}} · {{p.brand}}</small><h5>{{p.name}}</h5><p>{{p.description}}</p><a [routerLink]="['/products',p.id]">View details <i class="bi bi-arrow-right"></i></a></div></div></div>}</div>}
</div></section>`})
export class ProductsComponent implements OnInit {
 private api=inject(CatalogService); private route=inject(ActivatedRoute);
 products:Product[]=[]; categories=['All','Point of Sale','Printers','Barcode Scanners','Kiosk Systems','Labels & Rolls','GPS Systems','RFID']; selected='All'; loading=true; error='';
 ngOnInit(){this.route.queryParamMap.subscribe(q=>{const c=q.get('category');this.selected=c&&this.categories.includes(c)?c:'All';this.load();});}
 filter(c:string){this.selected=c;this.load();}
 load(){this.loading=true;this.api.getProducts(this.selected==='All'?undefined:this.selected).subscribe({next:x=>{this.products=x;this.loading=false;},error:()=>{this.error='Unable to load products. Please check that the .NET API is running.';this.loading=false;}});}
}

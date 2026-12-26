import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../services/catalog.service';
import { ServiceItem } from '../models/catalog.models';
@Component({standalone:true,imports:[RouterLink],template:`<section class="page-hero"><div class="container"><span class="eyebrow">WHAT WE DO</span><h1>Services that keep your business moving.</h1><p>Practical technology services for business operations and digital growth.</p></div></section><section class="section"><div class="container">@if(error){<div class="alert alert-warning">{{error}}</div>}<div class="row g-4">@for(s of services;track s.id){<div class="col-md-6 col-lg-4"><div class="service-card service-tall"><span class="icon-box"><i class="bi" [class]="s.icon"></i></span><h5>{{s.title}}</h5><p>{{s.description}}</p><a routerLink="/contact">Discuss your requirement <i class="bi bi-arrow-right"></i></a></div></div>}</div></div></section>`})
export class ServicesComponent implements OnInit {
 private api=inject(CatalogService); services:ServiceItem[]=[]; error='';
 ngOnInit(){this.api.getServices().subscribe({next:x=>this.services=x,error:()=>this.error='Unable to load services. Please check the API.'});}
}

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
 selector:'app-root', standalone:true, imports:[RouterOutlet,RouterLink,RouterLinkActive],
 template:`
 <header class="site-header"><nav class="navbar navbar-expand-lg container py-3">
  <a class="navbar-brand brand" routerLink="/"><span class="brand-mark">V</span><span>Vaani <b>Infotech</b><small>SMART BUSINESS SOLUTIONS</small></span></a>
  <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="nav"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-3">
   <li><a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a></li>
   <li><a class="nav-link" routerLink="/about" routerLinkActive="active">About Us</a></li>
   <li><a class="nav-link" routerLink="/products" routerLinkActive="active">Products</a></li>
   <li><a class="nav-link" routerLink="/services" routerLinkActive="active">Services</a></li>
   <li><a class="nav-link" routerLink="/contact" routerLinkActive="active">Contact</a></li>
   <li><a class="btn btn-orange ms-lg-2" routerLink="/contact">Request a Quote <i class="bi bi-arrow-up-right"></i></a></li>
  </ul></div></nav></header>
  <router-outlet></router-outlet>
  <footer class="footer"><div class="container py-5"><div class="row g-4">
   <div class="col-lg-5"><a class="footer-brand" routerLink="/">Vaani Infotech</a><p class="mt-3">Smart software, reliable hardware and technology services that help businesses work better.</p></div>
   <div class="col-6 col-lg-2"><h6>Quick Links</h6><a routerLink="/about">About Us</a><a routerLink="/products">Products</a><a routerLink="/services">Services</a><a routerLink="/contact">Contact</a></div>
   <div class="col-lg-5"><h6>Get in touch</h6><p>Contact us to discuss products, services and business requirements.</p><a routerLink="/contact">Send an enquiry <i class="bi bi-arrow-right"></i></a></div>
  </div><div class="copyright mt-4 pt-3">© {{year}} Vaani Infotech. All rights reserved.</div></div></footer>`
})
export class AppComponent { year = new Date().getFullYear(); }

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
export const routes: Routes = [
 { path:'', component:HomeComponent, title:'Vaani Infotech | Home' },
 { path:'about', component:AboutComponent, title:'About | Vaani Infotech' },
 { path:'products', component:ProductsComponent, title:'Products | Vaani Infotech' },
 { path:'products/:id', component:ProductDetailComponent, title:'Product Details | Vaani Infotech' },
 { path:'services', component:ServicesComponent, title:'Services | Vaani Infotech' },
 { path:'contact', component:ContactComponent, title:'Contact | Vaani Infotech' },
 { path:'**', redirectTo:'' }
];

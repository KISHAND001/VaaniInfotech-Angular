import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CatalogService } from '../services/catalog.service';
@Component({standalone:true,imports:[CommonModule, ReactiveFormsModule],template:`
<section class="page-hero"><div class="container"><span class="eyebrow">GET IN TOUCH</span><h1>Let's talk about your business.</h1><p>Have a question or need a product demo? Send us a message.</p></div></section>
<section class="section"><div class="container"><div class="row g-5"><div class="col-lg-5"><span class="eyebrow">CONTACT INFORMATION</span><h2>We're here to help.</h2><p class="text-muted">Replace the sample contact details with Vaani Infotech's official details.</p><div class="contact-line"><i class="bi bi-telephone"></i><div><b>Phone</b><span>[Your business phone]</span></div></div><div class="contact-line"><i class="bi bi-envelope"></i><div><b>Email</b><span>[Your business email]</span></div></div><div class="contact-line"><i class="bi bi-geo-alt"></i><div><b>Address</b><span>[Your business address]</span></div></div></div>
<div class="col-lg-7"><div class="form-card"><h3>Send us an enquiry</h3>@if(success){<div class="alert alert-success">{{success}}</div>}@if(error){<div class="alert alert-danger">{{error}}</div>}
<form [formGroup]="form" (ngSubmit)="submit()"><div class="row g-3">
<div class="col-md-6"><label>Full name</label><input class="form-control" formControlName="fullName" placeholder="Your name"><small class="text-danger" *ngIf="invalid('fullName')">Please enter your name.</small></div>
<div class="col-md-6"><label>Email</label><input class="form-control" formControlName="email" placeholder="name@example.com"><small class="text-danger" *ngIf="invalid('email')">Enter a valid email.</small></div>
<div class="col-md-6"><label>Phone number</label><input class="form-control" formControlName="phone" placeholder="Your phone number"></div>
<div class="col-md-6"><label>Subject</label><input class="form-control" formControlName="subject" placeholder="How can we help?"><small class="text-danger" *ngIf="invalid('subject')">Subject is required.</small></div>
<div class="col-12"><label>Message</label><textarea class="form-control" rows="5" formControlName="message" placeholder="Write your message..."></textarea><small class="text-danger" *ngIf="invalid('message')">Please enter a message.</small></div>
<div class="col-12"><button class="btn btn-orange btn-lg" type="submit" [disabled]="sending">{{sending?'Sending...':'Send Message'}} <i class="bi bi-arrow-right"></i></button></div>
</div></form></div></div></div></div></section>`,
styles:[]})
export class ContactComponent {
 private fb=inject(FormBuilder); private api=inject(CatalogService);
 form=this.fb.group({fullName:['',[Validators.required,Validators.maxLength(100)]],email:['',[Validators.required,Validators.email]],phone:[''],subject:['',[Validators.required,Validators.maxLength(150)]],message:['',[Validators.required,Validators.maxLength(2000)]]});
 success='';error='';sending=false;
 invalid(name:string){const c=this.form.get(name);return !!c&&c.invalid&&(c.touched||c.dirty);}
 submit(){this.success='';this.error='';if(this.form.invalid){this.form.markAllAsTouched();return;}this.sending=true;this.api.sendContact(this.form.getRawValue() as any).subscribe({next:r=>{this.success=r.message;this.form.reset();this.sending=false;},error:()=>{this.error='Unable to send your enquiry. Please try again.';this.sending=false;}});}
}

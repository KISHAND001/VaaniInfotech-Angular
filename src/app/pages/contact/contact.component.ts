import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private api = inject(CatalogService);
  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    subject: ['', [Validators.required, Validators.maxLength(150)]],
    message: ['', [Validators.required, Validators.maxLength(2000)]]
  });
  success = '';
  error = '';
  sending = false;

  invalid(name: string) {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  submit() {
    this.success = '';
    this.error = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending = true;
    this.api.sendContact(this.form.getRawValue() as any).subscribe({
      next: response => {
        this.success = response.message;
        this.form.reset();
        this.sending = false;
      },
      error: () => {
        this.error = 'Unable to send your enquiry. Please try again.';
        this.sending = false;
      }
    });
  }
}

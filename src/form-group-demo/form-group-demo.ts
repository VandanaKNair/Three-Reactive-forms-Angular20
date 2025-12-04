
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-group-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-group-demo.html',
  styleUrls: ['./form-group-demo.css'],
})
export class FormGroupDemo {
  profileForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    address: this.fb.group({
      city: ['', Validators.required],
      zip: ['', [Validators.required, Validators.pattern(/^\d{5,6}$/)]],
    }),
  });

  submitted = false;
  submittedValue?: any;

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }
    this.submitted = true;
    this.submittedValue = this.profileForm.value;
  }

  patchDemo() {
    this.profileForm.patchValue({
      name: 'Vandana',
      address: { city: 'Bengaluru' }
    });
  }

  reset() {
    this.profileForm.reset();
    this.submitted = false;
    this.submittedValue = undefined;
  }

  hasError(path: string, error: string) {
    const ctrl = this.profileForm.get(path);
    return !!ctrl && ctrl.touched && ctrl.hasError(error);
  }
}

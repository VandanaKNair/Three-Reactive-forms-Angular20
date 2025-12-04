
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
})
export class UserForm {
  // Build the single reactive form
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    age: [null, [Validators.required, Validators.min(18), Validators.max(120)]],
    role: ['developer', [Validators.required]],
    // add more fields if needed
  });

  // For demo: show submitted data
  submitted = false;
  submittedValue?: any;

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    if (this.form.invalid) {
      // Mark all controls as touched to show errors
      this.form.markAllAsTouched();
      return;
    }
    this.submitted = true;
    this.submittedValue = this.form.value;
    // TODO: send to API or handle business logic here
    // Example: console.log('Form submitted:', this.form.value);
  }

  onReset() {
    this.form.reset({ role: 'developer' });
    this.submitted = false;
    this.submittedValue = undefined;
  }

  // Optional helper for template
  hasError(controlName: string, error: string) {
    const ctrl = this.form.get(controlName);
    return !!ctrl && ctrl.touched && ctrl.hasError(error);
  }
}

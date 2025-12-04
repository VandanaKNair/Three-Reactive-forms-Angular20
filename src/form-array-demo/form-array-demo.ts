
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormArray, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-array-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-array-demo.html',
  styleUrls: ['./form-array-demo.css'],
})
export class FormArrayDemo {
  form = this.fb.group({
    skills: this.fb.array([
      this.fb.control('JavaScript', { validators: [Validators.required, Validators.minLength(2)] }),
      this.fb.control('Angular', { validators: [Validators.required, Validators.minLength(2)] }),
    ])
  });

  constructor(private fb: FormBuilder) {}

  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  addSkill() {
    this.skills.push(this.fb.control('', [Validators.required, Validators.minLength(2)]));
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    alert('Skills: ' + JSON.stringify(this.form.value.skills));
  }

  hasErrorAt(i: number, error: string) {
    const ctrl = this.skills.at(i);
    return !!ctrl && ctrl.touched && ctrl.hasError(error);
  }
}

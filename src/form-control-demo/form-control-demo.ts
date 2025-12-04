
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-control-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-control-demo.html',
  styleUrls: ['./form-control-demo.css'],
})
export class FormControlDemo {
  username = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)],
  });

  valueLog: string[] = [];
  statusLog: string[] = [];

  constructor() {
    this.username.valueChanges.subscribe(v => this.valueLog.push(`value: ${v}`));
    this.username.statusChanges?.subscribe(s => this.statusLog.push(`status: ${s}`));
  }

  setAdmin() {
    this.username.setValue('admin_user');
  }

  reset() {
    this.username.reset('');
    this.valueLog = [];
    this.statusLog = [];
  }
}

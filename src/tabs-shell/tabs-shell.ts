
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControlDemo } from '../form-control-demo/form-control-demo';
import { FormGroupDemo } from '../form-group-demo/form-group-demo';
import { FormArrayDemo } from '../form-array-demo/form-array-demo';

@Component({
  selector: 'app-tabs-shell',
  standalone: true,
  imports: [CommonModule, FormControlDemo, FormGroupDemo, FormArrayDemo],
  template: `
    <div class="tabs">
      <button 
        class="tab" 
        [class.active]="active === 'control'" 
        (click)="active = 'control'">FormControl</button>
      <button 
        class="tab" 
        [class.active]="active === 'group'" 
        (click)="active = 'group'">FormGroup</button>
      <button 
        class="tab" 
        [class.active]="active === 'array'" 
        (click)="active = 'array'">FormArray</button>
    </div>

    <section class="panel">
      <app-form-control-demo *ngIf="active === 'control'"></app-form-control-demo>
      <app-form-group-demo *ngIf="active === 'group'"></app-form-group-demo>
      <app-form-array-demo *ngIf="active === 'array'"></app-form-array-demo>
    </section>
  `,
  styles: [`
    .tabs {
      display: flex;
      gap: 8px;
      border-bottom: 1px solid #e3e3e3;
      margin-bottom: 12px;
    }
    .tab {
      padding: 8px 12px;
      border: none;
      background: #f7f7f7;
      cursor: pointer;
      border-top-left-radius: 6px;
      border-top-right-radius: 6px;
    }
    .tab.active {
      background: #1976d2;
      color: #fff;
    }
    .panel {
      padding: 12px;
      border: 1px solid #e3e3e3;
      border-radius: 6px;
    }
  `]
})
export class TabsShell {
  active: 'control' | 'group' | 'array' = 'control';
}

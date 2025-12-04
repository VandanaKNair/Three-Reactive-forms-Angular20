import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {UserForm} from './user-form/user-form'
import { TabsShell } from './tabs-shell/tabs-shell';

@Component({
  selector: 'app-root',
  imports: [UserForm, TabsShell],
  template: `
    
    <!-- <app-user-form></app-user-form> -->
    <app-tabs-shell></app-tabs-shell>

  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);

/**
 * App Module
 *
 * The root module for the Angular Template-Driven Form application.
 *
 * IMPORTANT: FormsModule must be imported to use template-driven forms.
 * This module provides:
 * - ngModel directive for two-way data binding
 * - ngForm for form handling
 * - ngSubmit for form submission events
 */

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Required for template-driven forms

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule // Import FormsModule for ngModel and form directives
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

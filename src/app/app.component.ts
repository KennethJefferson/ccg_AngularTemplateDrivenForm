/**
 * App Component
 *
 * Main component demonstrating Angular template-driven forms.
 *
 * Key Concepts:
 * - Template-driven forms rely on directives in the HTML template
 * - ngModel provides two-way data binding for form controls
 * - ngSubmit handles form submission events
 * - Form validation uses HTML attributes (required, minlength, etc.)
 *
 * Steps to Create Template-Driven Form:
 * 1. Import FormsModule in the module (app.module.ts)
 * 2. Create form structure in template with <form> element
 * 3. Use ngModel directive to bind controls to component properties
 * 4. Add HTML validation attributes (required, email, etc.)
 * 5. Handle form submission with ngSubmit event
 */

import { Component } from '@angular/core';

/**
 * Interface for the form data model
 * Defines the structure of data collected from the form
 */
interface UserFormData {
  name: string;
  email: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  /**
   * Form data model bound to the template via ngModel
   * Two-way binding means changes in the form update this object
   * and changes to this object update the form
   */
  user: UserFormData = {
    name: '',
    email: ''
  };

  /**
   * Flag to track if form has been submitted
   * Used for displaying success messages
   */
  submitted = false;

  /**
   * Stores the submitted data for display purposes
   */
  submittedData: UserFormData | null = null;

  /**
   * Submit Form Handler
   *
   * This method is called when the form is submitted via ngSubmit.
   * In template-driven forms, you bind the form's ngSubmit event
   * to this method: (ngSubmit)="submitForm()"
   *
   * The form data is already bound to the component properties
   * via ngModel, so we can access it directly.
   */
  submitForm(): void {
    // Log form submission to console (as shown in the transcript)
    console.log('form submitted');

    // Log the actual form data
    console.log('Form Data:', this.user);
    console.log('Name:', this.user.name);
    console.log('Email:', this.user.email);

    // Store submitted data and set flag
    this.submittedData = { ...this.user };
    this.submitted = true;
  }

  /**
   * Reset Form Handler
   *
   * Resets the form to its initial state.
   * This demonstrates how form data can be manipulated programmatically.
   */
  resetForm(): void {
    this.user = {
      name: '',
      email: ''
    };
    this.submitted = false;
    this.submittedData = null;
    console.log('Form has been reset');
  }
}

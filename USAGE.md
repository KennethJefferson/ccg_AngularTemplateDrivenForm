# Usage Guide: Angular Template-Driven Form

This guide provides detailed instructions on how to use and understand the Angular Template-Driven Form project.

## Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js 18.x or higher
- npm 9.x or higher
- Angular CLI (`npm install -g @angular/cli`)

### Installation

```bash
# Navigate to project directory
cd Project_AngularTemplateDrivenForm

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:4200`

## Understanding the Code

### Step 1: Import FormsModule

The first and most important step for template-driven forms is importing `FormsModule`:

**app.module.ts:**
```typescript
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule  // Required for template-driven forms
  ],
  // ...
})
export class AppModule { }
```

Without this import, `ngModel` and other form directives won't work.

### Step 2: Create Form Structure in Template

**app.component.html:**
```html
<form (ngSubmit)="submitForm()">
  <!-- Form controls go here -->
</form>
```

The `(ngSubmit)` event binding calls the component method when the form is submitted.

### Step 3: Add Form Controls with ngModel

```html
<label for="name">Name</label>
<input
  type="text"
  id="name"
  name="name"
  [(ngModel)]="user.name"
  required
>
```

Key attributes:
- `id` - Links to the label's `for` attribute
- `name` - **Required** when using ngModel in a form
- `[(ngModel)]` - Two-way data binding (banana-in-a-box syntax)
- `required` - HTML5 validation attribute

### Step 4: Handle Form Submission

**app.component.ts:**
```typescript
submitForm(): void {
  console.log('form submitted');
  console.log('Name:', this.user.name);
  console.log('Email:', this.user.email);
}
```

## Two-Way Data Binding Explained

The `[(ngModel)]` syntax combines:
- Property binding `[ngModel]` - Component to template
- Event binding `(ngModelChange)` - Template to component

```html
<!-- This shorthand: -->
<input [(ngModel)]="user.name">

<!-- Is equivalent to: -->
<input [ngModel]="user.name" (ngModelChange)="user.name = $event">
```

## Form Validation

### HTML5 Validation Attributes

The project uses standard HTML5 validation:

| Attribute | Purpose |
|-----------|---------|
| `required` | Field must not be empty |
| `type="email"` | Must be valid email format |
| `minlength="n"` | Minimum character length |
| `maxlength="n"` | Maximum character length |
| `pattern="regex"` | Must match regex pattern |

### Accessing Validation State

Create a template reference variable to access validation:

```html
<input
  type="text"
  name="name"
  [(ngModel)]="user.name"
  required
  #nameInput="ngModel"
>
<div *ngIf="nameInput.invalid && nameInput.touched">
  Name is required.
</div>
```

### Validation Properties

| Property | Description |
|----------|-------------|
| `valid` | Control value passes all validations |
| `invalid` | Control value fails validation |
| `pristine` | User has not modified the value |
| `dirty` | User has modified the value |
| `touched` | User has focused and left the field |
| `untouched` | User has not yet focused the field |

### CSS Classes Applied Automatically

Angular adds these CSS classes based on state:

| Class | Applied When |
|-------|--------------|
| `.ng-valid` | Control is valid |
| `.ng-invalid` | Control is invalid |
| `.ng-pristine` | Control hasn't been changed |
| `.ng-dirty` | Control has been changed |
| `.ng-touched` | Control has been focused and blurred |
| `.ng-untouched` | Control hasn't been focused yet |

Style these for visual feedback:
```css
input.ng-invalid.ng-touched {
  border-color: red;
}
```

## Disabling Submit Until Valid

Access the form's validity to disable the submit button:

```html
<form #userForm="ngForm" (ngSubmit)="submitForm()">
  <!-- form controls -->
  <button type="submit" [disabled]="userForm.invalid">Submit</button>
</form>
```

## Common Use Cases

### Contact Form
```html
<form (ngSubmit)="submitContact()">
  <input type="text" name="name" [(ngModel)]="contact.name" required>
  <input type="email" name="email" [(ngModel)]="contact.email" required>
  <textarea name="message" [(ngModel)]="contact.message" required></textarea>
  <button type="submit">Send</button>
</form>
```

### Login Form
```html
<form (ngSubmit)="login()">
  <input type="email" name="email" [(ngModel)]="credentials.email" required>
  <input type="password" name="password" [(ngModel)]="credentials.password" required minlength="6">
  <button type="submit">Login</button>
</form>
```

## When to Use Template-Driven Forms

**Good for:**
- Simple forms (contact, login, registration)
- Forms with basic validation
- Quick prototyping
- Small number of fields

**Consider Reactive Forms when:**
- Complex validation logic needed
- Dynamic form controls
- Complex data transformations
- Large, complex forms
- Need fine-grained control

## Debugging Tips

1. **Check FormsModule import** - Most common issue
2. **Ensure `name` attribute exists** - Required for ngModel in forms
3. **Use console.log** - Log form data on submission
4. **Check template reference variables** - Ensure they're properly assigned

## Running Tests

```bash
npm test
```

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Additional Resources

- [Angular Forms Documentation](https://angular.io/guide/forms)
- [Template-Driven Forms Guide](https://angular.io/guide/forms-overview#setup-for-template-driven-forms)
- [Form Validation Guide](https://angular.io/guide/form-validation)

# CLAUDE.md - AI Assistant Instructions

This file provides guidance for AI assistants working with the Angular Template-Driven Form project.

## Project Overview

This is an educational Angular project demonstrating template-driven forms. It was generated from course transcripts teaching Angular forms fundamentals.

## Key Concepts

### Template-Driven Forms
- Forms defined in the HTML template using directives
- `ngModel` for two-way data binding
- `ngSubmit` for form submission
- HTML5 attributes for validation

### Important Files

| File | Purpose |
|------|---------|
| `src/app/app.module.ts` | Root module - **must import FormsModule** |
| `src/app/app.component.ts` | Component with form logic |
| `src/app/app.component.html` | Template with form structure |
| `src/app/app.component.css` | Component styles |

## Common Tasks

### Adding a New Form Field

1. Add the input in `app.component.html`:
```html
<div class="form-group">
  <label for="phone">Phone</label>
  <input
    type="tel"
    id="phone"
    name="phone"
    [(ngModel)]="user.phone"
    required
    #phoneInput="ngModel"
  >
</div>
```

2. Update the interface in `app.component.ts`:
```typescript
interface UserFormData {
  name: string;
  email: string;
  phone: string;  // Add this
}
```

3. Initialize in the component:
```typescript
user: UserFormData = {
  name: '',
  email: '',
  phone: ''  // Add this
};
```

### Adding Custom Validation

Use pattern attribute for regex validation:
```html
<input
  type="tel"
  name="phone"
  [(ngModel)]="user.phone"
  pattern="[0-9]{10}"
  #phoneInput="ngModel"
>
<div *ngIf="phoneInput.errors?.['pattern']">
  Please enter a 10-digit phone number.
</div>
```

### Converting to Reactive Forms

If converting to reactive forms is needed:
1. Import `ReactiveFormsModule` instead of `FormsModule`
2. Create `FormGroup` and `FormControl` in component
3. Use `formGroup` and `formControlName` in template
4. Handle validation programmatically

## Build & Development

```bash
# Install dependencies
npm install

# Development server
npm start

# Production build
npm run build

# Run tests
npm test
```

## Code Style Guidelines

1. **TypeScript**
   - Use interfaces for data models
   - Add JSDoc comments to methods
   - Use strict typing

2. **Templates**
   - Use semantic HTML elements
   - Link labels to inputs with for/id
   - Include validation error messages

3. **Styling**
   - Use CSS classes for validation states
   - Maintain responsive design
   - Use CSS variables for colors if extending

## Troubleshooting

### ngModel not working
- Ensure FormsModule is imported in app.module.ts
- Check that `name` attribute exists on input

### Form not submitting
- Check for validation errors
- Ensure button type is "submit"
- Verify ngSubmit is bound correctly

### Validation not showing
- Check if field has been touched (`nameInput.touched`)
- Verify template reference variable is correctly assigned

## Architecture Notes

This is a simple single-component application. For larger apps:
- Create separate form components
- Use form services for data handling
- Implement custom validators as directives
- Consider reactive forms for complex scenarios

## Testing Recommendations

1. Test form validation states
2. Test form submission
3. Test error message display
4. Test form reset functionality
5. Test two-way binding updates

# Project: Angular Template-Driven Form

A complete Angular template-driven form implementation demonstrating ngModel directive, form submission handling, and HTML attribute-based validation.

## Overview

This project demonstrates how to create template-driven forms in Angular, which rely on directives within the HTML template to create and manage forms. Template-driven forms offer a simpler syntax and require less code compared to reactive forms, making them ideal for simple forms with basic validation requirements.

## Features

- **Two-way Data Binding**: Using `ngModel` directive for binding form controls to component properties
- **Form Submission Handling**: Using `ngSubmit` event binding
- **HTML5 Validation**: Using standard HTML attributes like `required`
- **Form Structure**: Complete form with name and email input fields
- **Console Logging**: Form submission feedback via console

## Tech Stack

- **Angular** 17.x
- **TypeScript** 5.x
- **FormsModule** (Angular Forms)
- **HTML5**

## Project Structure

```
Project_AngularTemplateDrivenForm/
├── src/
│   └── app/
│       ├── app.component.ts       # Main component with form logic
│       ├── app.component.html     # Template with form structure
│       ├── app.component.css      # Component styles
│       ├── app.module.ts          # Module with FormsModule import
│       ├── main.ts                # Application entry point
│       └── index.html             # HTML entry point
├── angular.json                   # Angular CLI configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── README.md                      # This file
├── USAGE.md                       # Detailed usage guide
├── CHANGELOG.md                   # Version history
└── CLAUDE.md                      # AI assistant instructions
```

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Angular CLI 17.x

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd Project_AngularTemplateDrivenForm
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:4200`

## Key Concepts from Course

### Template-Driven Forms
- Forms are defined directly in the HTML template
- Angular infers form controls based on directives like `ngModel`
- Simpler syntax requiring less code
- Well suited for simple forms with basic validation

### When to Use Template-Driven Forms
- Contact forms
- Login forms
- Quick data entry forms
- Forms with a small number of fields
- Forms without complex validation requirements

### Key Directives Used
- `ngModel` - Two-way data binding for form controls
- `ngSubmit` - Form submission event handling
- `required` - HTML5 validation attribute

## Form Validation

The form includes basic HTML5 validation:
- **Name field**: Required text input
- **Email field**: Required email input with built-in email format validation

## Learning Objectives

After completing this project, you will understand:
1. How to import `FormsModule` in Angular modules
2. How to create form structure in templates
3. How to use `ngModel` for two-way data binding
4. How to handle form submission with `ngSubmit`
5. How to apply basic HTML attribute validation

## Related Topics

- **Angular Reactive Forms**: For complex forms with programmatic control
- **Angular Pipes**: For data transformation in templates
- **Form Validation**: Both HTML5 attributes and Angular validators

## License

Educational project - Part of Java Fullstack Developer Specialization

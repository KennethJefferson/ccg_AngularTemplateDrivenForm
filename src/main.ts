/**
 * Angular Template-Driven Form Application
 *
 * Entry point for the Angular application demonstrating
 * template-driven forms with ngModel and form validation.
 */

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err) => console.error(err));

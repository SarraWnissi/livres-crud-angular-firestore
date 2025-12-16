import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';
import { initializeApp } from 'firebase/app';
import { fire } from './app/fire';
initializeApp(fire.firebase);
platformBrowser()
  .bootstrapModule(AppModule, {
    ngZoneEventCoalescing: true,
  })
  .catch((err) => console.error(err));

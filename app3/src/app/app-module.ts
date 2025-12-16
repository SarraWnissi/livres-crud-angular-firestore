import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { fire } from './fire';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { Liste } from './liste/liste';
import { Ajout } from './ajout/ajout';

@NgModule({
  declarations: [App, Liste, Ajout],
  imports: [BrowserModule, AppRoutingModule],
  providers: [
    provideFirebaseApp(() => initializeApp(fire.firebase)),
    provideFirestore(() => getFirestore()),
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App],
})
export class AppModule {}

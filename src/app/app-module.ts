import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
//import { DynamicForm } from "dynamic-form";
import {  DynamicControlModule} from "dynamic-control";
@NgModule({
  declarations: [
    App,
      
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DynamicControlModule
    
  ],
  exports:[ ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }

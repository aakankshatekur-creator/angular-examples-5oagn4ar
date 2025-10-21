import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { WelcomeMessageComponent } from './welcome-message/welcome-message.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AppRouteModule } from './app-route/app-route.module';


@NgModule({
  imports:[ BrowserModule, FormsModule, ReactiveFormsModule, AppRouteModule],
  declarations: [ AppComponent, CheckoutComponent , WelcomeMessageComponent,DashboardComponent],
  bootstrap:    [ AppComponent ],
  providers: []
})
export class AppModule { }

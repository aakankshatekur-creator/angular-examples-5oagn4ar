import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule,Routes} from "@angular/router";
import { from } from 'rxjs/observable/from';
import { CheckoutComponent } from '../checkout/checkout.component';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { WelcomeMessageComponent } from '../welcome-message/welcome-message.component';
const route:Routes=[
  {
    path:"checkout",
    component: CheckoutComponent
  },
  {
    path:"dashboard",
    component: DashboardComponent
  },
  {
    path:"welcome",
    component: WelcomeMessageComponent
  },
  {
    path:'',
    redirectTo:'welcome',
    pathMatch:'full'
  }
]

@NgModule({
  imports: [
    RouterModule.forRoot(route)
  ],
  exports: [RouterModule],
  declarations: []
})
export class AppRouteModule { }
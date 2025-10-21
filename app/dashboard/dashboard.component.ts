import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent  {

  constructor( private router: Router) { }
  shopping:string="";
  checkout:string="";
  cartItems: any = [];
  price = 1000;
  couponValue = 10;
  couponCode = '';
  discount = 0;
  showApperal(){
    this.shopping= "apperal"
  
  }
  showElectronics(){
    this.shopping= "electronics"
  }
  showBooks(){
    this.shopping= "books"
  }
  showCart(){
    this.shopping="cart"
  }
  cart(title: string, price: number, img: string) {
    this.cartItems.push({ title, price, img });
    alert(title + " " + "added to cart")
  }
  remove(i: number) {
    this.cartItems.splice(i, 1);
  }
   total(){
     return this.cartItems.reduce((sum,cart) => sum+cart.price, 0);
  }
  get couponEligible() { return this.total ()>= this.price; }
  get remainingForCoupon() { return Math.max(0, this.price - this.total()); }
  get grandTotal() { return Math.max(0, this.total() - this.discount); }

  applyCoupon() {
    const code = this.couponCode.trim().toUpperCase();
    if (code !== 'SAVE10') { 
      alert('Invalid coupon'); this.discount = 0; return; 
    }
    if (!this.couponEligible) {
       alert(`Add $${this.remainingForCoupon} more to unlock this coupon`); 
       return; 
      }
    this.discount = this.couponValue;
    alert(`Coupon applied: $${this.couponValue} off`);
  }
  ShowCheckOut(){
    this.router.navigateByUrl('/checkout');
  }
  

}
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItemList: any[] = []; // need to declare type

  private cartCount: Subject<boolean> = new Subject<boolean>();
  public cartCountObs$: Observable<boolean> = this.cartCount.asObservable();
  private cartItemsSub: BehaviorSubject<any[]> = new BehaviorSubject<any[]>(
    this.getInitialCartItems()
  ); // need to declare type
  public cartItemsObs: Observable<any[]> = this.cartItemsSub.asObservable(); // need to declare type

  constructor() {}

  // Calculate first
  getInitialCartItems(): any[] {
    const saved = localStorage.getItem('cart_items')
      ? JSON.parse(localStorage.getItem('cart_items') as string)
      : [];
    return saved;
  }

  incrementCount() {
    this.cartCount.next(true);
  }

  decrementCount() {
    this.cartCount.next(false);
  }

  addToCart(item: any) {
    // need to declare type
    this.cartItemList.push(item);
    this.cartItemsSub.next([...this.cartItemList]);
    localStorage.setItem('cart_items', JSON.stringify(this.cartItemList));
  }

  removeFromCart(item: any) {
    // need to declare type
    const cartIndex: number = this.cartItemList.findIndex(
      (ele) => ele.id === item.id
    );

    if (cartIndex > -1) {
      this.cartItemList.splice(cartIndex, 1);
    }

    this.cartItemsSub.next([...this.cartItemList]);
    localStorage.setItem('cart_items', JSON.stringify(this.cartItemList));
  }

  clearAll() {
    this.cartItemList = [];
    this.cartItemsSub.next(this.cartItemList);
  }
}

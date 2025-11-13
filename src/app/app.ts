import { Item } from './items.model';
import { Component, signal, computed ,effect} from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   
  products = signal<Item[]>([
    { id: 1, name: 'Laptop', price: 60000, qty: 1 },
    { id: 2, name: 'Mobile', price: 25000, qty: 1 },
    { id: 3, name: 'Headphones', price: 2000, qty: 1 },
    {id:4,name:'CPU',price:15000,qty:1},
    {id:5,name:'Moniter',price:21000,qty:1},
    {id:6,name:'Pen drive',price:500,qty:1},
    {id:7,name:'Mouse',price:800,qty:1},
  ]);

 //signal for cart
  cartItems = signal<Item[]>([]);


  cartVisible = signal(false);

  //computed sigle for calculation
  cartCount = computed(() => this.cartItems().reduce((sum, i) => sum + i.qty, 0));
  total = computed(() => this.cartItems().reduce((sum, i) => sum + i.price * i.qty, 0));

  constructor() {
    
    effect(() => {
      console.log('Cart updated:', this.cartItems());
      console.log('Total amount:', this.total());
    });
  }

 
  addToCart(product: Item) {
    const existing = this.cartItems().find(i => i.id === product.id);

    if (existing) {
      // increase qty if already exists
      this.cartItems.update(items =>
        items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      );
    } else {
      // add new product
      this.cartItems.update(items => [...items, { ...product }]);
    }
  }

  
  removeFromCart(id: number) {
    this.cartItems.update(items => items.filter(i => i.id !== id));
  }

  toggleCart() {
    this.cartVisible.update(v => !v);
  }

}

import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartItemComponent } from "../../components/cart-item/cart-item.component";
import { Cart } from '../../models/cart.interface';
import { CartService } from '../../services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-list',
  imports: [CartItemComponent, RouterLink,CurrencyPipe],
  templateUrl: './cart-list.component.html',
  styleUrl: './cart-list.component.scss'
})
export class CartListComponent implements OnInit {
  cartDetails: Cart = {} as Cart;
  isLoaded: boolean = false;
  isClearingCart: boolean = false;
  
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  ngOnInit(): void {
    this.loadCartItems();
  }

  loadCartItems(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartDetails = res;
        this.isLoaded = true;
      }
    });
  }

  removeItem(productId: string): void {
    this.cartService.removeItem(productId).subscribe({
      next: (res) => {
        this.toastr.warning('Product deleted!');
        this.cartDetails = res;
        this.cartService.cartCounter.next(res.numOfCartItems);
      }
    });
  }

  updateQuantity(productId: string, count: number): void {
    this.cartService.updateQuantity(productId, count).subscribe({
      next: (res) => {
        this.toastr.success('Product Updated!');
        this.cartDetails = res;
        this.cartService.cartCounter.next(res.numOfCartItems);
      }
    });
  }

  clearAllCart(): void {
    this.isClearingCart = true;
    this.cartService.clearCart().subscribe({
      next: (res) => {
        this.toastr.success('🗑️ Cart cleared successfully!', 'Success');
        this.cartDetails = {} as Cart;
        this.cartService.cartCounter.next(0);
        this.isClearingCart = false;
        this.loadCartItems(); // Reload to get fresh data
      },
      error: (error) => {
        console.error('Error clearing cart:', error);
        this.toastr.error('Failed to clear cart', 'Error');
        this.isClearingCart = false;
      }
    });
  }
}

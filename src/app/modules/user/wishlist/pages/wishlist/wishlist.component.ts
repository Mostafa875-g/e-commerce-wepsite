import { Component, inject, OnInit } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../cart/services/cart.service';
import { RouterLink } from '@angular/router';
import { Wishlist } from '../../models/wishlist.interface';
import { WishlistItemComponent } from "../../components/wishlist-item/wishlist-item.component";

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink, WishlistItemComponent],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit {
  wishlistDetails: Wishlist = {} as Wishlist;
  isLoading: boolean = false;
  isClearingWishlist: boolean = false;

  private readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);
  private readonly toaster = inject(ToastrService);

  ngOnInit(): void {
    this.loadWishlistItems();
  }

  loadWishlistItems(): void {
    this.isLoading = true;
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        this.wishlistDetails = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading wishlist:', err);
        this.isLoading = false;
        this.toaster.error('Failed to load wishlist items');
      }
    });
  }

  removeItemFromWishlist(ProductId: string, toast: boolean = true) {
    this.wishlistService.removeProductFromWishList(ProductId).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.wishlistService.wishlistCounter.next(res.data.length)
          this.loadWishlistItems()
          if (toast) {
            this.toaster.warning(res.message)
          }
        }
      },
      error: (err) => {
        console.error('Error removing from wishlist:', err)
        this.toaster.error('Failed to remove item from wishlist')
      }
    })
  }

  addToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.cartService.cartCounter.next(res.numOfCartItems)
          this.removeItemFromWishlist(id, false)
          const newCount = Math.max(0, this.wishlistDetails.count - 1)
          this.wishlistService.wishlistCounter.next(newCount)
          this.toaster.success(res.message);
        }
      },
      error: (err) => {
        console.error('Error adding to cart:', err)
        this.toaster.error('Failed to add item to cart')
      }
    })
  }

  clearAllWishlist(){
    if (!this.wishlistDetails.data || this.wishlistDetails.data.length === 0) {
      return;
    }

    this.isClearingWishlist = true;
    const productIds = this.wishlistDetails.data.map(item => item._id);
    let completedRequests = 0;
    let hasError = false;

    productIds.forEach(productId => {
      this.wishlistService.removeProductFromWishList(productId).subscribe({
        next: (res) => {
          completedRequests++;
          if (completedRequests === productIds.length && !hasError) {
            this.toaster.success('🗑️ Wishlist cleared successfully!', 'Success');
            this.wishlistDetails = {} as Wishlist;
            this.wishlistService.wishlistCounter.next(0);
            this.wishlistService.wishlistItems$.next([]);
            this.isClearingWishlist = false;
            this.loadWishlistItems();
          }
        },
        error: (error) => {
          console.error('Error removing product from wishlist:', error);
          hasError = true;
          completedRequests++;
          if (completedRequests === productIds.length) {
            this.toaster.error('Some items could not be removed from wishlist', 'Error');
            this.isClearingWishlist = false;
            this.loadWishlistItems();
          }
        }
      });
    });
  }
}

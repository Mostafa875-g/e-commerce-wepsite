import { Component, inject, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products: product[] = [];

  private readonly productService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly toastr = inject(ToastrService);

  ngOnInit(): void {
    this.getAllProducts();
    this.loadWishlistItems();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res.data;
      }
    });
  }

  addToCart(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.cartService.cartCounter.next(res.numOfCartItems);
          this.toastr.success(res.message, '', {
            progressBar: true,
            timeOut: 1000
          });
        }
      }
    });
  }

  addToWishlist(id: string): void {
    this.wishlistService.addProductToWishlist(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.wishlistService.wishlistCounter.next(res.data.length);
          const items = res.data?.map((item: any) => item._id) || [];
          this.wishlistService.wishlistItems$.next(items);
          this.toastr.success(res.message);
        }
      },
      error: (err) => {
        console.error('Error adding to wishlist:', err);
        this.toastr.error('Failed to add item to wishlist');
      }
    });
  }

  loadWishlistItems(): void {
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (response: any) => {
        const items = response.data?.map((item: any) => item._id) || [];
        this.wishlistService.wishlistItems$.next(items);
      },
      error: () => {
      }
    });
  }
}

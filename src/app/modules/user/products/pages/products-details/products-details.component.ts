import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CheckQtyPipe } from '../../../../../shared/pipes/checkqty.pipe';
import { CartService } from '../../../cart/services/cart.service';
import { ProductsService } from '../../services/products.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';

@Component({
  selector: 'app-products-details',
    imports: [DatePipe, CurrencyPipe, CheckQtyPipe],
  templateUrl: './products-details.component.html',
  styleUrls: ['./products-details.component.scss']
})
export class ProductsDetailsComponent implements OnInit {
  id: string | null = null;
  product: any = {};

  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductsService);
  private cartService = inject(CartService);
  private WishlistService = inject(WishlistService)
  private toastr = inject(ToastrService);

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        this.id = params.get('id');
        if (this.id) this.getProductId();
      }
    });
  }

getProductId() {
  if (!this.id) return;

  this.productService.getProductById(this.id).subscribe({
    next: (res) => {
      this.product = res.data;
      console.log('Product details:', this.product);
    },
    error: (err) => {
      this.toastr.error('Failed to load product');
      console.error(err);
    }
  });
}


  addToCart() {
    const productId = this.product?._id || this.product?.id;

    if (!productId) {
      this.toastr.error('Product ID not found');
      return;
    }

    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        console.log('Add to cart response:', res);
        if (res.status === 'success') {
          this.toastr.success('Product added to cart 🛒');
          this.cartService.cartCounter.next(res.numOfCartItems ?? 0);
        } else {
          this.toastr.error(res.message || 'Failed to add product');
        }
      },
      error: (err) => {
        console.error('Add to cart error:', err);
        this.toastr.error(err.error?.message || 'Error adding to cart');
      }
    });
  }

   addToWishlist(id: string) {
    this.WishlistService.addProductToWishlist(id).subscribe({
      next: (res) => {
        if (res.status == 'success'){
          this.WishlistService.wishlistCounter.next(res.data.length)
          this.toastr.success(res.message)
        }
      },
      error: (err) => {
        console.error('Error adding to wishlist:', err)
        this.toastr.error('Failed to add item to wishlist')
      }
    })
  }
}

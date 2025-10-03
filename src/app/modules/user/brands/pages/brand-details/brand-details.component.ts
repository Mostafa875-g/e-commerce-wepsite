import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BrandsService } from '../../services/brands.service';
import { ProductsService } from '../../../products/services/products.service';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { Brands } from '../../models/brands.interface';
import { product } from '../../../products/models/product';
import { ProductCardComponent } from '../../../products/components/product-card/product-card.component';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-brand-details',
  imports: [ProductCardComponent, CommonModule, TranslatePipe],
  templateUrl: './brand-details.component.html',
  styleUrl: './brand-details.component.scss'
})
export class BrandDetailsComponent implements OnInit {
  
  brand: Brands = {} as Brands;
  products: product[] = [];
  isLoading = true;
  
  private readonly route = inject(ActivatedRoute);
  private readonly brandsService = inject(BrandsService);
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly toastr = inject(ToastrService);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const brandId = params['id'];
      if (brandId) {
        this.getBrandDetails(brandId);
        this.getBrandProducts(brandId);
      }
    });
  }

  getBrandDetails(brandId: string): void {
    this.brandsService.getBrandById(brandId).subscribe({
      next: (res: any) => {
        this.brand = res.data;
      },
      error: (err: any) => {
        console.error('Error fetching brand details:', err);
      }
    });
  }

  getBrandProducts(brandId: string): void {
    this.productsService.getProductsByBrand(brandId).subscribe({
      next: (res: any) => {
        this.products = res.data;
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error fetching brand products:', err);
        this.isLoading = false;
      }
    });
  }

  addToCart(productId: string): void {
    this.cartService.addProductToCart(productId).subscribe({
      next: (res: any) => {
        console.log(res);
        if (res.status == 'success') {
          this.cartService.cartCounter.next(res.numOfCartItems);
          this.toastr.success(res.message, '', {
            progressBar: true,
            timeOut: 1000
          });
        }
      },
      error: (err: any) => {
        console.error('Error adding to cart:', err);
        this.toastr.error('Failed to add item to cart');
      }
    });
  }

  addToWishlist(productId: string): void {
    this.wishlistService.addProductToWishlist(productId).subscribe({
      next: (res: any) => {
        if (res.status == 'success') {
          this.wishlistService.wishlistCounter.next(res.data.length);
          this.toastr.success(res.message);
        }
      },
      error: (err: any) => {
        console.error('Error adding to wishlist:', err);
        this.toastr.error('Failed to add item to wishlist');
      }
    });
  }
}

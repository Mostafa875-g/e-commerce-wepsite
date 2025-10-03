import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ProductCardComponent } from '../../../products/components/product-card/product-card.component';
import { CategoryService } from '../../services/category.service';
import { ProductsService } from '../../../products/services/products.service';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { Category } from '../../models/category.interface';
import { product } from '../../../products/models/product';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [CommonModule, TranslatePipe, ProductCardComponent, RouterLink],
  templateUrl: './category-products.component.html',
  styleUrl: './category-products.component.scss'
})
export class CategoryProductsComponent implements OnInit {
  
  private readonly route = inject(ActivatedRoute);
  private readonly categoryService = inject(CategoryService);
  private readonly productService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly toastr = inject(ToastrService);

  categoryId: string = '';
  category: Category | null = null;
  products: product[] = [];
  isLoading: boolean = true;
  error: string = '';
  addingToCart: Set<string> = new Set();
  addingToWishlist: Set<string> = new Set();

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryId = params['id'];
      if (this.categoryId) {
        this.loadCategoryData();
        this.loadCategoryProducts();
        this.loadWishlistItems();
      }
    });
  }

  private loadCategoryData(): void {
    this.categoryService.getSpecificCategory(this.categoryId).subscribe({
      next: (response: any) => {
        this.category = response.data;
      },
      error: (error) => {
        console.error('Error loading category:', error);
        this.error = 'Failed to load category information';
      }
    });
  }

  loadCategoryProducts(): void {
    this.isLoading = true;
    this.productService.getProductsByCategory(this.categoryId).subscribe({
      next: (response: any) => {
        this.products = response.data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.error = 'Failed to load products';
        this.isLoading = false;
      }
    });
  }

  onAddToCart(productId: string): void {
    // Prevent multiple clicks
    if (this.addingToCart.has(productId)) return;
    
    this.addingToCart.add(productId);
    this.cartService.addProductToCart(productId).subscribe({
      next: (response) => {
        this.toastr.success('Product added to cart successfully!', 'Success');
        // Update cart counter
        this.cartService.cartCounter.next(response.numOfCartItems);
        this.addingToCart.delete(productId);
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        this.toastr.error('Failed to add product to cart', 'Error');
        this.addingToCart.delete(productId);
      }
    });
  }

  onAddToWishlist(productId: string): void {
    // Prevent multiple clicks
    if (this.addingToWishlist.has(productId)) return;
    
    this.addingToWishlist.add(productId);
    this.wishlistService.addProductToWishlist(productId).subscribe({
      next: (response) => {
        this.toastr.success('Product added to wishlist successfully!', 'Success');
        // Update wishlist counter
        this.wishlistService.wishlistCounter.next(response.data.length);
        // Update wishlist items for icon state
        const items = response.data?.map((item: any) => item._id) || [];
        this.wishlistService.wishlistItems$.next(items);
        this.addingToWishlist.delete(productId);
      },
      error: (error) => {
        console.error('Error adding to wishlist:', error);
        this.toastr.error('Failed to add product to wishlist', 'Error');
        this.addingToWishlist.delete(productId);
      }
    });
  }

  private loadWishlistItems(): void {
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (response: any) => {
        const items = response.data?.map((item: any) => item._id) || [];
        this.wishlistService.wishlistItems$.next(items);
      },
      error: () => {
        // Handle error silently
      }
    });
  }

  // Helper methods for loading states
  isAddingToCart(productId: string): boolean {
    return this.addingToCart.has(productId);
  }

  isAddingToWishlist(productId: string): boolean {
    return this.addingToWishlist.has(productId);
  }
}

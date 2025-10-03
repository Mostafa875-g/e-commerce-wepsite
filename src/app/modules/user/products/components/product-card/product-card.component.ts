import { CurrencyPipe, DatePipe, CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CheckQtyPipe } from '../../../../../shared/pipes/checkqty.pipe';
import { Daum } from '../../../wishlist/models/wishlist.interface';
import { product } from '../../models/product';
import { TranslatePipe } from '@ngx-translate/core';
import { WishlistService } from '../../../wishlist/services/wishlist.service';

@Component({
  selector: 'product-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, CheckQtyPipe, TranslatePipe, CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent implements OnInit {
  @Input() product: product = {} as product
  @Output() addToCart:EventEmitter<string>=new EventEmitter<string>()
  @Output() addToWishlist: EventEmitter<string> = new EventEmitter<string>()

  private readonly wishlistService = inject(WishlistService);
  isInWishlist: boolean = false;
  wishlistItems: string[] = [];

  ngOnInit(): void {
    this.wishlistService.wishlistItems$.subscribe((items: string[]) => {
      this.wishlistItems = items;
      this.isInWishlist = this.wishlistItems.includes(this.product._id);
    });
  }

  onAddToCart(){
    this.addToCart.emit(this.product._id)
  }

   onAddToWishlist() {
    this.addToWishlist.emit(this.product._id)
  }
}

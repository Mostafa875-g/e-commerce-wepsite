import { Component, inject, Input, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../modules/auth/services/auth.service';
import { CartService } from '../../../modules/user/cart/services/cart.service';
import { WishlistService } from '../../../modules/user/wishlist/services/wishlist.service';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../../core/services/language.service';
import { SearchComponent } from '../search/search.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslatePipe, SearchComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  isScrolled = false;

  cartCounter: number = 0;
  wishlistCounter: number = 0;
  @Input() authType: string = "";
  isMobileOpen: boolean = false;

  isLangOpen: boolean = false;

  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly languageService = inject(LanguageService);

  ngOnInit(): void {

    this.cartService.cartCounter.subscribe({
      next: (res) => {
        this.cartCounter = res
      }
    })
    this.cartService.getLoggedUserCart().subscribe({
      next: (res)=> {
        this.cartCounter = res.numOfCartItems
      }
    })

    this.wishlistService.wishlistCounter.subscribe({
      next: (res) => {
        this.wishlistCounter = res
      }
    })

    if (this.authService.isLoggedIn()) {
      this.wishlistService.getLoggedUserWishList().subscribe({
        next: (res) => {
          this.wishlistCounter = res.data?.length || 0
          this.wishlistService.wishlistCounter.next(this.wishlistCounter)
          const items = res.data?.map((item: any) => item._id) || [];
          this.wishlistService.wishlistItems$.next(items);
        },
        error: () => {
          this.wishlistCounter = 0
        }
      })
    }
  }

  toggleMobile() {
    this.isMobileOpen = !this.isMobileOpen;
  }

  logout() {
    this.authService.logout();
  }

  toggleLangMenu() {
    this.isLangOpen = !this.isLangOpen;
  }

  switchLanguage(lang: string) {
    this.languageService.switchLanguage(lang);
    this.isLangOpen = false;
  }

  onSearch(searchTerm: string) {
  }

  onSearchSubmit(searchTerm: string) {
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.lang-menu')) {
      this.isLangOpen = false;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }
}


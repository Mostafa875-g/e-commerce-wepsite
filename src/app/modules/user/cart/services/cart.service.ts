import { HttpClient } from '@angular/common/http';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { AuthService } from '../../../auth/services/auth.service';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartCounter: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  addProductToCart(productId: string): Observable<any> {
    if (!this.isBrowser()) return of({ status: 'skip', message: 'SSR mode' });
    return this.http.post(environment.apiUrl + 'cart', { productId });
  }

  updateQuantity(productId: string, count: number): Observable<any> {
    if (!this.isBrowser()) return of({ status: 'skip', message: 'SSR mode' });
    return this.http.put(environment.apiUrl + `cart/${productId}`, { count });
  }

  getLoggedUserCart(): Observable<any> {
    if (!this.isBrowser()) return of({ numOfCartItems: 0, data: [] });
    return this.http.get(environment.apiUrl + 'cart');
  }

  removeItem(productId: string): Observable<any> {
    if (!this.isBrowser()) return of({ status: 'skip', message: 'SSR mode' });
    return this.http.delete(environment.apiUrl + `cart/${productId}`);
  }

  clearCart(): Observable<any> {
    if (!this.isBrowser()) return of({ status: 'skip', message: 'SSR mode' });
    return this.http.delete(environment.apiUrl + 'cart');
  }
}

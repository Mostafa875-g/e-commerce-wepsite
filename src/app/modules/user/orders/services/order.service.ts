import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http: HttpClient, private authService: AuthService) { }

  createOrder(cartId:string, shippingAddress: {details: string, phone: string, city: string}):Observable<any>{

    return this.http.post(environment.apiUrl + 'orders/checkout-session/' + cartId + '?url=http://localhost:4200/order-success',{
      shippingAddress
    },{
      headers: {
        token: this.authService.getToken()!
      }
    })
  }

  getAllOrders(): Observable<any> {
    return this.http.get(environment.apiUrl + 'orders', {
      headers: {
        token: this.authService.getToken()!
      }
    })
  }

  getOrderById(orderId: string): Observable<any> {
    return this.http.get(environment.apiUrl + 'orders/' + orderId, {
      headers: {
        token: this.authService.getToken()!
      }
    })
  }
}

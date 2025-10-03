import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http: HttpClient) { }

  getAllProducts():Observable<any>{
    return this.http.get(environment.apiUrl + 'products')
  }
  getProductById(id: string):Observable<any>{
    return this.http.get(environment.apiUrl + 'products/'+ id)
  }

  getProductsByBrand(brandId: string): Observable<any> {
    return this.http.get(environment.apiUrl + 'products?brand=' + brandId)
  }

  getProductsByCategory(categoryId: string): Observable<any> {
    return this.http.get(environment.apiUrl + 'products?category=' + categoryId)
  }
}

import { Routes } from "@angular/router";

export const ORDER_ROUTES:Routes = [
  {
    path: 'address/:id',
    loadComponent: ()=> import ('./pages/address/address.component').then((c) => c.AddressComponent),title:"Address"
  },
  {
    path: 'orders',
    loadComponent: ()=> import ('./pages/orders/orders.component').then((c) => c.OrdersComponent),title:"My Orders"
  }
]

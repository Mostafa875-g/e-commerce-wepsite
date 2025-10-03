import { Routes } from "@angular/router";
import { UserLayoutComponent } from "../../layouts/user-layout/user-layout.component";
import { PRODUCT_ROUTES } from "./products/products.routes";
import { BRANDS_ROUTES } from "./brands/brands.routes";
import { CART_ROUTES } from "./cart/cart.routes";
import { CATEGORY_ROUTES } from "./category/category.routes";
import { HOME_ROUTES } from "./home/home.routes";
import { WISHLIST_ROUTES } from "./wishlist/wishlist.routes";
import { ORDER_ROUTES } from "./orders/orders.routes";

export const USER_ROUTES:Routes=[
  {path: '',
    component: UserLayoutComponent,
    children: [
      ...HOME_ROUTES,
      ...PRODUCT_ROUTES,
      ...BRANDS_ROUTES,
      ...CART_ROUTES,
      ...CATEGORY_ROUTES,
      ...WISHLIST_ROUTES,
      ...ORDER_ROUTES
    ]
  }
]

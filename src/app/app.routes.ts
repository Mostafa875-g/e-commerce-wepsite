import { Routes } from '@angular/router';
import { isAuthGuard } from './core/guards/is-auth.guard';
import { isLoggedInGuard } from './core/guards/is-logged-in.guard';

export const routes: Routes = [
   {
    path: "",
    loadChildren: () =>
      import('./modules/user/user.routes').then((m) => m.USER_ROUTES),
    canActivate: [isAuthGuard]
  },
  {
    path: "auth",
    loadChildren: () =>
      import('./modules/auth/auth.routes').then((m) => m.AUTH_ROUTES),
    canActivate: [isLoggedInGuard]
  },
  {
    path: "order-success",
    loadComponent: () =>
      import('./modules/user/orders/pages/order-success/order-success.component').then((c) => c.OrderSuccessComponent),
    title: "Order Success"
  },
  {
    path: "order-success/allorders",
    loadComponent: () =>
      import('./modules/user/orders/pages/order-success/redirect-order-success.component').then((c) => c.RedirectOrderSuccessComponent),
    title: "Redirecting..."
  },
  {
    path: "**",
    loadComponent: () =>
      import('./shared/components/notfound/notfound.component').then((c) => c.NotfoundComponent),title:"Error"
  }
];





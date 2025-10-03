import { Routes } from "@angular/router";
import { AuthLayoutComponent } from "../../layouts/auth-layout/auth-layout.component";

export const AUTH_ROUTES:Routes=[
  {
    path:'',component:AuthLayoutComponent,
    children:[
      {path:'',redirectTo:'login',pathMatch:'full'},
      {path:'register',loadComponent:()=> import('./pages/register/register.component').then((c)=>c.RegisterComponent),title:"register" },
      {path:'login',loadComponent:()=> import('./pages/login/login.component').then((c)=>c.LoginComponent),title:"login" },
      {path:'forgot-password',loadComponent:()=> import('./pages/forgot-password/forgot-password.component').then((c)=>c.ForgotPasswordComponent),title:"forgot-password" },
      {path:'logout',loadComponent:()=> import('./pages/logout/logout.component').then((c)=>c.LogoutComponent),title:"Logout"},
       {path:"**",loadComponent:()=> import('../../shared/components/notfound/notfound.component').then((c)=>c.NotfoundComponent)}
    ]
  }
]

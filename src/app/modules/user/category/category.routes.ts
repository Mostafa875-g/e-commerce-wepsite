import { Routes } from "@angular/router";

export const CATEGORY_ROUTES:Routes=[
  {path:'category',loadComponent:()=> import('./pages/category/category.component').then((c)=> c.CategoryComponent),title:"Category"},
  {path:'category/:id',loadComponent:()=> import('./pages/category-products/category-products.component').then((c)=> c.CategoryProductsComponent),title:"Category Products"}
]

import { Component, inject, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category';

@Component({
  selector: 'app-category-slider',
  imports: [CarouselModule],
  templateUrl: './category-slider.component.html',
  styleUrl: './category-slider.component.scss'
})
export class CategorySliderComponent implements OnInit{
  categories:Category[] = []
  private readonly categoryService = inject(CategoryService)
 customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    autoplay: true,
    autoplayTimeout: 1000,
    autoplayHoverPause: true,
    responsive: {
      0: {
        items: 6
      }
    },
    nav: true
  }
  ngOnInit(): void {
      this.getAllCategories()
  }
  getAllCategories() {
    this.categoryService.getCategories().subscribe({
      next: (res)=>{
        this.categories = res.data
      }
    })
  }
}

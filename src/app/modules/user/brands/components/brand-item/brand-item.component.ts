import { RouterLink } from '@angular/router';
import { Brand } from './../../../products/models/product';
import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-brand-item',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './brand-item.component.html',
  styleUrl: './brand-item.component.scss'
})
export class BrandItemComponent {
  @Input() brand: Brand = {} as Brand
}

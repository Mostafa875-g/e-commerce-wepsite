import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorsMessageComponent } from '../../../../../shared/components/errors-message/errors-message.component';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-address',
  imports: [ErrorsMessageComponent,ReactiveFormsModule,NgClass],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss'
})
export class AddressComponent {
  errorMsg: string=""
  cartId: string = ''
  addressForm!: any
  private readonly orderService = inject(OrderService)
  private readonly router = inject(Router)
  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly fb = inject(FormBuilder)
  isLoading: boolean = false
  ngOnInit():void{
    this.activatedRoute.paramMap.subscribe((res) => {
      this.cartId = res.get('id')!
    })
    this.initForm()
  }
  initForm(){
    this.addressForm= this.fb.group({
    details:['',[Validators.required]],
    phone:['',[Validators.required]],
    city:['',[Validators.required]],
  })
  }


getValues(){
  if (this.addressForm.valid){
    this.isLoading = true
    this.orderService.createOrder(this.cartId,this.addressForm.value).subscribe({
      next: (res) => {
        if (res.status == 'success'){
          this.isLoading = false
          open(res.session.url, '_self')
        }
      },
      error: (err) => {
        console.error('Error creating order:', err);
        this.isLoading = false;
        this.errorMsg = 'Failed to create order. Please try again.';
      }
    })
    }else{
    this.addressForm.markAllAsTouched()
    }
  }
}

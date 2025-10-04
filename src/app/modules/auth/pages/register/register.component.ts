import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ErrorsMessageComponent } from "../../../../shared/components/errors-message/errors-message.component";
import { error } from 'console';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, ErrorsMessageComponent, NgClass],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  errorMsg: string=""
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  authForm!:FormGroup
  private readonly fb = inject(FormBuilder)
  isLoading: boolean = false



  formInit(){
  this.authForm= this.fb.group({
    name:['',[Validators.required,Validators.minLength(2),Validators.maxLength(20)]],
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.pattern(/^.*(?=.{8,})(?=.*[a-zA-Z])(?=.*\d)(?=.*[!#$%&? "]).*$/)]],
    rePassword:['',[Validators.required]],
  },{validators: this.checkPasswordValidator})
  }

checkPasswordValidator(control: AbstractControl){
  return control.get('password')?.value == control.get('rePassword')?.value ? null : {mismatch: true}
}
ngOnInit(): void{
  this.formInit()
}
getValues(){
  if (this.authForm.valid){
    this.isLoading = true
    this.authService.register(this.authForm.value).subscribe({
      next: (res) => {
        console.log(res);
        if (res.message == 'success'){
          this.router.navigate(['auth/login'])
          this.isLoading = false
        }
      },
      error: (error)=>{
        console.log(error);
        this.errorMsg=error.error.message
        this.isLoading = false
      }
    })
    }else{
    this.authForm.markAllAsTouched()
    }
  }
}


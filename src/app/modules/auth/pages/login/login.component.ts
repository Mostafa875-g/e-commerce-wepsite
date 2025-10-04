import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ErrorsMessageComponent } from '../../../../shared/components/errors-message/errors-message.component';
import { FormGroup,FormControl,Validators,AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorsMessageComponent, NgClass],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  errorMsg: string=""
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  isLoading: boolean = false
  authForm= new FormGroup({
    email:new FormControl('',[Validators.required,Validators.email]),
    password:new FormControl('',[Validators.required,Validators.pattern(/^.*(?=.{8,})(?=.*[a-zA-Z])(?=.*\d)(?=.*[!#$%&? "]).*$/)]),
  })


getValues(){
  if (this.authForm.valid){
    this.isLoading = true
    this.authService.login(this.authForm.value).subscribe({
      next: (res: any) => {
        console.log(res);
        if (res.message == 'success'){
          this.authService.saveToken(res.token)
          this.router.navigate(['/home'])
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

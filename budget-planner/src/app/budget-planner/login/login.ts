import { Component, OnInit , NgModule} from '@angular/core';
import { CommonModule, NgIf } from '@angular/common'; 
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [NgIf, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
   loginForm:any;
   registerForm:any;
  activeForm :'login' | 'register' = 'login';

   constructor(private fb:FormBuilder,
    private router: Router,
    private snackBar : MatSnackBar){
       
   }

   ngOnInit(){
    console.log('ngoninit');
      this.loginForm = this.fb.group({
        email :['', [Validators.required, Validators.email]],
        password:['', Validators.required]
      });

      this.registerForm = this.fb.group({
        userName:['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password : ['', Validators.required]
      })
   }


   toggleForm(form:'login'|'register'){
    this.activeForm = form;
   }

   login(){
    if(this.loginForm.valid){
      console.log("Login Info =>", this.loginForm.value)
      this.router.navigate(['/budget-planner/dashboard']);
    }else{
      this.snackBar.open('Invalid email or password','close', {duration :3000});
    }
   }

   register(){
    if(this.registerForm.valid){
      console.log("Register form =>", this.registerForm.value);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
      this.router.navigate(['/budget-planner/login']);
    }
    else{
      this.snackBar.open('please fill in all fields correctly','close',{duration : 3000});
    }
   }
}

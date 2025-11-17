import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';



@Component({
  selector: 'app-login',
  standalone:false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})


export class Login implements OnInit{
  loginForm!:FormGroup
 
 constructor(private formBuilder:FormBuilder, private router:Router){}
  ngOnInit(): void {
    this.loginForm=this.formBuilder.group({
        email: ['juan@gmail.com',[Validators.required,Validators.email]],
       password: ['',Validators.required]
    })
  }
  login(){
    if(this.loginForm.valid){
      console.log("llamar al servicio del login")
      this.router.navigateByUrl('/inicio')
      this.loginForm.reset();
    }else{
      this.loginForm.markAllAsTouched();
      alert("Error al ingresar datos")
    }
  }

  get email(){
    return this.loginForm.controls['email'];
  }

  get password(){
    return this.loginForm.controls['password'];
  }

  

}

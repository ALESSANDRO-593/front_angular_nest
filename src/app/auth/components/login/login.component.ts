import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpClient} from '@angular/common/http';
import { Auth } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone: false
})
export class login {
  private auth=inject(Auth)
  private router=inject(Router)
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  })
    funIngresar(){
    this.auth.loginConNest(this.loginForm.value).subscribe(
      (res)=>{
        console.log(res)
        this.router.navigate (["/admin"])
      },
      (error)=>{
        console.log(error)
      }
    );
    //alert("Ingresando...")
  }
}

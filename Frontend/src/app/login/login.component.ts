import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {AuthService} from "../services/auth.service";
import {HttpClientModule} from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    HttpClientModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [AuthService],
})
export class LoginComponent implements OnInit{

  formLogin! : FormGroup;
  constructor(private fb:FormBuilder, private autService : AuthService,
              private router : Router) {}
  ngOnInit() {
    this.formLogin = this.fb.group({
      username : this.fb.control(""),
      password : this.fb.control("")
    })
  }


  handelLogin() {
    let username = this.formLogin.value.username;
    let password = this.formLogin.value.password;
    this.autService.login(username, password).subscribe({
      next: data => {
        this.autService.loadProfile(data)
        this.router.navigateByUrl("/admin/customers")
      },
      error:err => {
        console.log(err)
      }
    })
  }
}

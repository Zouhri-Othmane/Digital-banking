import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {jwtDecode} from "jwt-decode";
import {Router} from "@angular/router";
import {isPlatformBrowser} from "@angular/common";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated : boolean = false;
  roles : any;
  username : any;
  accessToken : any;
  private isBrowser!: boolean;
  constructor(private http : HttpClient, private router : Router,
              @Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId); // Vérifie si on est côté client
  }

  public login(username : string, password : string){
    let options = {
      headers : new HttpHeaders().set("Content-Type", "application/x-www-form-urlencoded")
    }
    let params = new HttpParams()
      .set("username",username).set("password",password)
    return this.http.post("http://localhost:8080/auth/login", params, options)

  }

  loadProfile(data: any) {
    this.isAuthenticated = true;
    this.accessToken = data['access-token'];
    let decodedJwt:any = jwtDecode(this.accessToken);
    this.username = decodedJwt.sub;
    this.roles = decodedJwt.scope;
    window.localStorage.setItem("jwt-token",this.accessToken);

    if (this.isBrowser) {
      localStorage.setItem("jwt-token", this.accessToken); // Sécurisé pour le navigateur
    }
  }

  logout() {
    this.isAuthenticated = false;
    this.accessToken = undefined;
    this.username = undefined;
    this.roles = undefined;
    if (this.isBrowser) {
      localStorage.removeItem("jwt-token");
    }
    this.router.navigateByUrl("/login")
  }

  loadJwtTokenFromLocalStorage() {
    if (this.isBrowser) { // Vérifie si le code s'exécute dans le navigateur
      const token = localStorage.getItem("jwt-token");
      if (token) {
        this.loadProfile({"access-token": token});
        this.router.navigateByUrl("/admin/customers")
      }
    }
  }
}

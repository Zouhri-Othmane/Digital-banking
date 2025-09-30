import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {AccountDetails} from "../model/account.model";

@Injectable({
  providedIn: 'root'
})
export class AccountsService {
  backendHost : String ="http://localhost:8080"

  constructor(private http : HttpClient) { }

  public getAccount(accountId : String, page: number, size: number):Observable<AccountDetails>{
    return this.http.get<AccountDetails>(this.backendHost+"/accounts/"+accountId+"/pageOperations?page="+page+"&&size="+size);
  }

  public debit (accountId : string, amount : number, description : String){
    let data = {accountId : accountId, amount:amount, description : description}
    return this.http.post(this.backendHost+"/account/debit", data)
  }
  public credit (accountId : string, amount : number, description : String){
    let data = {accountId : accountId, amount:amount, description : description}
    return this.http.post(this.backendHost+"/account/credit", data)
  }
  public transfer (accountSource : string, accountDestination : string, amount : number, description : String){
    let data = {accountSource, accountDestination, amount, description}
    return this.http.post(this.backendHost+"/account/transfer", data)
  }

  public deleteAccount(id : string){
    return this.http.delete(this.backendHost+"/accounts/"+id)
  }

  getAccountOperations(accountId: string, page: number, size: number): Observable<any> {
    return this.http.get<any>(this.backendHost+"/accounts/"+accountId+"/pageOperations?page="+page+"&&size="+size);
  }
}

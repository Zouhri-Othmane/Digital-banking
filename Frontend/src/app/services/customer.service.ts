import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {Customer} from "../model/customer.model";
import {BankAccount} from "../model/BanckAccount.model";

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  backendHost : String ="http://localhost:8080"

  constructor(private http:HttpClient) { }

  public getCustomers():Observable<Array<Customer>>{
    return this.http.get<Array<Customer>>(this.backendHost+"/customers")
  }

  public searchCustomers(keyword : string):Observable<Array<Customer>>{
    return this.http.get<Array<Customer>>(this.backendHost+"/customers/search?keyword="+keyword)
  }

  public saveCustomer(customer : Customer):Observable<Customer>{
    return this.http.post<Customer>(this.backendHost+"/customers",customer)
  }

  public deleteCustomer(id : number){
    return this.http.delete(this.backendHost+"/customers/"+id)
  }

  public getAccountsCustomer(id : number) : Observable<BankAccount[]>{
    return this.http.get<BankAccount[]>(this.backendHost+"/customers/"+id+"/accounts")
  }

  public saveCurrentAccount(customerId : number, balance : number, overDraft : number){
    let data = {balance, overDraft}
    return this.http.post(this.backendHost+"/customers/"+customerId+"/addCurrentAccount",data)
  }

  public saveSavingAccount(customerId: number, balance: number, interestRate: string){
    let data = {balance, interestRate}
    return this.http.post(this.backendHost+"/customers/"+customerId+"/addSavingAccount",data)
  }
}

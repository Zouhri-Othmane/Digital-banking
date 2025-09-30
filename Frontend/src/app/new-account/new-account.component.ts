import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NgIf} from "@angular/common";
import {ActivatedRoute, Router} from "@angular/router";
import {CustomerService} from "../services/customer.service";
import {HttpClientModule} from "@angular/common/http";
import {AccountsService} from "../services/accounts.service";

@Component({
  selector: 'app-new-account',
  standalone: true,
  imports: [
    HttpClientModule,
    FormsModule,
    NgIf,
    ReactiveFormsModule
  ],
  templateUrl: './new-account.component.html',
  styleUrl: './new-account.component.css',
  providers: [CustomerService]
})
export class NewAccountComponent implements OnInit{
  newAccountFormGroup!: FormGroup;
  customerId! : number
  constructor( private fb : FormBuilder, private route : ActivatedRoute, private router : Router,
               private customerService : CustomerService) {}
  ngOnInit() {
    this.customerId = Number(this.route.snapshot.paramMap.get('id'));


    this.newAccountFormGroup = this.fb.group({
      accountType: this.fb.control('null'),
      balance: this.fb.control('0'),
      overDraft: this.fb.control('0'),
      interestRate: this.fb.control('0')
    })
  }

  handleSaveAccount() {

    let accountType:String = this.newAccountFormGroup.value.accountType;
    let balance:number = this.newAccountFormGroup.value.balance;
    let overDraft: number = this.newAccountFormGroup.value.overDraft;
    let interestRate:string = this.newAccountFormGroup.value.interestRate;
    if (accountType=="CurrantAccount"){
      this.customerService.saveCurrentAccount(this.customerId, balance,overDraft)
        .subscribe({
          next:data=>{
            alert("Current Account add success");
            this.router.navigateByUrl("admin/customer-account/"+this.customerId);
          },
          error:err => {
            console.log(err);
          }
        });
    }
    else if (accountType=="SavingAccount"){
      this.customerService.saveSavingAccount(this.customerId ,balance, interestRate)
        .subscribe({
          next:data=>{
            alert("Saving Account add success");
            this.router.navigateByUrl("/customer-account/"+this.customerId);
          },
          error:err => {
            console.log(err);
          }
        });
    }
  }
}


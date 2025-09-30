import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {AccountsService} from "../services/accounts.service";
import {Observable} from "rxjs";
import {AccountDetails} from "../model/account.model";
import {AsyncPipe, DatePipe, DecimalPipe, NgClass, NgForOf, NgIf} from "@angular/common";
import {HttpClientModule} from "@angular/common/http";
import {CustomerService} from "../services/customer.service";
import {AuthService} from "../services/auth.service";

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [
    HttpClientModule,
    ReactiveFormsModule,
    NgIf,
    AsyncPipe,
    DecimalPipe,
    NgForOf,
    DatePipe,
    NgClass
  ],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css',
  providers: [AccountsService]
})
export class AccountsComponent implements OnInit{
  accountFormGroup! : FormGroup;
  currentPage : number = 0;
  pageSize : number = 5;
  accountObservable! : Observable<AccountDetails>
  operationFormGroup!: FormGroup;

  constructor(private fb : FormBuilder, private accountService : AccountsService,
              public authService : AuthService) {}

  ngOnInit() {
    this.accountFormGroup = this.fb.group({
      accountId : this.fb.control('')
    });

    this.operationFormGroup = this.fb.group({
      operationType : this.fb.control(null),
      amount : this.fb.control(0),
      description : this.fb.control(null),
      accountDestination : this.fb.control(null)
    })
  }

  handleSearchAccount() {
    let accountId : String = this.accountFormGroup.value.accountId;
    this.accountObservable = this.accountService.getAccount(accountId, this.currentPage, this.pageSize)
  }

  gotoPage(page: number) {
    this.currentPage = page;
    this.handleSearchAccount();
  }

  handleAccountOperation() {
    let accountId : string = this.accountFormGroup.value.accountId;
    let operationType : string = this.operationFormGroup.value.operationType;
    let amount : number = this.operationFormGroup.value.amount;
    let description : string = this.operationFormGroup.value.description;
    let accountDestination : string = this.operationFormGroup.value.accountDestination;

    if (operationType == 'DEBIT'){
      this.accountService.debit(accountId, amount, description).subscribe({
        next : (data)=>{
          alert("Success Debit")
          this.handleSearchAccount()
        },
        error : err => {
          console.log(err);
        }
      });
    }
    else if (operationType == 'CREDIT'){
      this.accountService.credit(accountId, amount, description).subscribe({
        next : (data)=>{
          alert("Success Credit")
          this.handleSearchAccount()
        },
        error : err => {
          console.log(err);
        }
      });
    }
    else if (operationType == 'TRANSFER'){
      this.accountService.transfer(accountId,accountDestination, amount, description).subscribe({
        next : (data)=>{
          alert("Success Transfer")
          this.handleSearchAccount()
        },
        error : err => {
          console.log(err);
        }
      });
    }
    this.operationFormGroup.reset();
  }
}

import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {AccountsService} from "../services/accounts.service";
import {DatePipe, DecimalPipe, NgClass, NgForOf, NgIf} from "@angular/common";
import {Operations} from "../model/Operations.model";
import {HttpClientModule} from "@angular/common/http";
import {CustomerService} from "../services/customer.service";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {AuthService} from "../services/auth.service";

@Component({
  selector: 'app-operations',
  standalone: true,
  imports: [
    HttpClientModule,
    NgIf,
    NgForOf,
    DatePipe,
    NgClass,
    DecimalPipe,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './operations.component.html',
  styleUrl: './operations.component.css',
  providers: [AccountsService]
})
export class OperationsComponent implements OnInit{
  accountOperations: Operations[] = [];
  accountId: string = '';
  currentPage: number = 0;
  pageSize: number = 5; // Vous pouvez ajuster cette taille
  totalPages: number = 0;
  operationFormGroup! : FormGroup;
  balance! : number;

  constructor(private accountService : AccountsService, private route: ActivatedRoute,
              private fb : FormBuilder, public authService : AuthService) {}

  ngOnInit() {
    this.accountId = String(this.route.snapshot.paramMap.get('id'));
    if (this.accountId) {
      this.showAccountOperations(this.accountId);
    }

    this.operationFormGroup = this.fb.group({
      operationType : this.fb.control(null),
      amount : this.fb.control(0),
      description : this.fb.control(null),
      accountDestination : this.fb.control(null)
    })
  }

  // Méthode pour afficher les opérations d'un compte
  showAccountOperations(accountId: string, page: number = 0) {
    this.accountId = accountId;
    this.accountService.getAccountOperations(accountId, page, this.pageSize).subscribe(
      (data: any) => {
        this.accountOperations = data.accountOperationDTOS;
        this.currentPage = data.currentPage;
        this.pageSize = data.pageSize;
        this.totalPages = data.totalPages;
        this.balance = data.balance;
      },
      (error) => {
        console.error("Erreur lors du chargement des opérations", error);
      }
    );
  }

  gotoPage(page: number) {
    this.currentPage = page;
    this.showAccountOperations(this.accountId, page);
  }

  handleAccountOperation() {
    let operationType : string = this.operationFormGroup.value.operationType;
    let amount : number = this.operationFormGroup.value.amount;
    let description : string = this.operationFormGroup.value.description;
    let accountDestination : string = this.operationFormGroup.value.accountDestination;

    if (operationType == 'DEBIT'){
      if (amount < this.balance){
        this.accountService.debit(this.accountId, amount, description).subscribe({
          next : (data)=>{
            alert("Success Debit")
            this.showAccountOperations(this.accountId)
          },
          error : err => {
            console.log(err);
          }
        });
      }else {
        alert("Balance not sufficient")
      }

    }
    else if (operationType == 'CREDIT'){
      this.accountService.credit(this.accountId, amount, description).subscribe({
        next : (data)=>{
          alert("Success Credit")
          this.showAccountOperations(this.accountId)
        },
        error : err => {
          console.log(err);
        }
      });
    }
    else if (operationType == 'TRANSFER' && accountDestination!=this.accountId){
      this.accountService.transfer(this.accountId,accountDestination, amount, description).subscribe({
        next : (data)=>{
          alert("Success Transfer")
          this.showAccountOperations(this.accountId)
        },
        error : err => {
          console.log(err);
        }
      });
    }else if (accountDestination==this.accountId){
      alert("Le Compte destinataire doit etre different de compte actuelle ")
    }
    this.operationFormGroup.reset();

  }
}

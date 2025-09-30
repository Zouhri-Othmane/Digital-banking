import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {BankAccount} from "../model/BanckAccount.model";
import {CustomerService} from "../services/customer.service";
import {AsyncPipe, DatePipe, NgForOf, NgIf} from "@angular/common";
import {HttpClientModule} from "@angular/common/http";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {AccountsService} from "../services/accounts.service";
import {AuthService} from "../services/auth.service";

@Component({
  selector: 'app-customer-accounts',
  standalone: true,
  imports: [
    HttpClientModule,
    NgIf,
    NgForOf,
    DatePipe,
    AsyncPipe,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './customer-accounts.component.html',
  styleUrl: './customer-accounts.component.css',
  providers: [CustomerService,AccountsService]
})
export class CustomerAccountsComponent implements OnInit{
  customerId! : number ;
  currentAccounts: BankAccount[] = [];
  savingAccounts: BankAccount[] = [];
  accounts: any[] = [];
  constructor(private route : ActivatedRoute,
              private customerService: CustomerService,
              private accountService : AccountsService,
              private router : Router,
              public authService : AuthService) {
  }

  ngOnInit() {
    this.customerId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.customerId) {
      this.loadCustomerAccounts();
    }
  }

  /*private loadCustomerAccounts():void {
    this.customerService.getAccountsCustomer(this.customerId!).subscribe({
      next: (data) => {
        this.accounts = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des comptes :', err);
      }
    });

  }*/
  private loadCustomerAccounts(): void {
    this.customerService.getAccountsCustomer(this.customerId!).subscribe({
      next: (data) => {
        // Séparer les comptes en fonction de leur type
        this.currentAccounts = data.filter(account => account.type === 'CurrentAccount');
        this.savingAccounts = data.filter(account => account.type === 'SavingAccount');
      },
      error: (err) => {
        console.error('Erreur lors du chargement des comptes :', err);
      }
    });
  }

  handleDeleteAccount(accountId : string) {
    if (confirm('Voulez-vous vraiment supprimer ce compte ?')) {
      this.accountService.deleteAccount(accountId).subscribe({
        next: () => {
          // Rafraîchir la liste des comptes après suppression
          this.accounts = this.accounts.filter(account => account.id !== accountId);
          this.loadCustomerAccounts()
        },
        error: (err) => {
          console.error('Erreur lors de la suppression du compte :', err);
        }
      });
    }

  }

  handleAccountOperation(account: BankAccount) {
    this.router.navigateByUrl("admin/account-operations/"+account.id);

  }

  addAccount(customerId: number) {
    this.router.navigateByUrl("admin/new-account/"+customerId)

  }
}

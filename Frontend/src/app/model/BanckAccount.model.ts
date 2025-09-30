export interface BankAccount {
  id: string;
  balance: number;
  createdate: Date;
  status: string;
  type: string;  // CurrentAccount ou SavingAccount
  overDraft?: number;  // Seulement pour CurrentAccount
  interestRate?: number;  // Seulement pour SavingAccount
}

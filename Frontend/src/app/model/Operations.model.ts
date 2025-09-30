export interface Operations {
  id: number;
  amount: number;
  operationDate: Date;
  type: string;  // CurrentAccount ou SavingAccount
}

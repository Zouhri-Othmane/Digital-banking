package com.example.dtos;

import com.example.enums.AccountStatus;
import lombok.Data;
import java.util.Date;

@Data

public class SavingBankAccountDTO extends BankAccountDTO {
    private String id;
    private double balance;
    private Date createdate;
    private AccountStatus status;
    private CustomerDTO customerDTO;
    private double interestRate;

}

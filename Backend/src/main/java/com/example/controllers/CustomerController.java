package com.example.controllers;

import com.example.dtos.CurrentBankAccountDTO;
import com.example.dtos.CustomerDTO;
import com.example.dtos.SavingBankAccountDTO;
import com.example.entities.BankAccount;
import com.example.services.BankAccountService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@Slf4j
@CrossOrigin("*")
public class CustomerController {
    private BankAccountService bankAccountService;

    @GetMapping("/customers")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public List<CustomerDTO> customers(){
        return bankAccountService.listCustomers();
    }

    @GetMapping("/customers/search")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public List<CustomerDTO> searchCustomers(@RequestParam(name = "keyword", defaultValue = "") String keyword){
        return bankAccountService.searchCustomers("%"+keyword+"%");
    }

    @GetMapping("/customers/{id}")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public CustomerDTO getCustomer(@PathVariable(name = "id") Long customerId){
        return bankAccountService.getCustomer(customerId);
    }

    @PostMapping("/customers")
    @PreAuthorize("hasAuthority('SCOPE_ADMIN')")
    public CustomerDTO saveCustomer(@RequestBody CustomerDTO customerDTO){
        return bankAccountService.saveCustomer(customerDTO);
    }

    @PutMapping("/customers/{customerId}")
    @PreAuthorize("hasAuthority('SCOPE_ADMIN')")
    public CustomerDTO updateCustomer(@PathVariable Long customerId, @RequestBody CustomerDTO customerDTO){
        customerDTO.setId(customerId);
        return bankAccountService.updateCustomer(customerDTO);
    }

    @DeleteMapping("/customers/{customerId}")
    @PreAuthorize("hasAuthority('SCOPE_ADMIN')")
    public void deleteCustomer(@PathVariable Long customerId){
        bankAccountService.deleteCustomer(customerId);
    }

    @GetMapping("/customers/{customerId}/accounts")
    @PreAuthorize("hasAuthority('SCOPE_USER')")
    public List<BankAccount> getCustomerAccounts(@PathVariable Long customerId){
        return bankAccountService.getAccountsByCustomer(customerId);

    }

    @PostMapping("/customers/{customerId}/addCurrentAccount")
    @PreAuthorize("hasAuthority('SCOPE_ADMIN')")
    public CurrentBankAccountDTO addCurrentBankAccount( @RequestBody CurrentBankAccountDTO currentBankAccountDTO,@PathVariable Long customerId){
        return bankAccountService.saveCurrantBankAccount(currentBankAccountDTO.getBalance(), currentBankAccountDTO.getOverDraft(), customerId);
    }

    @PostMapping("/customers/{customerId}/addSavingAccount")
    @PreAuthorize("hasAuthority('SCOPE_ADMIN')")
    public SavingBankAccountDTO addSavingBankAccount(@RequestBody double balance, @RequestBody double interestRate, @PathVariable Long customerId){
        return bankAccountService.saveSavingBankAccount(balance, interestRate, customerId);
    }


}

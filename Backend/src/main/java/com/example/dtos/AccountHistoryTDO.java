package com.example.dtos;

import lombok.Data;

import java.util.List;

@Data
public class AccountHistoryTDO {
    private String accountId;
    private double balance;
    private int currentPage;
    private int totalPages;
    private int pageSize;
    private List<AccountOperationDTO> accountOperationDTOS;
}

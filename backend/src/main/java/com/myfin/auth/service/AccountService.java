package com.myfin.auth.service;

import com.myfin.auth.entity.Account;
import com.myfin.auth.entity.Transaction;
import com.myfin.auth.repository.AccountRepository;
import com.myfin.auth.repository.TransactionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AccountService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    public Account createAccount(Long userId) {

        Account account = new Account();

        account.setUserId(userId);
        account.setAccountNumber(UUID.randomUUID().toString());
        account.setBalance(0);

        return accountRepository.save(account);
    }

    public Account getAccountByUserId(Long userId) {
        return accountRepository.findByUserId(userId);
    }

    public String deposit(Long userId, double amount) {

        Account account = accountRepository.findByUserId(userId);

        if (account == null) {
            return "Account not found";
        }

        // Update balance
        account.setBalance(account.getBalance() + amount);
        accountRepository.save(account);

        // Save transaction
        Transaction transaction = new Transaction();
        transaction.setAccountId(account.getId());
        transaction.setType("DEPOSIT");
        transaction.setAmount(amount);
        transaction.setTransactionId(UUID.randomUUID().toString());
        transaction.setDate(LocalDateTime.now());

        transactionRepository.save(transaction);

        return "Deposit Successful";
    }

    public String withdraw(Long userId, double amount) {

        Account account = accountRepository.findByUserId(userId);

        if (account == null) {
            return "Account not found";
        }

        if (account.getBalance() < amount) {
            return "Insufficient balance";
        }

        account.setBalance(account.getBalance() - amount);
        accountRepository.save(account);

        Transaction transaction = new Transaction();
        transaction.setAccountId(account.getId());
        transaction.setType("WITHDRAW");
        transaction.setAmount(amount);
        transaction.setTransactionId(UUID.randomUUID().toString());
        transaction.setDate(LocalDateTime.now());

        transactionRepository.save(transaction);

        return "Withdrawal Successful";
    }

    public String transfer(Long senderUserId, Long receiverUserId, double amount) {

        Account sender = accountRepository.findByUserId(senderUserId);
        Account receiver = accountRepository.findByUserId(receiverUserId);

        if (sender == null || receiver == null) {
            return "Account not found";
        }

        if (sender.getBalance() < amount) {
            return "Insufficient balance";
        }

        // deduct from sender
        sender.setBalance(sender.getBalance() - amount);
        accountRepository.save(sender);

        // add to receiver
        receiver.setBalance(receiver.getBalance() + amount);
        accountRepository.save(receiver);

        // sender transaction
        Transaction t1 = new Transaction();
        t1.setAccountId(sender.getId());
        t1.setType("TRANSFER_OUT");
        t1.setAmount(amount);
        t1.setTransactionId(UUID.randomUUID().toString());
        t1.setDate(LocalDateTime.now());
        transactionRepository.save(t1);

        // receiver transaction
        Transaction t2 = new Transaction();
        t2.setAccountId(receiver.getId());
        t2.setType("TRANSFER_IN");
        t2.setAmount(amount);
        t2.setTransactionId(UUID.randomUUID().toString());
        t2.setDate(LocalDateTime.now());
        transactionRepository.save(t2);

        return "Transfer Successful";
    }

    public double getBalance(Long userId) {

        Account account = accountRepository.findByUserId(userId);

        if(account != null) {
            return account.getBalance();
        }

        return 0;
    }
}
package com.myfin.auth.controller;

import com.myfin.auth.entity.Notification;
import com.myfin.auth.repository.NotificationRepository;
import com.myfin.auth.service.AccountService;
import com.myfin.auth.repository.TransactionRepository;
import com.myfin.auth.entity.Transaction;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transaction")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionController {

    @Autowired
    private AccountService accountService;

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @PostMapping("/deposit")
    public String deposit(@RequestParam Long userId, @RequestParam double amount) {
        return accountService.deposit(userId, amount);
    }

    @PostMapping("/withdraw")
    public String withdraw(@RequestParam Long userId, @RequestParam double amount) {

        String result = accountService.withdraw(userId, amount);

        double balance = accountService.getBalance(userId);

        if(balance == 0) {

            Notification n = new Notification();
            n.setUserId(userId);
            n.setMessage("Account balance reached zero");
            n.setReadStatus(false);

            notificationRepository.save(n);
        }

        return result;
    }

    @PostMapping("/transfer")
    public String transfer(@RequestParam Long senderUserId,
                           @RequestParam Long receiverUserId,
                           @RequestParam double amount) {

        return accountService.transfer(senderUserId, receiverUserId, amount);

    }

    @GetMapping("/history/{accountId}")
    public List<Transaction> getTransactionHistory(@PathVariable Long accountId) {
        return transactionRepository.findByAccountId(accountId);
    }
}
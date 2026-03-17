package com.myfin.auth.controller;

import com.myfin.auth.entity.Account;
import com.myfin.auth.service.AccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.myfin.auth.entity.User;
import com.myfin.auth.repository.UserRepository;

@RestController
@RequestMapping("/account")
@CrossOrigin(origins = "http://localhost:3000")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/create")
    public Account createAccount(@RequestParam Long userId) {
        return accountService.createAccount(userId);
    }

    @GetMapping("/{userId}")
    public Account getAccount(@PathVariable Long userId) {
        return accountService.getAccountByUserId(userId);
    }

    @GetMapping("/email/{email}")
    public Account getAccountByEmail(@PathVariable String email) {

        User user = userRepository.findByEmail(email).orElseThrow();
        return accountService.getAccountByUserId(user.getId());

    }
}
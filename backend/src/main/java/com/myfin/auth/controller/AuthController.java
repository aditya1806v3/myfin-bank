package com.myfin.auth.controller;

import com.myfin.auth.entity.User;
import com.myfin.auth.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return authService.registerUser(user);
    }
    @PostMapping("/login")
    public String login(@RequestBody User user) {
        return authService.loginUser(user.getEmail(), user.getPassword());
    }
}
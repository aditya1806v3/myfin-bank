package com.myfin.auth.service;

import com.myfin.auth.entity.User;
import com.myfin.auth.repository.UserRepository;
import com.myfin.auth.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AccountService accountService;

    public User registerUser(User user) {

        if(userRepository.findByEmail(user.getEmail()).isPresent()){
            throw new RuntimeException("Email already registered");
        }

        user.setActive(true);
        user.setRole("CUSTOMER");

        User savedUser = userRepository.save(user);

        accountService.createAccount(savedUser.getId());

        return savedUser;
    }

    public String loginUser(String email, String password) {

        Optional<User> userOptional = userRepository.findByEmail(email);

        if(userOptional.isEmpty()){
            return "User not found";
        }

        User user = userOptional.get();

        if(!user.isActive()){
            return "Account is deactivated";
        }

        if(!user.getPassword().equals(password)){
            return "Invalid password";
        }
        return JwtUtil.generateToken(user.getEmail(), user.getRole());
    }
}
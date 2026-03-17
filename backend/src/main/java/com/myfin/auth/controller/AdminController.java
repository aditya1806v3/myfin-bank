package com.myfin.auth.controller;

import com.myfin.auth.entity.User;
import com.myfin.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users")
    public List<User> getAllUsers(){
        return userRepository.findAll();
    }

    @PutMapping("/activate/{id}")
    public User activateUser(@PathVariable Long id){

        User user = userRepository.findById(id).orElseThrow();

        user.setActive(true);

        return userRepository.save(user);
    }

    @PutMapping("/deactivate/{id}")
    public User deactivateUser(@PathVariable Long id){

        User user = userRepository.findById(id).orElseThrow();

        user.setActive(false);

        return userRepository.save(user);
    }
}
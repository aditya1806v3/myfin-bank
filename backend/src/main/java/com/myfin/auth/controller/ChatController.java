package com.myfin.auth.controller;

import com.myfin.auth.entity.Message;
import com.myfin.auth.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/chat")
@CrossOrigin
public class ChatController {

    @Autowired
    private MessageRepository messageRepository;

    @PostMapping("/send")
    public Message sendMessage(@RequestBody Message message){

        message.setTimestamp(LocalDateTime.now());

        return messageRepository.save(message);
    }

    @GetMapping("/all")
    public List<Message> getAllMessages(){

        return messageRepository.findAll();
    }

    @GetMapping("/user/{userId}")
    public List<Message> getUserMessages(@PathVariable Long userId){

        return messageRepository.findBySenderIdOrReceiverId(userId,userId);
    }

}

package com.myfin.auth.controller;

import com.myfin.auth.entity.Notification;
import com.myfin.auth.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notification")
@CrossOrigin(origins = "http://localhost:3000")
public class NotificationController {

    @Autowired
    private NotificationRepository notificationRepository;

    @GetMapping("/user/{userId}")
    public List<Notification> getUserNotifications(@PathVariable Long userId) {
        return notificationRepository.findByUserId(userId);
    }

    @PostMapping("/send")
    public Notification sendNotification(@RequestBody Notification notification) {
        notification.setReadStatus(false);
        return notificationRepository.save(notification);
    }
}
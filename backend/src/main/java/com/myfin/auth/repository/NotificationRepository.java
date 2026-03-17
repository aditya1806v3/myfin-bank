package com.myfin.auth.repository;

import com.myfin.auth.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification,Long> {
    List<Notification> findByUserId(Long userId);
}

package com.myfin.auth.repository;

import com.myfin.auth.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, Long> {

    Account findByUserId(Long userId);

}
package com.myfin.auth.controller;

import com.myfin.auth.entity.Investment;
import com.myfin.auth.repository.InvestmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/investment")
@CrossOrigin
public class InvestmentController {

    @Autowired
    private InvestmentRepository investmentRepository;

    @PostMapping("/create")
    public Investment createInvestment(@RequestBody Investment investment){

        investment.setStatus("ACTIVE");

        return investmentRepository.save(investment);
    }

    @GetMapping("/user/{userId}")
    public List<Investment> getUserInvestments(@PathVariable Long userId) {

        return investmentRepository.findByUserId(userId);
    }
}

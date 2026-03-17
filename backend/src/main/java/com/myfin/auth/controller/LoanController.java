package com.myfin.auth.controller;

import com.myfin.auth.entity.Notification;
import com.myfin.auth.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.myfin.auth.service.LoanService;
import com.myfin.auth.repository.LoanRepository;
import com.myfin.auth.entity.Loan;

import java.util.List;

@RestController
@RequestMapping("/loan")
@CrossOrigin
public class LoanController {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private LoanService loanService;

    @Autowired
    private LoanRepository loanRepository;

    @PostMapping("/apply")
    public Loan applyLoan(@RequestBody Loan loan){

        double emi = loanService.calculateEMI(
                loan.getLoanAmount(),
                loan.getInterestRate(),
                loan.getTenureMonths()
        );

        loan.setEmi(emi);
        loan.setStatus("PENDING");

        return loanRepository.save(loan);
    }
    @GetMapping("/user/{userId}")
    public List<Loan> getUserLoans(@PathVariable Long userId){
        return loanRepository.findByUserId(userId);
    }
    @PutMapping("/approve/{id}")
    public Loan approveLoan(@PathVariable Long id) {

        Loan loan = loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        loan.setStatus("APPROVED");

        loanRepository.save(loan);

        Notification n = new Notification();
        n.setUserId(loan.getUserId());
        n.setMessage("Your loan has been approved");
        n.setReadStatus(false);

        notificationRepository.save(n);

        return loan;
    }
    @PutMapping("/reject/{id}")
    public Loan rejectLoan(@PathVariable Long id) {

        Loan loan = loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        loan.setStatus("REJECTED");

        return loanRepository.save(loan);
    }
    @GetMapping("/all")
    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

}
package com.myfin.auth.service;
import org.springframework.stereotype.Service;


@Service
public class LoanService {

    public double calculateEMI(double principal, double rate, int months) {

        double r = rate / (12 * 100);

        double emi = (principal * r * Math.pow(1 + r, months)) /
                (Math.pow(1 + r, months) - 1);

        return emi;
    }

}
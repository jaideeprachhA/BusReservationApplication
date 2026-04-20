package com.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Reservation;
import com.demo.model.User;
import com.demo.service.ReservationService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/user/reservations")
public class UserReservationController {

	@Autowired
    private ReservationService reservationService;

    @PostMapping("/book")
    public ResponseEntity<Reservation> bookTicket(@RequestParam Long busId,
                                                  @RequestParam int seats,
                                                  HttpSession session) {

        User user = (User) session.getAttribute("user");
        if (user == null) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }

        Reservation reservation =
                reservationService.bookTicket(busId, seats, user.getUserId(), null);

        return new ResponseEntity<>(reservation, HttpStatus.CREATED);
    }

    @PostMapping("/payment")
    public ResponseEntity<String> simulatePayment(HttpSession session) {

        return new ResponseEntity<>("Payment Successful", HttpStatus.OK);
    }
}

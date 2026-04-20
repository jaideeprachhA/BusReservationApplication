package com.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Reservation;
import com.demo.service.ReservationService;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins="http://localhost:3000")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    // View reservations of a user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Reservation>> getUserReservations(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                reservationService.getUserReservations(userId)
        );
    }

    // Cancel reservation
    @PutMapping("/cancel/{reservationId}")
    public ResponseEntity<Reservation> cancelReservation(
            @PathVariable Long reservationId) {

        return ResponseEntity.ok(
                reservationService.cancelReservation(reservationId)
        );
    }
}

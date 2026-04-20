package com.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Reservation;
import com.demo.service.ReservationService;

@RestController
@RequestMapping("/api/journey")
@CrossOrigin(origins="http://localhost:3000")
public class JourneyController {

	@Autowired
	private ReservationService reservationService;
	
	// Start journey
	@PutMapping("/start/{reservationId}")
	public ResponseEntity<Reservation> startJourney(
			@PathVariable Long reservationId) {
		
		return ResponseEntity.ok(
				reservationService.startJourney(reservationId)
	        );
	}
	//End journey
	@PutMapping("/end/{reservationId}")
	public ResponseEntity<Reservation> endJourney(
			@PathVariable Long reservationId) {
		return ResponseEntity.ok(
				reservationService.endJourney(reservationId)
	        );
	}
}

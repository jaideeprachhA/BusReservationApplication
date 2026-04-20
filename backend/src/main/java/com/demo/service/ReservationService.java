package com.demo.service;

import java.time.LocalDate;
import java.util.List;

import com.demo.model.Reservation;

public interface ReservationService {

	Reservation bookTicket(Long busId, int seatsRequested, Long userId, LocalDate journeyDate);

	List<Reservation> getUserReservations(Long userId);
	
	Reservation cancelReservation(Long reservationId);

	Reservation startJourney(Long reservationId);
	
	Reservation endJourney(Long reservationId);
	
}

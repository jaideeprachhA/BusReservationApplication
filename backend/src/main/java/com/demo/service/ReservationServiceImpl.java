package com.demo.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.dao.BusDao;
import com.demo.dao.ReservationDao;
import com.demo.dao.UserDao;
import com.demo.model.Bus;
import com.demo.model.Reservation;
import com.demo.model.User;

@Service
public class ReservationServiceImpl implements ReservationService {

	@Autowired
	private BusDao busDao;

	@Autowired
	private UserDao userDao;

	@Autowired
	private ReservationDao reservationDao;

//	@Override
//	public Reservation bookTicket(Long busId, int seatsRequested, Long userId) {
//
//		Bus bus = busDao.findById(busId)
//                .orElseThrow(() -> new RuntimeException("Bus not found"));
//
//        if (bus.getAvailableSeats() < seatsRequested) {
//            throw new RuntimeException("Seats not available");
//        }
//        
//        User user = userDao.findById(userId)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        // reduce seats
//        bus.setAvailableSeats(bus.getAvailableSeats() - seatsRequested);
//        busDao.save(bus);
//		
//        Reservation reservation = new Reservation();
//        reservation.setBus(bus);
//        reservation.setUser(user);
//        reservation.setSeatsRequested(seatsRequested);
//        reservation.setReservationStatus("CONFIRMED");
//        reservation.setReservationDate(LocalDate.now());
//        reservation.setReservationTime(LocalTime.now());
//        reservation.setJourneyStarted(false);
//        reservation.setJourneyEnded(false);
//
//        return reservationDao.save(reservation);
//	}

	@Override
	public List<Reservation> getUserReservations(Long userId) {
		User user = userDao.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

		return reservationDao.findByUser(user);
	}

	@Override
	public Reservation cancelReservation(Long reservationId) {
		Reservation reservation = reservationDao.findById(reservationId)
				.orElseThrow(() -> new RuntimeException("Reservation not found"));

		if (reservation.getReservationStatus().equalsIgnoreCase("CANCELLED")) {
			throw new RuntimeException("Reservation already cancelled");
		}

		// Seat rollback
		Bus bus = reservation.getBus();
		bus.setAvailableSeats(bus.getAvailableSeats() + reservation.getSeatsRequested());
		busDao.save(bus);

		reservation.setReservationStatus("CANCELLED");

		return reservationDao.save(reservation);
	}

	@Override
	public Reservation startJourney(Long reservationId) {

		Reservation reservation = reservationDao.findById(reservationId)
				.orElseThrow(() -> new RuntimeException("Reservation not found"));

		if (reservation.isJourneyStarted()) {
			throw new RuntimeException("Journey already started");
		}

		reservation.setJourneyStarted(true);
		reservation.setJourneyEnded(false);

		return reservationDao.save(reservation);
	}

	@Override
	public Reservation endJourney(Long reservationId) {

		Reservation reservation = reservationDao.findById(reservationId)
				.orElseThrow(() -> new RuntimeException("Reservation not found"));

		if (!reservation.isJourneyStarted()) {
			throw new RuntimeException("Journey not started yet");
		}

		if (reservation.isJourneyEnded()) {
			throw new RuntimeException("Journey already ended");
		}

		reservation.setJourneyEnded(true);

		return reservationDao.save(reservation);
	}

	@Override
	public Reservation bookTicket(Long busId, int seatsRequested, Long userId, LocalDate journeyDate) {

		Bus bus = busDao.findById(busId).orElseThrow(() -> new RuntimeException("Bus not found"));

		if (bus.getAvailableSeats() < seatsRequested) {
			throw new RuntimeException("Seats not available");
		}

		User user = userDao.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));

		bus.setAvailableSeats(bus.getAvailableSeats() - seatsRequested);
		busDao.save(bus);

		Reservation reservation = new Reservation();
		reservation.setBus(bus);
		reservation.setUser(user);
		reservation.setSeatsRequested(seatsRequested);
		reservation.setReservationStatus("CONFIRMED");
		reservation.setReservationDate(LocalDate.now());
		reservation.setReservationTime(LocalTime.now());
		reservation.setJourneyDate(journeyDate); // ⭐
		reservation.setJourneyStarted(false);
		reservation.setJourneyEnded(false);

		return reservationDao.save(reservation);
	}

}

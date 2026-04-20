package com.demo.dao;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.demo.model.Reservation;
import com.demo.model.User;

public interface ReservationDao extends JpaRepository<Reservation, Long>{

	List<Reservation> findByUser(User user);

	long countByReservationDate(LocalDate reservationDate);

//	int countBookedSeats(Long busId, LocalDate journeyDate);
	
}


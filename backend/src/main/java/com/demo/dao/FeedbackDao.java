package com.demo.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.demo.model.Feedback;
import com.demo.model.Reservation;

public interface FeedbackDao extends JpaRepository<Feedback, Long> {

	boolean existsByReservation(Reservation reservation);
}

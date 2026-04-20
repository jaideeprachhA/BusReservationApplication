package com.demo.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.dao.FeedbackDao;
import com.demo.dao.ReservationDao;
import com.demo.model.Feedback;
import com.demo.model.Reservation;

@Service
public class FeedbackServiceImpl implements FeedbackService {
	@Autowired
	private FeedbackDao feedbackDao;

	@Autowired
	private ReservationDao reservationDao;

	@Override
	public Feedback addFeedback(Long reservationId, Feedback feedback) {

		Reservation reservation = reservationDao.findById(reservationId)
				.orElseThrow(() -> new RuntimeException("Reservation not found"));

		if (!reservation.isJourneyStarted() || !reservation.isJourneyEnded()) {
			throw new RuntimeException("Feedback allowed only after journey end");
		}

		if (feedbackDao.existsByReservation(reservation)) {
			throw new RuntimeException("Feedback already submitted");
		}

		feedback.setReservation(reservation);
		feedback.setUser(reservation.getUser());
		feedback.setBus(reservation.getBus());
		feedback.setFeedbackDate(LocalDate.now());

		return feedbackDao.save(feedback);
	}

	@Override
	public List<Feedback> getAllFeedbacks() {
		return feedbackDao.findAll();
	}

	@Override
	public void deleteFeedback(Long feedbackId) {
		feedbackDao.deleteById(feedbackId);
	}
}
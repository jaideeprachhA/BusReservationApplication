package com.demo.service;

import java.util.List;

import com.demo.model.Feedback;

public interface FeedbackService {
	
	Feedback addFeedback(Long reservationId, Feedback feedback);

    List<Feedback> getAllFeedbacks();

    void deleteFeedback(Long feedbackId);

}

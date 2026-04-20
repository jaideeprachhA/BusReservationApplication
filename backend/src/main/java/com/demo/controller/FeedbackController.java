package com.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Feedback;
import com.demo.service.FeedbackService;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins="http://localhost:3000")
public class FeedbackController {

    @Autowired
    private FeedbackService feedbackService;

    //User submits feedback
    @PostMapping("/add/{reservationId}")
    public ResponseEntity<Feedback> addFeedback(
            @PathVariable Long reservationId,
            @RequestBody Feedback feedback) {

        return new ResponseEntity<>(
                feedbackService.addFeedback(reservationId, feedback),
                HttpStatus.CREATED
        );
    }

    // Admin views all feedback
    @GetMapping("/admin/all")
    public ResponseEntity<List<Feedback>> getAllFeedbacks() {
        return ResponseEntity.ok(feedbackService.getAllFeedbacks());
    }

    //Admin deletes feedback
    @DeleteMapping("/admin/delete/{feedbackId}")
    public ResponseEntity<String> deleteFeedback(
            @PathVariable Long feedbackId) {

        feedbackService.deleteFeedback(feedbackId);
        return ResponseEntity.ok("Feedback deleted successfully");
    }
}
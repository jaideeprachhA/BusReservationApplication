package com.demo.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name="feedback")
@Data
public class Feedback {
		
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long feedbackId;
	
	private int driverRating; 
	private int serviceRating; 
	private int overallRating;
	 
	private String comments; 
	private LocalDate feedbackDate;
	private String submittedAt;
	
	//Many feedbacks ->one user
	@ManyToOne
	@JoinColumn(name="user_id")
	private User user;
	
	//Many feedbacks -> one bus
	@ManyToOne
	@JoinColumn(name = "bus_id")
	private Bus bus;
	
	//Many feedbacks -. one reservation
	@ManyToOne
	@JoinColumn(name = "reservation_id")
	private Reservation reservation; 

}

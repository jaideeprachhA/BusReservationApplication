package com.demo.model;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name ="reservations")
@Data
public class Reservation {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long reservationId; 
	
	private String reservationStatus; //Confirmed, Cancelled
	private String reservationType; //Online, Offline
	
	private LocalDate reservationDate;
	private LocalTime reservationTime; 
	
	private String source; 
	private String destination;
	
	private int seatsRequested;
	
	private boolean journeyStarted; 
	private boolean journeyEnded; 
	
	@ElementCollection
	private List<Integer> seatNumbers;
	
	private LocalDate journeyDate;
	
	//Many reservations  belongs to one Bus
	@ManyToOne
	@JoinColumn(name="bus_id")
	private Bus bus;
	
	//Many reservations -> one user
	@ManyToOne
	@JoinColumn(name="user_id")
	private User user;
}

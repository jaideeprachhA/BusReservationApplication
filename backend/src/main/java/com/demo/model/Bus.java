package com.demo.model;

import java.time.LocalTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Entity
@Table(name="buses")
@Data
public class Bus {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long busId; 
	
	@NotBlank(message="Bus name is required")
	private String busName; 
	
	@NotBlank(message = "Driver name is required")
	private String driverName;
	
	@NotBlank(message = "Bus type is required")
	private String busType; //AC /Non-Ac / Sleeper / Semi-Sleeper
	
	@NotNull(message = "Arrival time is required")
	private LocalTime arrivalTime;
	
	@NotNull(message = "Departure time is required")
	private LocalTime departureTime; 
	
	@Min(value = 1, message = "Seats must be greater than 0")
	private int seats; 
	
	@Min(value = 0, message = "Available seats cannot be negative")
	private int availableSeats; 
	
	@Min(value = 1, message = "Price must be greater than 0")
	private double price; 
	
	//Many buses belong to one route
	@NotNull(message = "Route is required")
	@ManyToOne
	@JoinColumn(name = "route_id") //fk column
	private Route route;
}

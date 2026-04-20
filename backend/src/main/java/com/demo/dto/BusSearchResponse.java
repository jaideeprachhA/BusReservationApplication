package com.demo.dto;

import java.time.LocalTime;

import lombok.Data;

@Data
public class BusSearchResponse {
    private Long busId;
    private String busName;
    private String busType;
    private LocalTime departureTime;
    private LocalTime arrivalTime;
    private double price;
    private int availableSeats;
}
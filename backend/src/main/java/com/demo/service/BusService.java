package com.demo.service;

import java.time.LocalDate;
import java.util.List;

import com.demo.dto.BusSearchResponse;
import com.demo.model.Bus;

public interface BusService {
	
	Bus addBus(Bus bus);
	
	List<Bus> getAllBuses();
	
	Bus getBusById(Long busId);
	
	void deleteBus(Long busId);
	
	List<Bus> searchBuses(String routeFrom, String routeTo);

	List<Bus> getAvailableBuses();
	
	Bus updateBus(Long busId, Bus bus);
	
//	List<BusSearchResponse> searchBusesWithDate(
//	        String from,
//	        String to,
//	        LocalDate journeyDate);
}

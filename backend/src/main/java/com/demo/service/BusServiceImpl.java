package com.demo.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.dao.BusDao;
import com.demo.dao.ReservationDao;
import com.demo.dto.BusSearchResponse;
import com.demo.exceptions.ResourceNotFoundException;
import com.demo.model.Bus;

@Service
public class BusServiceImpl implements BusService {

	@Autowired
	private BusDao busDao;
	
	@Autowired
	private ReservationDao reservationDao;

	@Override
	public Bus addBus(Bus bus) {
		return busDao.save(bus);
	}

	@Override
	public List<Bus> getAllBuses() {
		return busDao.findAll();
	}

	@Override
	public Bus getBusById(Long busId) {
		return busDao.findById(busId).orElseThrow(() -> new RuntimeException("Bus not found"));
	}

	@Override
	public void deleteBus(Long busId) {
		busDao.deleteById(busId);
	}

	@Override
//	public List<Bus> searchBuses(String routeFrom, String routeTo) {
//
//		List<Bus> buses = busDao.findByRoute_RouteFromAndRoute_RouteTo(routeFrom, routeTo);
//
//		for (Bus bus : buses) {
//
//			long bookings = reservationDao.countByReservationDate(LocalDate.now());
//
//			if (bookings >= bus.getSeats()) {
//				bus.setAvailableSeats(0);
//			}
//		}
//
//		return buses;
//	}

	public List<Bus> searchBuses(String routeFrom, String routeTo) {
		return busDao.findByRoute_RouteFromAndRoute_RouteTo(routeFrom, routeTo);
	}

	@Override
	public List<Bus> getAvailableBuses() {
		return busDao.findByAvailableSeatsGreaterThan(0);
	}

	@Override
	public Bus updateBus(Long busId, Bus bus) {

		Bus exist = busDao.findById(busId).orElseThrow(() -> new ResourceNotFoundException("Bus not found " + busId));
		exist.setBusName(bus.getBusName());
		exist.setDriverName(bus.getDriverName());
		exist.setBusType(bus.getBusType());
		exist.setArrivalTime(bus.getArrivalTime());
		exist.setDepartureTime(bus.getDepartureTime());
		exist.setSeats(bus.getSeats());
		exist.setAvailableSeats(bus.getAvailableSeats());
		exist.setPrice(bus.getPrice());
		exist.setRoute(bus.getRoute());
		return busDao.save(exist);
	}
	
//	public List<BusSearchResponse> searchBusesWithDate(
//	        String from,
//	        String to,
//	        LocalDate journeyDate) {
//
//	    List<Bus> buses =
//	        busDao.findByRoute_RouteFromAndRoute_RouteTo(from, to);
//
//	    return buses.stream().map(bus -> {
//
//	        int booked =
//	        		reservationDao.countBookedSeats(bus.getBusId(), journeyDate);
//
//	        int available = bus.getSeats() - booked;
//
//	        BusSearchResponse dto = new BusSearchResponse();
//	        dto.setBusId(bus.getBusId());
//	        dto.setBusName(bus.getBusName());
//	        dto.setBusType(bus.getBusType());
//	        dto.setDepartureTime(bus.getDepartureTime());
//	        dto.setArrivalTime(bus.getArrivalTime());
//	        dto.setPrice(bus.getPrice());
//	        dto.setAvailableSeats(available);
//
//	        return dto;
//
//	    }).toList();
//	}

}

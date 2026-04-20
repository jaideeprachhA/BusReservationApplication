package com.demo.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.format.annotation.DateTimeFormat.ISO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.BusSearchResponse;
import com.demo.model.Bus;
import com.demo.service.BusService;

@RestController
@RequestMapping("/api/user/buses")
@CrossOrigin(origins="http://localhost:3000")
public class UserBusController {

	@Autowired
	private BusService busService;
	
	 // Search buses by route
    @GetMapping("/search")
    public ResponseEntity<List<Bus>> searchBuses(@RequestParam String routeFrom,
                                                 @RequestParam String routeTo) {

        List<Bus> buses = busService.searchBuses(routeFrom, routeTo);
        return new ResponseEntity<>(buses, HttpStatus.OK);
    }
    
//    @GetMapping("/search")
//    public ResponseEntity<List<BusSearchResponse>> search(
//            @RequestParam String routeFrom,
//            @RequestParam String routeTo,
//            @RequestParam @DateTimeFormat(iso = ISO.DATE) LocalDate journeyDate
//    ) {
//        return ResponseEntity.ok(
//            busService.searchBusesWithDate(routeFrom, routeTo, journeyDate)
//        );
//    }
    
    @GetMapping("/available")
    public ResponseEntity<List<Bus>> getAvailableBuses() {

        return new ResponseEntity<>(busService.getAvailableBuses(), HttpStatus.OK);
    }
}

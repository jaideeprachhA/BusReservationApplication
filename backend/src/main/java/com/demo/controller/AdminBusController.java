package com.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Bus;
import com.demo.service.BusService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin/buses")
@CrossOrigin(origins="http://localhost:3000")
public class AdminBusController  {

	private final BusService busService;
	
	public AdminBusController(BusService busService) {
        this.busService = busService;
    }

	// Add bus
	@PostMapping("/add") // http://localhost:8082/api/admin/buses/add
	public ResponseEntity<Bus> addBus(@Valid @RequestBody Bus bus) {

		Bus savedBus = busService.addBus(bus);
		return new ResponseEntity<>(savedBus, HttpStatus.CREATED);
	}

	// Get all buses
	@GetMapping("/all") // http://localhost:8082/api/admin/buses/all
	private ResponseEntity<List<Bus>> getAllBuses() {
		List<Bus> buses = busService.getAllBuses();
		return new ResponseEntity<>(buses, HttpStatus.OK);
	}

	// Get bus by id
	@GetMapping("/{busId}") // http://localhost:8082/api/admin/buses/{busId}
	private ResponseEntity<Bus> getBusById(@PathVariable Long busId) {
		Bus bus = busService.getBusById(busId);
		return new ResponseEntity<>(bus, HttpStatus.OK);
	}

	// Delete bus by id
	@DeleteMapping("/delete/{busId}") // http://localhost:8082/api/admin/buses/{busId}
	private ResponseEntity<String> deleteBus(@PathVariable Long busId) {
		busService.deleteBus(busId);
		return new ResponseEntity<>("Bus deleted successfully", HttpStatus.OK);
	}
	
	//Update by busId
	@PutMapping("/update/{busId}")
	public ResponseEntity<Bus> updateBus(@PathVariable Long busId,
			@RequestBody Bus bus){
		Bus updated = busService.updateBus(busId, bus);
		return ResponseEntity.ok(updated);
	}
}

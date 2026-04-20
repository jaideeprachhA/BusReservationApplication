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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Route;
import com.demo.service.RouteService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin/routes")
@CrossOrigin(origins = "http://localhost:3000")
public class RouteController {

	@Autowired
	private RouteService routeService;

	// Add route
	@PostMapping("/add") // http://localhost:8082/api/admin/routes/add
	public ResponseEntity<Route> addRoute(@Valid @RequestBody Route route) {

		Route saved = routeService.addRoute(route);
		return new ResponseEntity<>(saved, HttpStatus.CREATED);
	}

	// get all routes
	@GetMapping("/all")
	public ResponseEntity<List<Route>> getAllRoutes() {
		List<Route> routes = routeService.getAllRoutes();
		return ResponseEntity.ok(routes);
	}

	// get route by id
	@GetMapping("/{routeId}")
	public ResponseEntity<Route> getRouteByID(@PathVariable Long routeId) {
		Route route = routeService.getRouteByID(routeId);
		return ResponseEntity.ok(route);
	}

	// delete route by Id
	@DeleteMapping("delete/{routeId}")
	public ResponseEntity<String> deleteRoute(@PathVariable Long routeId) {
		routeService.deleteRoute(routeId);
		return ResponseEntity.ok("Route deleted successfully");
	}

	// Update existing route
	@PutMapping("/update/{routeId}") 
	public ResponseEntity<Route> updateRoute(@PathVariable Long routeId, @Valid @RequestBody Route route) {
		Route updated = routeService.updateRoute(routeId, route);
		return ResponseEntity.ok(updated);
	}
}

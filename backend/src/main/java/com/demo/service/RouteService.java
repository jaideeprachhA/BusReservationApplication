package com.demo.service;

import java.util.List;

import com.demo.model.Route;

public interface RouteService {
	
	Route addRoute(Route route);	
	
	List<Route> getAllRoutes();
	
	Route getRouteByID(Long routeId);
	
	void deleteRoute(Long routeId);
	
	Route updateRoute(Long routeId, Route route);
	
}

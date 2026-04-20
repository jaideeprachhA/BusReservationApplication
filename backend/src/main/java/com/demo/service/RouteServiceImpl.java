package com.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.dao.RouteDao;
import com.demo.exceptions.ResourceNotFoundException;
import com.demo.model.Route;

import jakarta.transaction.Transactional;

@Service
public class RouteServiceImpl implements RouteService {

	@Autowired
	private RouteDao routeDao;
	
	@Override
	public Route addRoute(Route route) {
		return routeDao.save(route);
	}

	@Override
	public List<Route> getAllRoutes() {
		return routeDao.findAll();
	}

	@Override
	public Route getRouteByID(Long routeId) {
		return routeDao.findById(routeId)
				.orElseThrow(()->new RuntimeException("Route not found"));
	}

	 @Override
	    @Transactional
	    public void deleteRoute(Long routeId) {

	        if (!routeDao.existsById(routeId)) {
	            throw new RuntimeException("Route not found with id: " + routeId);
	        }

	        routeDao.deleteById(routeId);
	    }

	@Override
	public Route updateRoute(Long routeId, Route route) {
		Route exist = routeDao.findById(routeId).orElseThrow(
				()->new ResourceNotFoundException("Route not found "+routeId));
		exist.setRouteFrom(route.getRouteFrom());
		exist.setRouteTo(route.getRouteTo());
		exist.setDistance(route.getDistance());
		
		return routeDao.save(exist);
	}

}

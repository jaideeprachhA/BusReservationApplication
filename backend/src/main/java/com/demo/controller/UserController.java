package com.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.User;
import com.demo.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

	private UserService service;
	
	public UserController(UserService service) {
		this.service = service;
	}
	
	@PostMapping("/register")// http://localhost:8082/api/user/register
	public ResponseEntity<User> registerUser(@Valid @RequestBody User user){
		
		User saved = service.registerUser(user);
		return new ResponseEntity<>(saved, HttpStatus.CREATED);
	}
	
	@PutMapping("/{userId}") // http://localhost:8082/api/user/{id}
	public ResponseEntity<User> updateUser(@PathVariable Long userId,
			@Valid @RequestBody User user){
		User updated = service.updateUser(userId, user);
		return ResponseEntity.ok(updated);
		
	}
	
	//GetAll Users
	@GetMapping("/all")
	ResponseEntity<List<User>> getAllUsers(){	
		List<User> users = service.getAllUsers();
		return ResponseEntity.ok(users);
	}
	
}

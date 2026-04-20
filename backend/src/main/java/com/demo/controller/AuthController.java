package com.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.LoginRequestDTO;
import com.demo.model.Admin;
import com.demo.model.User;
import com.demo.service.AdminService;
import com.demo.service.UserService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins="http://localhost:3000")
public class AuthController {

	@Autowired
	private AdminService adminService;

	@Autowired
	private UserService userService;

	@PostMapping("/admin/login") // http://localhost:8082/api/auth/admin/login
	public ResponseEntity<?> adminLogin(@RequestBody LoginRequestDTO request) {
		
		System.out.println("USERNAME FROM FRONTEND: " + request.getUsername());
	    System.out.println("PASSWORD FROM FRONTEND: " + request.getPassword());
		Admin admin = adminService.login(
				request.getUsername(), 
				request.getPassword()
		);
		
		if(admin!=null) {
			System.out.println("Admin name " + admin.getAdminUsername());
	        System.out.println("Admin password " + admin.getAdminPassword());
			return ResponseEntity.ok(admin);
		}
		return ResponseEntity
				.status(HttpStatus.UNAUTHORIZED)
				.body("Invalid Admin Credentials");
	}
	
	@PostMapping("/user/login") // http://localhost:8082/api/auth/user/login
	public ResponseEntity<?> userLogin(@RequestBody LoginRequestDTO request,
			HttpSession session){
		
		User user = userService.login(
				request.getUsername(),
				request.getPassword()
		);
		
		if(user!=null) {
			session.setAttribute("user", user);
			return ResponseEntity.ok(user);
		}
		return ResponseEntity
				.status(HttpStatus.UNAUTHORIZED)
				.body("Invalid user credentials");
	}
	
}

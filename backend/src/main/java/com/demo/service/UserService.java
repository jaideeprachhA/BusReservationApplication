package com.demo.service;

import java.util.List;

import com.demo.model.User;

public interface UserService {
	
	User registerUser(User user);
	
	User login(String usesrname, String password);
	
	User updateUser(Long userId, User user);
	
	User getUserById(Long userId);
		
	List<User> getAllUsers();
}

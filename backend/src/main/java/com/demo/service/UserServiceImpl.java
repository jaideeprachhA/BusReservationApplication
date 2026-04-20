package com.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.dao.UserDao;
import com.demo.exceptions.ResourceNotFoundException;
import com.demo.model.User;

@Service
public class UserServiceImpl implements UserService{

	private UserDao userDao;

	@Autowired
	public UserServiceImpl(UserDao userDao) {
		this.userDao = userDao;
	}
	
	@Override
	public User registerUser(User user) {
		return userDao.save(user);
	}
	
	@Override
	public User login(String username, String password) {
		return userDao.findByUserNameAndPassword(username, password);
	}

	@Override
	public User updateUser(Long userId, User user) {
		User exist = userDao.findById(userId).orElseThrow(
				()->new ResourceNotFoundException("User not found "+userId));
		
		exist.setUserName(user.getUserName());
		exist.setFirstName(user.getFirstName());
		exist.setLastName(user.getLastName());
		exist.setContact(user.getContact());
		exist.setEmail(user.getEmail());
		
		return userDao.save(exist);
	}

	@Override
	public User getUserById(Long userId) {
		return userDao.findById(userId)
				.orElseThrow(()->
				new ResourceNotFoundException("User not found with id "+userId));
	}

	@Override
	public List<User> getAllUsers() {
		// TODO Auto-generated method stub
		return userDao.findAll();
	}

}

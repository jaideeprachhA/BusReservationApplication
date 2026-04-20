package com.demo.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long userId; 
	
	@NotBlank(message="name is required")
	private String userName;
	@NotBlank(message="password is required")
	private String password; 
	
	private String firstName; 
	private String lastName;
	@NotBlank(message="contact is required")
	private String contact; 
	@NotBlank(message="email is required")
	private String email;
}

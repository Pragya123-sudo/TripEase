package com.tripease.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

import jakarta.persistence.Id;

@Entity
public class User {
	private String profilePic;
	private String description;
	
	public String getProfilePic() {
		return profilePic;
	}

	public void setProfilePic(String profilePic) {
		this.profilePic = profilePic;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}
	@Id
	@Column(name="email",length=45) 
private String email;
	@Column(name="password",length=45, nullable = false) 
private String password;
	@Column(name="name",length=50, nullable = false) 
private String name;
	@Column(name="phone",length=10, nullable = false) 
private String phone;
	@Column(name="city",length=100, nullable = false) 
private String city;



public User() {
	super();
	// TODO Auto-generated constructor stub
}

public String getEmail() {
	return email;
}

public void setEmail(String email) {
	this.email = email;
}

public String getPassword() {
	return password;
}

public void setPassword(String password) {
	this.password = password;
}

public String getName() {
	return name;
}

public void setName(String name) {
	this.name = name;
}

public String getPhone() {
	return phone;
}

public void setPhone(String phone) {
	this.phone = phone;
}

public String getCity() {
	return city;
}

public void setCity(String city) {
	this.city = city;
}

}

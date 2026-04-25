package com.tripease.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tripease.model.User;

public interface UserRegRepository extends JpaRepository<User, String>{

}

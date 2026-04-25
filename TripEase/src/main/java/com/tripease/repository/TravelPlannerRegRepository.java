package com.tripease.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tripease.model.TravelPlanner;

public interface TravelPlannerRegRepository extends JpaRepository<TravelPlanner, String>{
	TravelPlanner findByEmail(String email);
}

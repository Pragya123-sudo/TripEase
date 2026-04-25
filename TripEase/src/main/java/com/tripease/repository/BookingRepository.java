package com.tripease.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tripease.model.Booking;

public interface BookingRepository extends JpaRepository<Booking, Integer>{
	public List<Booking>findByPlannerEmail(String plannerEmail);
	public List<Booking>findByUserEmail(String userEmail);
}
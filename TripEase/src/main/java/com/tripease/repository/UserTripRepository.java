package com.tripease.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.tripease.mapper.TripMapper;
import com.tripease.model.TripPackage;

@Repository
public class UserTripRepository {
	
	@Autowired
	private JdbcTemplate jdbcTemplate;

	public List<TripPackage> getTrips(String plannerEmail) {

	    //String sql = "SELECT * FROM trip_package WHERE planner_email = ? and trip_status='active' ";
		String sql = "SELECT * FROM trip_package WHERE planner_email = ? AND trip_status = 'active' ORDER BY id DESC";
	    return jdbcTemplate.query(sql, new TripMapper(), plannerEmail);
	}

}
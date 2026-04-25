package com.tripease.mapper;

import java.sql.Date;
import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;


import com.tripease.model.TripPackage;

public class TripMapper implements RowMapper<TripPackage> {
	
	TripPackage tripPackage=null;
	@Override
	public TripPackage mapRow(ResultSet rs, int rowNum) throws SQLException {
		
		System.out.println(rowNum);
		
		//variable Name
		//id, chargeper_person, trip_date, description, destination, duration, planner_email, trip_name, trip_status
		String plannerEmail=rs.getString("planner_email");
		String tripName=rs.getString("trip_name");
		String duration=rs.getString("duration");
		String chargeperperson=rs.getString("chargeper_person");
		String destination=rs.getString("destination");
		Date date=rs.getDate("trip_date");
		String tripStatus=rs.getString("trip_status");
		String description=rs.getString("description");
		tripPackage=new TripPackage(plannerEmail,tripName,destination,duration,chargeperperson,description,date,tripStatus);
		tripPackage.setId(rs.getInt("id"));
		return tripPackage;
	}
	
	

}

package com.tripease.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.tripease.dto.BookingDTO;

@Repository
public class BookingRequestRepository  {
	
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	public List<BookingDTO> fetchBookingDetails(String plannerEmail) {

		String sql = "SELECT b.booking_id, tp.trip_name, tp.duration, " +
	             "b.user_name, b.whatsapp_no, b.booking_request_date, " +
	             "b.total_person, b.booking_status, b.user_message " +   
	             "FROM trip_package tp " +
	             "JOIN booking b ON tp.id = b.trip_id " +
	             "WHERE b.planner_email = ? " +
	             "ORDER BY b.booking_id DESC LIMIT 10";

	    return jdbcTemplate.query(sql, new Object[]{plannerEmail}, (rs, rowNum) -> {
	        BookingDTO dto = new BookingDTO();

	        dto.setBookingId(rs.getInt("booking_id")); 
	        dto.setTripName(rs.getString("trip_name"));
	        dto.setUserMessage(rs.getString("user_message"));
	        dto.setUserName(rs.getString("user_name"));
	        dto.setWhatsappNo(rs.getString("whatsapp_no"));
	        dto.setBookingRequestDate(rs.getDate("booking_request_date"));
	        dto.setTotalPerson(rs.getInt("total_person"));
	        dto.setBookingStatus(rs.getString("booking_status"));

	        return dto;
	    });
	}

}
package com.tripease.mapper;


import com.tripease.dto.BookingDTO;
import com.tripease.model.Booking;
import com.tripease.model.TripPackage;

public class BookingMapper {

	
	
	
	public static BookingDTO toDTO(Booking booking, TripPackage tripPackage) {
		
	return new BookingDTO(  
			booking.getUserName(),
			booking.getWhatsappNo(),
			booking.getBookingId(),
			booking.getUserMessage(),
//			booking.getUserEmail(),
			booking.getBookingRequestDate(),
			tripPackage.getTripName(),
			booking.getTotalPerson(),
			tripPackage.getDuration(),
			booking.getBookingStatus()
			
			
			 
			);
	
	
	
	
	}
}
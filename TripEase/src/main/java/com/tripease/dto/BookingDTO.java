package com.tripease.dto;

import java.sql.Date;

public class BookingDTO {

     private String userName;
     private Integer bookingId;
     private String userMessage;
    private String whatsappNo;
    private Date bookingRequestDate;
    private String tripName;
    private Integer totalPerson;
    private String duration;
    private String bookingStatus;

    
    public BookingDTO() {
		super();
		// TODO Auto-generated constructor stub
	}

	public BookingDTO(String userName, String whatsappNo, Integer bookingId, String userMessage,
                      Date bookingRequestDate, String tripName, Integer totalPerson,
                      String duration, String bookingStatus) {
        super();
         this.userName = userName;
        this.whatsappNo = whatsappNo;
        this.bookingRequestDate = bookingRequestDate;
        this.tripName = tripName;
        this.totalPerson = totalPerson;
        this.duration = duration;
        this.bookingStatus = bookingStatus;
    }

    public Integer getBookingId() {
        return bookingId;
    }

    public void setBookingId(Integer bookingId) {
        this.bookingId = bookingId;
    }

    public String getUserMessage() {
		return userMessage;
	}

	public void setUserMessage(String userMessage) {
		this.userMessage = userMessage;
	}

	public String getUserName() {
        return userName;
    }
    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getWhatsappNo() {
        return whatsappNo;
    }
    public void setWhatsappNo(String whatsappNo) {
        this.whatsappNo = whatsappNo;
    }

    public Date getBookingRequestDate() {
        return bookingRequestDate;
    }
    public void setBookingRequestDate(Date bookingRequestDate) {
        this.bookingRequestDate = bookingRequestDate;
    }

    public String getTripName() {
        return tripName;
    }
    public void setTripName(String tripName) {
        this.tripName = tripName;
    }

    public Integer getTotalPerson() {
        return totalPerson;
    }
    public void setTotalPerson(Integer totalPerson) {
        this.totalPerson = totalPerson;
    }

    public String getDuration() {
        return duration;
    }
    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }
    public void setBookingStatus(String bookingStatus) {
        this.bookingStatus = bookingStatus;
    }
}
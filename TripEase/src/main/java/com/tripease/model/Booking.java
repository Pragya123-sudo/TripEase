package com.tripease.model;

import java.sql.Date;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Booking {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@JsonProperty("booking_id")
	private Integer bookingId;
	
	@Column(name="plannerEmail",length=45,nullable = false)
	private String plannerEmail;
	
	@Column(name="tripId",nullable=false)
	private Integer tripId;

	@Column(name="userEmail",length=45,nullable = false)
	private String userEmail;
	
	@Column(name="userName",length=45,nullable = false)
	private String userName;
	
	@Column(name="whatsappNo",length=45,nullable = false)
	private String whatsappNo;
	
	@Column(name="totalPerson",nullable = false)
	private Integer totalPerson;
	
	@Column(name="userMessage",length=400,nullable = false)
	private String userMessage;
	
	@Column(name="plannerResponse", length=300, nullable=false)
	private String plannerResponse;
	
	@Column(name="bookingStatus",length=300,nullable = false)
	private String bookingStatus ="pending";
	
	@Column(name="bookingRequestDate",length=10,nullable = false)
	private Date bookingRequestDate;
	
	public Integer getBookingId() {
		return bookingId;
	}

	public void setBookingId(Integer bookingId) {
		this.bookingId = bookingId;
	}

	public String getPlannerEmail() {
		return plannerEmail;
	}

	public void setPlannerEmail(String plannerEmail) {
		this.plannerEmail = plannerEmail;
	}

	public String getUserEmail() {
		return userEmail;
	}

	public void setUserEmail(String userEmail) {
		this.userEmail = userEmail;
	}

	public Integer getTripId() {
		return tripId;
	}

	public void setTripId(Integer tripId) {
		this.tripId = tripId;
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

	public Integer getTotalPerson() {
		return totalPerson;
	}

	public void setTotalPerson(Integer totalPerson) {
		this.totalPerson = totalPerson;
	}

	public String getUserMessage() {
		return userMessage;
	}

	public void setUserMessage(String userMessage) {
		this.userMessage = userMessage;
	}

	public String getPlannerResponse() {
		return plannerResponse;
	}

	public void setPlannerResponse(String plannerResponse) {
		this.plannerResponse = plannerResponse;
	}

	public String getBookingStatus() {
		return bookingStatus;
	}

	public void setBookingStatus(String bookingStatus) {
		this.bookingStatus = bookingStatus;
	}

	public Date getBookingRequestDate() {
		return bookingRequestDate;
	}


	public void setBookingRequestDate(Date bookingRequestDate) {
		this.bookingRequestDate = bookingRequestDate;
	}
	
	
	

}
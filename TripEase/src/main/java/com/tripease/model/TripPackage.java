package com.tripease.model;
import com.fasterxml.jackson.annotation.JsonFormat;
import java.sql.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class TripPackage {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	public int getId() {
		return id;
	}
	
	public void setId(int id) {
		this.id = id;
	}


	@Column(name="planner_email",length=45,nullable = false)
	private String plannerEmail;
	@Column(name="tripName",length=100,nullable = false)
	private String tripName;
	@Column(name="destination",length=100,nullable = false)
	private String destination;
	@Column(name="duration",length=100,nullable = false)
	private String duration;
	@Column(name="chargeperPerson",length=20,nullable = false)
	private String chargeperperson;
	@Column(name="description",length=200,nullable = false)
	private String description;
	
	@JsonFormat(pattern = "yyyy-MM-dd")
	@Column(name="tripDate",length=100,nullable = false)
	private Date date;
	
	@Column(name="tripStatus",length=100,nullable = false)
	private String tripStatus="active";
	
	public TripPackage(String plannerEmail, String tripName, String destination, String duration, String chargeperperson,
			String description, Date date, String tripStatus) {
		super();
		this.plannerEmail = plannerEmail;
		this.tripName = tripName;
		this.destination = destination;
		this.duration = duration;
		this.chargeperperson = chargeperperson;
		this.description = description;
		this.date = date;
		this.tripStatus = tripStatus;
	}
	
	public TripPackage() {
		super();
		// TODO Auto-generated constructor stub
	}

	public String getPlannerEmail() {
		return plannerEmail;
	}
	public void setPlannerEmail(String plannerEmail) {
		this.plannerEmail = plannerEmail;
	}
	public String getTripName() {
		return tripName;
	}
	public void setTripName(String tripName) {
		this.tripName = tripName;
	}
	public String getDestination() {
		return destination;
	}
	public void setDestination(String destination) {
		this.destination = destination;
	}
	public String getDuration() {
		return duration;
	}
	public void setDuration(String duration) {
		this.duration = duration;
	}
	public String getChargeperperson() {
		return chargeperperson;
	}
	public void setChargeperperson(String chargeperperson) {
		this.chargeperperson = chargeperperson;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Date getDate() {
		return date;
	}
	public void setDate(Date date) {
		this.date = date;
	}
	public String getTripStatus() {
		return tripStatus;
	}
	public void setTripStatus(String tripStatus) {
		this.tripStatus = tripStatus;
	}
}

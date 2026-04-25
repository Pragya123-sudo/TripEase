package com.tripease.dto;

public class CompanyDTO {
	private String name,companyname,phone,city,address,registrationnumber;

private String profilePic;
	
	public String getProfilePic() {
		return profilePic;
	}

	public void setProfilePic(String profilePic) {
		this.profilePic = profilePic;
	}
	
	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getCompanyname() {
		return companyname;
	}

	public void setCompanyname(String companyname) {
		this.companyname = companyname;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getRegistrationnumber() {
		return registrationnumber;
	}

	public void setRegistrationnumber(String registrationnumber) {
		this.registrationnumber = registrationnumber;
	}

	public CompanyDTO(String name, String companyname, String phone, String city, String address,
			String registrationnumber) {
		super();
		this.name = name;
		this.companyname = companyname;
		this.phone = phone;
		this.city = city;
		this.address = address;
		this.registrationnumber = registrationnumber;
	}

	public CompanyDTO() {
		super();
		// TODO Auto-generated constructor stub
	}
	
}

package com.tripease.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.tripease.dto.BookingDTO;
import com.tripease.dto.CompanyDTO;
import com.tripease.dto.PasswordDTO;
import com.tripease.model.TravelPlanner;
import com.tripease.model.TripPackage;
import com.tripease.service.TravelPlannerService;

@RestController
@CrossOrigin("*")
@RequestMapping("/company")
public class TravelPlannerController {
	
	@Autowired
	JdbcTemplate jdbcTemplate;
	private TravelPlannerService travelPlannerService;
    public TravelPlannerController(TravelPlannerService travelPlannerService) {
		super();
		this.travelPlannerService = travelPlannerService;
	}
	
  //code for email existance
  	@GetMapping("/checkEmail/{email}")
  	public String checkEmail(@PathVariable String email)
  	{
  		System.out.println(email);
  		return travelPlannerService.checkEmail(email);
  	}
    
    @PutMapping("/updateBookingStatus/{bookingId}")
    public ResponseEntity<String> updateBookingStatus(
            @PathVariable Integer bookingId,
            @RequestBody Map<String, String> body) {

        if (bookingId == null) {
            return ResponseEntity.badRequest().body("Invalid bookingId");
        }

        String status = body.get("bookingStatus");

        String pResponse = "";
        if ("Accepted".equals(status))
            pResponse = "Your trip booking has been confirmed";
        else if ("Rejected".equals(status))
            pResponse = "Your trip booking has been Rejected due to some reason";
        else
            pResponse = "Booking is pending";

        int rows = jdbcTemplate.update(
            "UPDATE booking SET booking_status = ?, planner_response = ? WHERE booking_id = ?",
            status, pResponse, bookingId
        );

        return rows > 0
            ? ResponseEntity.ok("updated")
            : ResponseEntity.status(500).body("failed");
    }
    
    @GetMapping("/bookedTripDetails/{travelPlannerEmail}")
    public ResponseEntity<List<BookingDTO>> bookedTripInfo(@PathVariable String travelPlannerEmail) {
        List<BookingDTO> bookingList = travelPlannerService.allBookingDetails(travelPlannerEmail);
        return ResponseEntity.ok(bookingList);
    }
	
	//api to view packages in company
	@GetMapping("/viewPackages/{plannerEmail:.+}")
	public List<TripPackage> viewPackage(@PathVariable String plannerEmail)
	{
	    return travelPlannerService.viewPackage(plannerEmail);
	}
	
	@PostMapping("/addTrip")
	public String addTripPackage(@RequestBody TripPackage trip)
	{
		String message = travelPlannerService.addTripPackage(trip); //returning 
		return message;
	}
	
	// api for image upload
				@PostMapping("/uploadPic")
				public ResponseEntity<?> uploadPic(@RequestPart("profileImageDetail") TravelPlanner tp,
						@RequestPart("imageFile") MultipartFile imageFile) {
					long maxSize=2*1024*1024;
					if(imageFile.getSize()>maxSize)
					{
						return ResponseEntity.badRequest().body("File size exceed 2MB Limit");
					}
					System.out.println(tp.getDescription());
					System.out.println(imageFile.getOriginalFilename());
					System.out.println(imageFile.getSize());

					Map<String, String> imageMap = travelPlannerService.uploadPic(tp, imageFile);
					return ResponseEntity.ok(imageMap);
				}
	
	//API for update password
			@PatchMapping("/updatePassword/{email}")
			public String updatePassword(@RequestBody PasswordDTO pd,@PathVariable String email)
			{
				String message=travelPlannerService.updatePassword(pd, email);
				return message;
			}
	
	//API for editProfile
			@PutMapping("/editProfile/{email}")
			public ResponseEntity<TravelPlanner>editProfile(@RequestBody TravelPlanner travel,@PathVariable String email)
			{
				TravelPlanner travelObj=travelPlannerService.editProfile(travel, email);
				if(travelObj!=null)
					return new ResponseEntity<TravelPlanner>(travelObj,HttpStatus.OK);
				else
					return new ResponseEntity<TravelPlanner>(HttpStatus.NOT_FOUND);
			}
	
	@PostMapping("/registration")
	public String registration(@RequestBody TravelPlanner travel)
	{
//		System.out.println("Email is "+user.getEmail());
//		System.out.println("Password is "+user.getPassword());
//		System.out.println("Name is "+user.getName());
//		System.out.println("Phone is "+user.getPhone());
//		System.out.println("City is "+user.getCity());
		travel.setStatus("false");
		String message = travelPlannerService.registration(travel); //returning 
		return message;
	}
	
	@PostMapping("/companyLogin")
	public String companyLogin(@RequestBody TravelPlanner travel)
	{
		String message = travelPlannerService.companyLogin(travel); //returning 
		return message;
	}
	
	@GetMapping("/companyProfile/{email}")//value received from React
	public ResponseEntity<CompanyDTO> companyProfile(@PathVariable String email)
	{
		TravelPlanner travel=travelPlannerService.getProfile(email);
		CompanyDTO dto=null;
		if(travel!=null)
		{
			//creating object of CompanyDTO
			dto=new CompanyDTO(travel.getName(),travel.getCompanyname(),travel.getPhone(),travel.getCity(),
					travel.getAddress(),travel.getRegistrationnumber());
			dto.setProfilePic(travel.getProfilePic());
			return ResponseEntity.ok(dto);
		}
			
		else {
			return new ResponseEntity<CompanyDTO>(dto,HttpStatus.NOT_FOUND);
		}
	
	}
	
}

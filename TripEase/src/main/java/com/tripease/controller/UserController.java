package com.tripease.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

import com.tripease.dto.PasswordDTO;
import com.tripease.dto.UserDTO;
import com.tripease.model.Booking;
import com.tripease.model.Feedback;
import com.tripease.model.TravelPlanner;
import com.tripease.model.TripPackage;
import com.tripease.model.User;
import com.tripease.repository.UserTripRepository;
import com.tripease.service.UserService;

@RestController
@CrossOrigin("*")
@RequestMapping("/user")//http://localhost:9090/user/registration
public class UserController {
	
	private UserService userService;
	@Autowired
    public UserController(UserService userService) {
		super();
		this.userService = userService;
	}
	
	//code for email existance
	@GetMapping("/checkEmail/{email}")
	public String checkEmail(@PathVariable String email)
	{
		System.out.println(email);
		return userService.checkEmail(email);
	}
	
	@GetMapping("/viewBooking/{userEmail}")
	public List<Booking>viewBooking(@PathVariable String userEmail){
		List <Booking> booking=userService.viewBooking(userEmail);
		return booking;
	}
	
	//API for book trips 
	@PostMapping("/bookTrip")
	public Booking booking(@RequestBody Booking booking) 
	{
	    return userService.booking(booking);
	}
	
	@GetMapping("/showTrips/{email}")
	public List<TripPackage> showTrips(@PathVariable String email) {
		
		List<TripPackage>tlist=userService.getTripsByEmail(email);
		
		for (TripPackage trip: tlist)
		{
			System.out.println(trip.getPlannerEmail());
			System.out.println(trip.getDestination());
			System.out.println(trip.getTripName());
		}
				
	    return userService.getTripsByEmail(email);
	}
	
	// api for image upload
			@PostMapping("/uploadPic")
			public ResponseEntity<?> uploadPic(@RequestPart("profileImageDetail") User user,
					@RequestPart("imageFile") MultipartFile imageFile) {
				long maxSize=2*1024*1024;
				if(imageFile.getSize()>maxSize)
				{
					return ResponseEntity.badRequest().body("File size exceed 2MB Limit");
				}
				System.out.println(user.getDescription());
				System.out.println(imageFile.getOriginalFilename());
				System.out.println(imageFile.getSize());

				Map<String, String> imageMap = userService.uploadPic(user, imageFile);
				return ResponseEntity.ok(imageMap);
			}
	
	//API for allCompanies
	@GetMapping("/allTravelPlanner")
	public ResponseEntity<List<TravelPlanner>> allTravelPlanner() {
		List<TravelPlanner>companyList=userService.allTravelPlanner();
		if(companyList.size()>0)
			return ResponseEntity.ok(companyList);
		else 
			return ResponseEntity.notFound().build();
	}	
	
	//API for update password
		@PatchMapping("/updatePassword/{email}")
		public String updatePassword(@RequestBody PasswordDTO pd,@PathVariable String email)
		{
			String message=userService.updatePassword(pd, email);
			return message;
		}
	
	//API for editProfile
		@PutMapping("/editProfile/{email}")
		public ResponseEntity<User>editProfile(@RequestBody User user,@PathVariable String email)
		{
			User userObj=userService.editProfile(user, email);
			if(userObj!=null)
				return new ResponseEntity<User>(userObj,HttpStatus.OK);
			else
				return new ResponseEntity<User>(HttpStatus.NOT_FOUND);
		}
	
	@PostMapping("/registration")
	public String registration(@RequestBody User user)
	{
//		System.out.println("Email is "+user.getEmail());
//		System.out.println("Password is "+user.getPassword());
//		System.out.println("Name is "+user.getName());
//		System.out.println("Phone is "+user.getPhone());
//		System.out.println("City is "+user.getCity());
		String message = userService.registration(user); //returning 
		return message;
	}
	
	
	@PostMapping("/feedback")
	public String feedback(@RequestBody Feedback fb)
	{
//		System.out.println("Email is "+fb.getEmail());
//		System.out.println("Rating is "+fb.getRating());
//		System.out.println("Review is "+fb.getReview());
//		String message = userService.feedback(fb); //returning 
		String message = userService.feedback(fb);
		return message;
	}
	
	@PostMapping("/userLogin")
	public String userLogin(@RequestBody User user)
	{
		String message = userService.userLogin(user); //returning 
		return message;
	}
	
	@GetMapping("/userProfile/{email}")//value received from React
	public ResponseEntity<UserDTO> userProfile(@PathVariable String email)
	{
		User user=userService.getProfile(email);
		UserDTO dto=null;
		if(user!=null)
		{
			//creating object of AdminDTO
			dto=new UserDTO(user.getName(),user.getPhone(),user.getCity());
			dto.setProfilePic(user.getProfilePic());
			return ResponseEntity.ok(dto);
		}
			
		else {
			return new ResponseEntity<UserDTO>(dto,HttpStatus.NOT_FOUND);
		}
	
	}
	
}

package com.tripease.service;


import java.io.File;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.tripease.dto.PasswordDTO;
import com.tripease.model.Booking;
import com.tripease.model.Feedback;
import com.tripease.model.TravelPlanner;
import com.tripease.model.TripPackage;
import com.tripease.model.User;
import com.tripease.repository.BookingRepository;
import com.tripease.repository.TravelPlannerRegRepository;
import com.tripease.repository.UserFeedRepository;
import com.tripease.repository.UserRegRepository;
import com.tripease.repository.UserTripRepository;
@Service
public class UserService {
	private UserRegRepository userRegRepository;
	private UserTripRepository userTripRepository;
	private UserFeedRepository userFeedRepository;
	
	@Autowired
	private BookingRepository bookingRepository;
	
	@Autowired
	public UserService(UserRegRepository userRegRepository,UserFeedRepository userFeedRepoitory,UserTripRepository userTripRepository) {
	
	this.userRegRepository = userRegRepository;
	this.userFeedRepository=userFeedRepoitory;
	this.userTripRepository=userTripRepository;
}
	
	public String checkEmail(String email)
	{
		String status="";
		Optional<User>opt=userRegRepository.findById(email);
		if(opt.isPresent())
		{
			status="exists";
		}
		return status;
	}
	
		public List<Booking> viewBooking(String userEmail){
		List<Booking> bList=bookingRepository.findByUserEmail(userEmail);
		return bList;
		}
	
	//Booking trips.....................................................
		public Booking booking(Booking booking) {
			return bookingRepository.save(booking);
		}
	
	//Show Trips..........................................
	
		public List<TripPackage> getTripsByEmail(String email) {
		    return userTripRepository.getTrips(email);
		}
	
	//method for profile update
	public Map<String, String> uploadPic(User user, MultipartFile imageFile) {
		String fileName = imageFile.getOriginalFilename();

		long timestamp = System.currentTimeMillis() % 100000000;
		System.out.println(timestamp);

		String uniqueFileName = timestamp + "_" + fileName;

		// goto root directory

		String projectRoot = System.getProperty("user.dir");

		System.out.println("project  is" + projectRoot);

		// reach to upload dicrectory

		String uploadDir = projectRoot + "/uploads/userprofileimages/";

		Map<String, String> imageMap = new HashMap<>();

		try {

			// setting the target folder for image upload with image name

			File targetFile = new File(uploadDir, uniqueFileName);

			imageFile.transferTo(targetFile);

			// generating image url

			String IMAGEURL = "http://localhost:9090/uploads/userprofileimages/" + uniqueFileName;
			String email = user.getEmail();
			Optional<User> opt = userRegRepository.findById(email);

			if (opt.isPresent()) {
				User us = opt.get();
				String desc = user.getDescription();

				us.setDescription(desc);
				us.setProfilePic(uniqueFileName);
				userRegRepository.save(us);

				imageMap.put("imageURL", IMAGEURL);
				imageMap.put("email", email);

			}

		} catch (

		Exception e) {
			e.printStackTrace();
			System.out.println("Image upload failed");
		}
		return imageMap;
	}
	
	
	@Autowired
	private TravelPlannerRegRepository travelPlannerRegRepository;
	//method for all companies
	public List<TravelPlanner> allTravelPlanner() {
		return travelPlannerRegRepository.findAll();//select * from user
		
	}

	//method for password updation
	public String updatePassword(PasswordDTO pd,String email)
	{
	    Optional<User> opt = userRegRepository.findById(email);
	    String status = "";

	    if(opt.isPresent())
	    {
	        User us = opt.get();

	        String userOldPass = us.getPassword();
	        String reactOldPassword = pd.getOldpass();

	        if(userOldPass.equals(reactOldPassword))
	        {
	            String cpass = pd.getConfirmpass();
	            us.setPassword(cpass);
	            userRegRepository.save(us);

	            status = "success";
	        }
	        else
	        {
	            status = "error";
	        }
	    }

	    return status;
	}
	
	//method for editProfile
	public User editProfile(User modifiedUserObject,String email)
	{
		Optional<User>opt=userRegRepository.findById(email);
		User us=null;
		if(opt.isPresent())
		{
			us=opt.get();//fetch the admin Object based on email
			//overwrite old data with modified values
			String modifiedName=modifiedUserObject.getName();
			String modifiedPhone=modifiedUserObject.getPhone();
			String modifiedCity=modifiedUserObject.getCity();
//			String modifiedPassword=modifiedAdminObject.getPassword();
			us.setName(modifiedName);
//			ad.setPassword(modifiedPassword);
			us.setPhone(modifiedPhone);
			us.setCity(modifiedCity);
			userRegRepository.save(us);//permanently data updation and saved
		}
		return us;
	}
	
	
	public String registration(User user) { //method name must be similar to the method in Controller.
		
		userRegRepository.save(user);			
		return "User Registered";
	}
	public String feedback(Feedback fb) { //method name must be similar to the method in Controller.
	
		
		System.out.println(fb.getRating());
		
		System.out.println(fb.getEmail());
		userFeedRepository.save(fb);			
		return "Feedback Submitted";
	}
	public String userLogin(User user) { //method name must be similar to the method in Controller.
		String email=user.getEmail();
		String password=user.getPassword();
		System.out.println(email+password);
		Optional<User> opt= userRegRepository.findById(email);
		String message="";
		if(opt.isPresent())
		{
			User ad=opt.get();//fetch the value from the container(Optional)
			if(ad.getPassword().equals(password))
				message= "success";
			else
				message= "Invalid password";
		}
		else {
			message= "Invalid Email";
		}
		return message;
	}
	public User getProfile(String email)
	{
		Optional<User>opt=userRegRepository.findById(email);
		User user=null;
		if(opt.isPresent())
		{
			user=opt.get();	
		}
		return user;
	}
}

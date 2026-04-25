package com.tripease.service;

import java.io.File;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.tripease.dto.BookingDTO;
import com.tripease.dto.PasswordDTO;
import com.tripease.model.TravelPlanner;
import com.tripease.model.TripPackage;

import com.tripease.repository.BookingRequestRepository;

import com.tripease.repository.TravelPlannerRegRepository;
import com.tripease.repository.TripPackageRepository;

@Service
public class TravelPlannerService {
	private TravelPlannerRegRepository travelPlannerRegRepository;
	private TripPackageRepository tripPackageRepository;
	@Autowired
	private BookingRequestRepository bookingRequestRepository;
	public TravelPlannerService(TravelPlannerRegRepository travelPlannerRegRepository,TripPackageRepository tripPackageRepository) {
		super();
		this.travelPlannerRegRepository = travelPlannerRegRepository;
		this.tripPackageRepository = tripPackageRepository;
	}
	
	public String checkEmail(String email)
	{
		String status="";
		Optional<TravelPlanner>opt=travelPlannerRegRepository.findById(email);
		if(opt.isPresent())
		{
			status="exists";
		}
		return status;
	}
	
	// Booking service method (plain DTO list
    public List<BookingDTO> allBookingDetails(String travelPlannerEmail) {
        return bookingRequestRepository.fetchBookingDetails(travelPlannerEmail);
    }
	
	public List<TripPackage> viewPackage(String plannerEmail)
	{
		List<TripPackage>tripList=tripPackageRepository.findByPlannerEmailOrderByIdDesc(plannerEmail);
		return tripList;
	}
	
	public String addTripPackage(TripPackage trip) { 
		tripPackageRepository.save(trip);			
		return "Trip Package Uploaded";
	}
	
	//method for profile update
		public Map<String, String> uploadPic(TravelPlanner tp, MultipartFile imageFile) {
			String fileName = imageFile.getOriginalFilename();

			long timestamp = System.currentTimeMillis() % 100000000;
			System.out.println(timestamp);

			String uniqueFileName = timestamp + "_" + fileName;

			// goto root directory

			String projectRoot = System.getProperty("user.dir");

			System.out.println("project  is" + projectRoot);

			// reach to upload dicrectory

			String uploadDir = projectRoot + "/uploads/companyprofileimages/";

			Map<String, String> imageMap = new HashMap<>();

			try {

				// setting the target folder for image upload with image name

				File targetFile = new File(uploadDir, uniqueFileName);

				imageFile.transferTo(targetFile);

				// generating image url

				String IMAGEURL = "http://localhost:9090/uploads/companyprofileimages/" + uniqueFileName;
				String email = tp.getEmail();
				Optional<TravelPlanner> opt = travelPlannerRegRepository.findById(email);

				if (opt.isPresent()) {
					TravelPlanner travel = opt.get();
					String desc = tp.getDescription();

					travel.setDescription(desc);
					travel.setProfilePic(uniqueFileName);
					travelPlannerRegRepository.save(travel);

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
	
	//method for password updation
		public String updatePassword(PasswordDTO pd,String email)
		{
		    Optional<TravelPlanner> opt = travelPlannerRegRepository.findById(email);
		    String status = "";

		    if(opt.isPresent())
		    {
		        TravelPlanner tp = opt.get();

		        String travelOldPass = tp.getPassword();
		        String reactOldPassword = pd.getOldpass();

		        if(travelOldPass.equals(reactOldPassword))
		        {
		            String cpass = pd.getConfirmpass();
		            tp.setPassword(cpass);
		            travelPlannerRegRepository.save(tp);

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
		public TravelPlanner editProfile(TravelPlanner modifiedTravelObject,String email)
		{
			Optional<TravelPlanner>opt=travelPlannerRegRepository.findById(email);
			TravelPlanner tp=null;
			if(opt.isPresent())
			{
				tp=opt.get();//fetch the admin Object based on email
				//overwrite old data with modified values
				String modifiedName=modifiedTravelObject.getName();
				String modifiedPhone=modifiedTravelObject.getPhone();
				String modifiedCity=modifiedTravelObject.getCity();
				String modifiedAddress=modifiedTravelObject.getAddress();
//				String modifiedPassword=modifiedAdminObject.getPassword();
				tp.setName(modifiedName);
//				ad.setPassword(modifiedPassword);
				tp.setPhone(modifiedPhone);
				tp.setCity(modifiedCity);
				tp.setAddress(modifiedAddress);
				travelPlannerRegRepository.save(tp);//permanently data updation and saved
			}
			return tp;
		}
	
public String registration(TravelPlanner travel) { //method name must be similar to the method in Controller.
		
		travelPlannerRegRepository.save(travel);			
		return "Company Registered";
	}

public String companyLogin(TravelPlanner travel) {
    String email = travel.getEmail();
    String password = travel.getPassword();
    System.out.println(email + password);
    Optional<TravelPlanner> opt = travelPlannerRegRepository.findById(email);
    String message = "";
    if (opt.isPresent()) {
        TravelPlanner ad = opt.get(); // data from DB
        String status = ad.getStatus(); // ✅ FIX: get status from DB
        if (ad.getPassword().equals(password) && "true".equals(status)) {
            message = "success";
        } else {
            message = "Invalid password / Unauthorised Access";
        }
    } else {
        message = "Invalid Email";
    }
    return message;
}

public TravelPlanner getProfile(String email)
{
	Optional<TravelPlanner>opt=travelPlannerRegRepository.findById(email);
	TravelPlanner travel=null;
	if(opt.isPresent())
	{
		travel=opt.get();	
	}
	return travel;
}

}

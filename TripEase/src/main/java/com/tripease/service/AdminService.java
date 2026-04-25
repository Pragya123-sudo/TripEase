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
import com.tripease.model.Admin;
import com.tripease.model.Contact;
import com.tripease.model.Feedback;
import com.tripease.model.TravelPlanner;
import com.tripease.model.User;
import com.tripease.repository.AdminRepository;
import com.tripease.repository.ContactRepository;
import com.tripease.repository.TravelPlannerRegRepository;
import com.tripease.repository.UserFeedRepository;
import com.tripease.repository.UserRegRepository;

@Service
public class AdminService {
			@Autowired
			private AdminRepository adminRepository;
			
			public String authenticatePlanner(String email) {
				TravelPlanner tp=travelPlannerRegRepository.findByEmail(email);
					tp.setStatus("true");
					travelPlannerRegRepository.save(tp);
						return "success";
					}
			
			//method for profile update
			public Map<String, String> uploadPic(Admin admin, MultipartFile imageFile) {
				String fileName = imageFile.getOriginalFilename();

				long timestamp = System.currentTimeMillis() % 100000000;
				System.out.println(timestamp);

				String uniqueFileName = timestamp + "_" + fileName;

				// goto root directory

				String projectRoot = System.getProperty("user.dir");

				System.out.println("project  is" + projectRoot);

				// reach to upload dicrectory

				String uploadDir = projectRoot + "/uploads/profileimages";

				Map<String, String> imageMap = new HashMap<>();

				try {

					// setting the target folder for image upload with image name

					File targetFile = new File(uploadDir, uniqueFileName);

					imageFile.transferTo(targetFile);

					// generating image url

					String IMAGEURL = "http://localhost:9090/uploads/profileimages/" + uniqueFileName;
					String email = admin.getEmail();
					Optional<Admin> opt = adminRepository.findById(email);

					if (opt.isPresent()) {
						Admin ad = opt.get();
						String desc = admin.getDescription();

						ad.setDescription(desc);
						ad.setProfilePic(uniqueFileName);
						adminRepository.save(ad);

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
			    Optional<Admin> opt = adminRepository.findById(email);
			    String status = "";

			    if(opt.isPresent())
			    {
			        Admin ad = opt.get();

			        String adminOldPass = ad.getPassword();
			        String reactOldPassword = pd.getOldpass();

			        if(adminOldPass.equals(reactOldPassword))
			        {
			            String cpass = pd.getConfirmpass();
			            ad.setPassword(cpass);
			            adminRepository.save(ad);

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
			public Admin editProfile(Admin modifiedAdminObject,String email)
			{
				Optional<Admin>opt=adminRepository.findById(email);
				Admin ad=null;
				if(opt.isPresent())
				{
					ad=opt.get();//fetch the admin Object based on email
					//overwrite old data with modified values
					String modifiedName=modifiedAdminObject.getName();
					String modifiedPhone=modifiedAdminObject.getPhone();
//					String modifiedPassword=modifiedAdminObject.getPassword();
					ad.setName(modifiedName);
//					ad.setPassword(modifiedPassword);
					ad.setPhone(modifiedPhone);
					adminRepository.save(ad);//permanently data updation and saved
				}
				return ad;
			}
			
			//method for delete contact
			public void deleteContact(Integer id) {
				contactRepository.deleteById(id);
			}
			
			
			//method for delete feedback
			public void deleteFeedback(Integer id) {
				userFeedRepository.deleteById(id);
			}
			
			
			@Autowired
			private ContactRepository contactRepository;
			//method for all contacts
			public List<Contact> allContacts() {
				return contactRepository.findAll();//select * from contact
				
			}
			
			@Autowired
			private UserRegRepository userRegRepository;
			//method for all users
			public List<User> allUsers() {
				return userRegRepository.findAll();//select * from user
				
			}
			
			@Autowired
			private TravelPlannerRegRepository travelPlannerRegRepository;
			//method for all companies
			public List<TravelPlanner> allCompanies() {
				return travelPlannerRegRepository.findAll();//select * from user
				
			}
			
			@Autowired
			private UserFeedRepository userFeedRepository;
			//method for all feedbacks
			public List<Feedback> allFeedbacks() {
				return userFeedRepository.findAll();//select * from user
				
			}
			
			
			public Admin getProfile(String email)
			{
				Optional<Admin>opt=adminRepository.findById(email);
				Admin admin=null;
				if(opt.isPresent())
				{
					admin=opt.get();	
				}
				return admin;
			}
			
			//Select * from admin where email=admin.getEmail() and password=admin.getPassword()
			public String adminLogin(Admin admin) { //method name must be similar to the method in Controller.
				String email=admin.getEmail();
				String password=admin.getPassword();
				System.out.println(email+password);
				Optional<Admin> opt= adminRepository.findById(email);
				String message="";
				if(opt.isPresent())
				{
					Admin ad=opt.get();//fetch the value from the container(Optional)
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
}

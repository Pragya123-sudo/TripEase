package com.tripease.controller;

import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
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

import com.tripease.dto.AdminDTO;
import com.tripease.dto.PasswordDTO;
import com.tripease.model.Admin;
import com.tripease.model.Contact;
import com.tripease.model.Feedback;
import com.tripease.model.TravelPlanner;
import com.tripease.model.User;
import com.tripease.service.AdminService;

@RestController
@CrossOrigin("*")
@RequestMapping("/admin")
public class AdminController {
	private AdminService adminService;
	
    public AdminController(AdminService adminService) {
		super();
		this.adminService = adminService;
	}
	
	@PutMapping("/authenticatePlanner/{email}")
	public String authenticatePlanner(@PathVariable String email)
	{
		return adminService.authenticatePlanner(email);
	}
	
	// api for image upload
		@PostMapping("/uploadPic")
		// ? is wild card character-> Any datatype => when we are returning multiple data type based on conditions
		public ResponseEntity<?> uploadPic(@RequestPart("profileImageDetail") Admin admin,
				@RequestPart("imageFile") MultipartFile imageFile) {
			
			long maxSize=2*1024*1024;
			if(imageFile.getSize()>maxSize)
			{
				return ResponseEntity.badRequest().body("File size exceed 2MB Limit");
			}
			
			System.out.println(admin.getDescription());
			System.out.println(imageFile.getOriginalFilename());
			System.out.println(imageFile.getSize());

			Map<String, String> imageMap = adminService.uploadPic(admin, imageFile);
			return ResponseEntity.ok(imageMap);
		}
	
	//API for update password
	@PatchMapping("/updatePassword/{email}")
	public String updatePassword(@RequestBody PasswordDTO pd,@PathVariable String email)
	{
		String message=adminService.updatePassword(pd, email);
		return message;
	}
	
	//API for editProfile
	@PutMapping("/editProfile/{email}")
	public ResponseEntity<Admin>editProfile(@RequestBody Admin admin,@PathVariable String email)
	{
		Admin adminObj=adminService.editProfile(admin, email);
		if(adminObj!=null)
			return new ResponseEntity<Admin>(adminObj,HttpStatus.OK);
		else
			return new ResponseEntity<Admin>(HttpStatus.NOT_FOUND);
	}
	
	//API for delete Contact
	@DeleteMapping("/deleteContact/{id}")
	public ResponseEntity<String> deleteContact(@PathVariable Integer id)
	{
		adminService.deleteContact(id);
		return new ResponseEntity<String>(HttpStatus.NO_CONTENT);
	}
	
	//API for delete Feedback
		@DeleteMapping("/deleteFeedback/{id}")
		public ResponseEntity<String> deleteFeedback(@PathVariable Integer id)
		{
			adminService.deleteFeedback(id);
			return new ResponseEntity<String>(HttpStatus.NO_CONTENT);
		}
	
	
	//API for allContacts
	@GetMapping("/allContacts")
	public ResponseEntity<List<Contact>> allContacts() {
		List<Contact>contactList=adminService.allContacts();
		if(contactList.size()>0)
			return ResponseEntity.ok(contactList);
		else 
			return ResponseEntity.notFound().build();
	}
	
	//API for allUsers
			@GetMapping("/allUsers")
			public ResponseEntity<List<User>> allUsers() {
				List<User>userList=adminService.allUsers();
				if(userList.size()>0)
					return ResponseEntity.ok(userList);
				else 
					return ResponseEntity.notFound().build();
			}
			
			//API for allCompanies
			@GetMapping("/allCompanies")
			public ResponseEntity<List<TravelPlanner>> allCompanies() {
				List<TravelPlanner>companyList=adminService.allCompanies();
				if(companyList.size()>0)
					return ResponseEntity.ok(companyList);
				else 
					return ResponseEntity.notFound().build();
			}		
			
			//API for allFeedbacks
			@GetMapping("/allFeedbacks")
			public ResponseEntity<List<Feedback>> allFeedbacks() {
				List<Feedback>feedList=adminService.allFeedbacks();
				if(feedList.size()>0)
					return ResponseEntity.ok(feedList);
				else 
					return ResponseEntity.notFound().build();
			}
	
	
	@PostMapping("/adminLogin")
	public String adminLogin(@RequestBody Admin admin)
	{
		String message = adminService.adminLogin(admin); //returning 
		return message;
	}
	
	@GetMapping("/adminProfile/{email}")//value received from React
	public ResponseEntity<AdminDTO> adminProfile(@PathVariable String email)
	{
		Admin admin=adminService.getProfile(email);
		AdminDTO dto=null;
		if(admin!=null)
		{
			//creating object of AdminDTO
			dto=new AdminDTO(admin.getName(),admin.getPhone());
			dto.setProfilePic(admin.getProfilePic());
			return ResponseEntity.ok(dto);
		}
			
		else {
			return new ResponseEntity<AdminDTO>(dto,HttpStatus.NOT_FOUND);
		}
	
	}
	
}

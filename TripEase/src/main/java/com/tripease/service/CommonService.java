package com.tripease.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tripease.model.Contact;
import com.tripease.model.Feedback;
import com.tripease.repository.CommonRepository;
import com.tripease.repository.ContactRepository;
@Service
public class CommonService {
	//Service is a master chef.
		private ContactRepository contactRepository;
		
		@Autowired
		private CommonRepository commonRepository;
		
		@Autowired
		public CommonService(ContactRepository contactRepository) {
		super();
		this.contactRepository = contactRepository;
	}
		public String addContact(Contact contact) { //method name must be similar to the method in Controller.
			
			contactRepository.save(contact);			
			return "Contact Added Successfully";
		}
		
		//view Feedback
		public List<Feedback>fetchFeedback()
		{
			return commonRepository.fetchFeedback();
		}
		
}

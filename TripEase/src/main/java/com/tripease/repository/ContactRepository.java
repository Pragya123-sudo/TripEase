package com.tripease.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.yaml.snakeyaml.events.Event.ID;

import com.tripease.model.Contact;

public interface ContactRepository extends JpaRepository<Contact, Integer>{
	
}

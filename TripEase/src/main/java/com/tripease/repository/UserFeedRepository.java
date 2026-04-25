package com.tripease.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tripease.model.Feedback;

public interface UserFeedRepository extends JpaRepository<Feedback, Integer>{

}

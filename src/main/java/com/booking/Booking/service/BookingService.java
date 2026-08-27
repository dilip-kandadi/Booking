package com.booking.Booking.service;

import com.booking.Booking.Repository.UserRepository;
import com.booking.Booking.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

@Service
public class BookingService {
    private UserRepository userRepository;

   public BookingService(UserRepository userRepository) {
       this.userRepository = userRepository;
   }
    public User signup(User user) {
       return userRepository.save(user);
    }
}

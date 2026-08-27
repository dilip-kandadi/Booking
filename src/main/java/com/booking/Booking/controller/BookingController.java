package com.booking.Booking.controller;


import com.booking.Booking.entity.User;
import com.booking.Booking.service.BookingService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BookingController {

    private BookingService service;
    public BookingController(BookingService service) {
        this.service = service;
    }

    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody User user) {
        service.signup(user);
        return new ResponseEntity<>("User registered successfully", HttpStatus.CREATED);
    }
}

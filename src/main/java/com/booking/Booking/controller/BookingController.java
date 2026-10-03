package com.booking.Booking.controller;


import com.booking.Booking.entity.Appointment;
import com.booking.Booking.entity.BookingRequest;
import com.booking.Booking.entity.User;
import com.booking.Booking.service.BookingService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@RestController
@CrossOrigin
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

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        User response = service.login(user);
        if(response != null){
            return new ResponseEntity<>(response, HttpStatus.OK);
        }else{
            return new ResponseEntity<>("Incorrect username or password", HttpStatus.UNAUTHORIZED);
        }
    }

    @GetMapping("/search")
    public ResponseEntity<?> search(@RequestParam String serviceName) {
        List<User> list = service.search(serviceName);
        return new ResponseEntity<>(list, HttpStatus.OK);
    }

    @GetMapping("/slots")
    public ResponseEntity<List<LocalTime>> getAvailableSlots(
            @RequestParam Integer providerId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {

        List<LocalTime> availableSlots = service.getAvailableSlots(providerId, date);
        return new ResponseEntity<>(availableSlots, HttpStatus.OK);
    }

    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(@RequestBody BookingRequest request){
        try{
            Appointment appointment = service.bookAppointment(request);
            return new ResponseEntity<>(appointment, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/providers")
    public ResponseEntity<?> getAllProviders(){
        List<User> list = service.getAllProviders();
        return new ResponseEntity<>(list, HttpStatus.OK);
    }

    @GetMapping("/appointments/provider/{providerId}")
    public ResponseEntity<List<Appointment>> getProviderAppointments(@PathVariable Long providerId) {
        List<Appointment> appointments = service.getAppointmentsForProvider(providerId);
        return new ResponseEntity<>(appointments, HttpStatus.OK);
    }
}

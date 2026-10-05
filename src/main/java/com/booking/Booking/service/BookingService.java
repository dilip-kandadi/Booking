package com.booking.Booking.service;

import com.booking.Booking.Repository.AppointmentRepository;
import com.booking.Booking.Repository.UserRepository;
import com.booking.Booking.entity.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import java.time.LocalTime;

@Service
public class BookingService {
    private UserRepository userRepository;
    private AppointmentRepository appointmentRepository;

   public BookingService(UserRepository userRepository, AppointmentRepository appointmentRepository) {
       this.userRepository = userRepository;
       this.appointmentRepository = appointmentRepository;
   }
    public User signup(User user) {
       return userRepository.save(user);
    }

    public User login(User user) {
        User foundUser = userRepository.findByEmail(user.getEmail());
        if (foundUser != null) {
            if(foundUser.getPassword().equals(user.getPassword())) {
                return foundUser;
            }else{
                return null;
            }
        }else{
            return null;
        }

    }

    public List<User> search(String serviceName) {
       return userRepository.findByServiceNameContainingIgnoreCase(serviceName);
    }

    public List<LocalTime> getAvailableSlots(Integer providerId, LocalDate date){
        User provider = userRepository.findById(providerId).orElse(null);
       if(provider == null){
          return new ArrayList<>();
       }


        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(LocalTime.MAX);


       List<Appointment> bookedAppointments = appointmentRepository.findByProviderIdAndStartTimeBetweenAndStatus(
               provider,startOfDay,endOfDay, Status.BOOKED
       );

       List<LocalTime> bookedTimes = new ArrayList<>();
       for(Appointment appointment : bookedAppointments){
           LocalTime time = appointment.getStartTime().toLocalTime();
           bookedTimes.add(time);
       }

        List<LocalTime> availableSlots = new ArrayList<>();
        LocalTime currentSlot = provider.getStartTime();
        LocalTime endShift = provider.getEndTime();

        while (currentSlot.isBefore(endShift)) {

            if (!bookedTimes.contains(currentSlot)) {
                availableSlots.add(currentSlot);
            }
            currentSlot = currentSlot.plusMinutes(30);
        }

        return availableSlots;
    }

    public Appointment bookAppointment(BookingRequest request) {
        User customer = userRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + request.getCustomerId()));

        User provider = userRepository.findById(request.getProviderId())
                .orElseThrow(() -> new RuntimeException("Provider not found with ID: " + request.getProviderId()));
       Appointment appointment = new Appointment();
       appointment.setCustomer(customer);
       appointment.setProvider(provider);
       appointment.setStartTime(request.getStartTime());
       appointment.setEndTime(request.getStartTime().plusMinutes(30));
       appointment.setStatus(Status.BOOKED);
       return appointmentRepository.save(appointment);
    }

    public List<User> getAllProviders() {
        return userRepository.findByRole(Role.PROVIDER);
    }

    public List<Appointment> getAppointmentsForProvider(Long providerId) {
        return appointmentRepository.findByProvider_Id(providerId);
    }


}

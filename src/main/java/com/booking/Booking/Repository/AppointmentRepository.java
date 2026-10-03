package com.booking.Booking.Repository;

import com.booking.Booking.entity.Appointment;
import com.booking.Booking.entity.Status;
import com.booking.Booking.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment,Integer> {
    List<Appointment> findByProviderIdAndStartTimeBetweenAndStatus(
            User provider,
            LocalDateTime startOfDay,
            LocalDateTime endOfDay,
            Status status
    );

    List<Appointment> findByProvider_Id(Long providerId);
}

package com.booking.Booking.entity;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class BookingRequest {
    private Integer customerId;
    private Integer providerId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;

}

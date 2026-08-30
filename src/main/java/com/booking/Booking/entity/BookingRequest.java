package com.booking.Booking.entity;

import java.time.LocalDateTime;

public class BookingRequest {
    private Integer customerId;
    private Integer providerId;
    private LocalDateTime startTime;

    // Generate Getters and Setters (or use Lombok @Getter @Setter)
    public Integer getCustomerId() { return customerId; }
    public void setCustomerId(Integer customerId) { this.customerId = customerId; }

    public Integer getProviderId() { return providerId; }
    public void setProviderId(Integer providerId) { this.providerId = providerId; }

    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
}

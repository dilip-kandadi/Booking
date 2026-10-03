package com.booking.Booking.Repository;

import com.booking.Booking.entity.Role;
import com.booking.Booking.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User,Integer> {
    User findByEmail(String email);

    List<User> findByServiceNameContainingIgnoreCase(String service_Name);

    List<User> findByRole(Role role);
}

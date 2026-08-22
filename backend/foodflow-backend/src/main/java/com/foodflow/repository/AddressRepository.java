package com.foodflow.repository;

import com.foodflow.entity.Address;
import com.foodflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AddressRepository extends JpaRepository<Address,Long> {

    List<Address> findByUserOrderByCreatedAtDesc(User user);

    Optional<Address> findByIdAndUser(Long id , User user);

    Optional<Address> findByUserAndIsDefaultTrue(User user);

    boolean existsByUser(User user);


}

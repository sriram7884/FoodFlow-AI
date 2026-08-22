package com.foodflow.service;

import com.foodflow.dto.request.address.CreateAddressRequest;
import com.foodflow.dto.request.address.UpdateAddressRequest;
import com.foodflow.dto.response.address.AddressResponse;
import com.foodflow.entity.Address;
import com.foodflow.entity.User;
import com.foodflow.exception.AddressNotFoundException;
import com.foodflow.exception.UserNotFoundException;
import com.foodflow.repository.AddressRepository;
import com.foodflow.repository.CartRepository;
import com.foodflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public AddressResponse addAddress(CreateAddressRequest request , Authentication authentication){

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        boolean isFirstAddress = !addressRepository.existsByUser(user);

        Address address = Address.builder()
                .user(user)
                .fullName(request.getFullName())
                .phoneNumber(request.getPhoneNumber())
                .houseNo(request.getHouseNo())
                .street(request.getStreet())
                .landmark(request.getLandmark())
                .city(request.getCity())
                .state(request.getState())
                .pincode(request.getPincode())
                .isDefault(isFirstAddress)
                .build();

        Address saved = addressRepository.save(address);

        return  mapToResponse(saved);
    }

    public List<AddressResponse> getAddress(Authentication authentication){

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        return addressRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::mapToResponse)
                .toList();

    }

    public AddressResponse updateAddress(Long addressId , UpdateAddressRequest request,Authentication authentication){

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Address address = addressRepository.findByIdAndUser(addressId,user)
                .orElseThrow(() -> new AddressNotFoundException("Address not found"));

        address.setFullName(request.getFullName());
        address.setPhoneNumber(request.getPhoneNumber());
        address.setHouseNo(request.getHouseNo());
        address.setStreet(request.getStreet());
        address.setLandmark(request.getLandmark());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());

        Address updated = addressRepository.save(address);

        return mapToResponse(updated);

    }

    public void deleteAddress(Long addressId , Authentication authentication){

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Address address = addressRepository.findByIdAndUser(addressId,user)
                .orElseThrow(() -> new AddressNotFoundException("Address not found"));

        boolean wasDefault = address.isDefault();

        addressRepository.delete(address);

        if(wasDefault){

            List<Address> remaining = addressRepository.findByUserOrderByCreatedAtDesc(user);

            if(!remaining.isEmpty()) {
                Address newDefault = remaining.get(remaining.size()-1);
                newDefault.setDefault(true);
                addressRepository.save(newDefault);
            }

        }

    }

    public AddressResponse setDefaultAddress(Long addressId , Authentication authentication){

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Address newDefault = addressRepository.findByIdAndUser(addressId,user)
                .orElseThrow(() -> new AddressNotFoundException("Address not found"));

        addressRepository.findByUserAndIsDefaultTrue(user)
                .ifPresent(address -> {
                    address.setDefault(false);
                    addressRepository.save(address);
                });

        newDefault.setDefault(true);

        Address saved = addressRepository.save(newDefault);

        return mapToResponse(saved);
    }

    private AddressResponse mapToResponse(Address address) {

        return AddressResponse.builder()
                .id(address.getId())
                .fullName(address.getFullName())
                .phoneNumber(address.getPhoneNumber())
                .houseNo(address.getHouseNo())
                .street(address.getStreet())
                .landmark(address.getLandmark())
                .city(address.getCity())
                .state(address.getState())
                .pincode(address.getPincode())
                .isDefault(address.isDefault())
                .build();
    }

}

package com.foodflow.controller;

import com.foodflow.dto.request.address.CreateAddressRequest;
import com.foodflow.dto.request.address.UpdateAddressRequest;
import com.foodflow.dto.response.ApiResponse;
import com.foodflow.dto.response.address.AddressResponse;
import com.foodflow.service.AddressService;
import com.foodflow.service.RestaurantService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/addresses")
@RequiredArgsConstructor
@Tag(
        name = "Address APIs",
        description = "Customer address management"
)
public class AddressController {

    private final AddressService addressService;

    @PostMapping
    public ResponseEntity<ApiResponse<AddressResponse>> addAddress(@Valid @RequestBody CreateAddressRequest request , Authentication authentication) {

        AddressResponse response = addressService.addAddress(request,authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Address added succesfully",response));

    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AddressResponse>>> getAddresses(Authentication authentication){

        List<AddressResponse> response = addressService.getAddress(authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Addresses fetched succesfully",response));

    }

    @PutMapping("/{addressId}")
    public ResponseEntity<ApiResponse<AddressResponse>> updateAddress(@PathVariable Long addressId , @Valid @RequestBody UpdateAddressRequest request , Authentication authentication){

        AddressResponse response = addressService.updateAddress(addressId,request,authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Address updated successfully",response));

    }

    @DeleteMapping("/{addressId}")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(@PathVariable Long addressId , Authentication authentication){

        addressService.deleteAddress(addressId,authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Address deleted successfully",null));

    }

    @PutMapping("/{addressId}/default")
    public ResponseEntity<ApiResponse<AddressResponse>> setDefaultAddress(@PathVariable Long addressId , Authentication authentication){

        AddressResponse response = addressService.setDefaultAddress(addressId,authentication);

        return ResponseEntity.ok(new ApiResponse<>(true,"Default address updated successfully",response));

    }

}

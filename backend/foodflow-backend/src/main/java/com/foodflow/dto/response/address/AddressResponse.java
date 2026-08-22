package com.foodflow.dto.response.address;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AddressResponse {

    private Long id;

    private String fullName;

    private String phoneNumber;

    private String houseNo;

    private String street;

    private String landmark;

    private String city;

    private String state;

    private String pincode;

    private boolean isDefault;

}

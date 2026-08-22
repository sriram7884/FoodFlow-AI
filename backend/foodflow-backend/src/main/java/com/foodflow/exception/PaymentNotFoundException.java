package com.foodflow.exception;

public class PaymentNotFoundException extends RuntimeException {

    public PaymentNotFoundException(String message) {

      super(message);

    }
}

package com.sebastianhallman.print_orders_api;

public record UpdateOrderRequest(String status, String rejectionReason) {
    
}

package com.sebastianhallman.print_orders_api;

public record OrderTrackingResponse(int id, String model, OrderStatus status, String rejectionReason, String createdAt) {
}

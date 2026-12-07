package com.sebastianhallman.print_orders_api;

import java.time.Instant;

import org.jspecify.annotations.Nullable;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity 
public class PrintOrder {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String customer;
    private String model;
    @Nullable 
    private String notes;
    @Nullable
    private String rejectionReason;
    @Nullable
    private String createdAt;
    @Enumerated(EnumType.STRING)
    private OrderStatus status;



    protected PrintOrder () {}

    public PrintOrder(String customer, String model) {
        this.customer = customer;
        this.model = model;
        this.status = OrderStatus.QUEUED;
        this.createdAt = Instant.now().toString();
    }

    public PrintOrder(String customer, String model, String notes) {
        this.customer = customer;
        this.model = model;
        this.status = OrderStatus.QUEUED;
        this.notes = notes;
        this.createdAt = Instant.now().toString();
    }
    
    public PrintOrder(String customer, String model, String notes, String rejectionReason) {
        this.customer = customer;
        this.model = model;
        this.status = OrderStatus.QUEUED;
        this.notes = notes;
        this.rejectionReason = rejectionReason;
        this.createdAt = Instant.now().toString();
    }

    public int getId() {
        return this.id;
    }

    public OrderStatus getStatus() {
        return this.status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public String getCustomer(){
        return this.customer;
    }

    public String getModel() {
        return this.model;
    }

    public String getNotes() {
        return this.notes;

    }

    public String getCreatedAt() {
        return this.createdAt;
    }

    public String getRejectionReason() {
        return this.rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }

    public OrderTrackingResponse toOrderTrackingResponse() {
        return new OrderTrackingResponse(this.id, this.model, this.status, this.rejectionReason, this.createdAt);
    }
}

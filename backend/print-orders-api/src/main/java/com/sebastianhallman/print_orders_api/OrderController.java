package com.sebastianhallman.print_orders_api;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController 
@RequestMapping("/orders")
public class OrderController {
    private final OrderService orderService;


    @Autowired 
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
        
    }

    @GetMapping("/status")
    public String health() {
        return "The API is running";
    }

    @GetMapping("")
    public List<PrintOrder> getOrders() {
        return this.orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderTrackingResponse> getOrder(@PathVariable("id") int id) {
        return ResponseEntity.of(this.orderService.getOrder(id).map(PrintOrder::toOrderTrackingResponse));
    }

    @DeleteMapping("/{id}")
    public  ResponseEntity<PrintOrder> deleteOrder(@PathVariable("id") int id) {
        return ResponseEntity.of(this.orderService.deleteOrder(id));
    }

    @PostMapping("/add")
    public Map<String, Integer> addOrder(@RequestBody CreateOrderRequest order) {
        int id = this.orderService.addOrder(order.name(), order.model(), order.notes());
        return Map.of("id", id);
    }

    @PatchMapping("/status/{id}")
    public ResponseEntity<PrintOrder> updateOrder(@PathVariable("id") int id, @RequestBody UpdateOrderRequest orderStatus) {
        if (orderStatus.status() == null || !utils.isValidStatus(orderStatus.status())) {
            return ResponseEntity.badRequest().build();
        }
        if (orderStatus.status().equalsIgnoreCase("rejected") && (orderStatus.rejectionReason() == null || orderStatus.rejectionReason().isBlank())) {
            return ResponseEntity.badRequest().build();
        }

        return ResponseEntity.of(this.orderService.updateOrder(id, orderStatus.status().toLowerCase(), orderStatus.rejectionReason()));
        

    }

    

}

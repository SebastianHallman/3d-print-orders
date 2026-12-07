package com.sebastianhallman.print_orders_api;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service 
public class OrderService {
    private  final PrintOrderRepository printOrderRepository;

    public OrderService(PrintOrderRepository printOrderRepository){
        this.printOrderRepository = printOrderRepository;
    }

    public List<PrintOrder> getAllOrders() {
        return this.printOrderRepository.findAll();
    }

    public int addOrder(String name, String model, String notes) {
        PrintOrder savedOrder = this.printOrderRepository.save(new PrintOrder(name, model, notes));
        return savedOrder.getId();
    }
    
    public Optional<PrintOrder> updateOrder(int id, String status, String rejectionReason) {
        Optional<PrintOrder> orderLookup = this.printOrderRepository.findById(id);
        if (orderLookup.isEmpty()){
            return Optional.empty();
        }
        PrintOrder order = orderLookup.get();
        OrderStatus orderStatus;

        switch (status) {
            case "queued":
                orderStatus = OrderStatus.QUEUED;
                break;
            
            case "printing":
                orderStatus = OrderStatus.PRINTING;
                break;
            case "completed":
                orderStatus = OrderStatus.COMPLETED;
                break;
            case "rejected":
                orderStatus = OrderStatus.REJECTED;
                break;
            default:
                orderStatus = order.getStatus();
                break;
        }

        order.setStatus(orderStatus);
        if (orderStatus == OrderStatus.REJECTED && rejectionReason != null) {
            order.setRejectionReason(rejectionReason);
        } else if (orderStatus != OrderStatus.REJECTED) {
            order.setRejectionReason(null);
        }
        return Optional.of(this.printOrderRepository.save(order));  
        
    }    

    public Optional<PrintOrder> getOrder(int id) {
        return this.printOrderRepository.findById(id);
    }

    public Optional<PrintOrder> deleteOrder(int id) {
        Optional<PrintOrder> orderLookup = this.printOrderRepository.findById(id);
        if (orderLookup.isEmpty()){
            return Optional.empty();
        }

        PrintOrder order = orderLookup.get();
        this.printOrderRepository.delete(order);

        return Optional.of(order);
        
    }


    
}

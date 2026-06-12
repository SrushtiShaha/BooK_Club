package com.bookclub.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;
import java.util.UUID;

@Data
public class ReviewRequest {
    private UUID bookId;
    
    @Min(1)
    @Max(5)
    private Integer rating;
    
    private String reviewText;
}

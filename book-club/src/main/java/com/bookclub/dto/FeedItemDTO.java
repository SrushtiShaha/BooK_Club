package com.bookclub.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class FeedItemDTO {
    private String username;
    private String bookTitle;
    private String bookAuthor;
    private String actionType; // e.g., "FINISHED_READING", "STARTED_READING", "REVIEWED"
    private String reviewText;
    private Integer rating;
    private LocalDateTime timestamp;
}

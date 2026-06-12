package com.bookclub.dto;

import com.bookclub.model.UserBook.ShelfStatus;
import lombok.Data;
import java.util.UUID;

@Data
public class ShelfRequest {
    private UUID bookId;
    private ShelfStatus status;
    private Integer progressPercentage;
}

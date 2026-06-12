package com.bookclub.controller;

import com.bookclub.dto.ReviewRequest;
import com.bookclub.model.Review;
import com.bookclub.security.UserDetailsImpl;
import com.bookclub.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping
    public ResponseEntity<Review> addReview(@Valid @RequestBody ReviewRequest request, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(reviewService.addReview(userDetails.getId(), request));
    }

    @GetMapping("/book/{bookId}")
    public ResponseEntity<List<Review>> getReviewsForBook(@PathVariable UUID bookId) {
        return ResponseEntity.ok(reviewService.getReviewsForBook(bookId));
    }
}

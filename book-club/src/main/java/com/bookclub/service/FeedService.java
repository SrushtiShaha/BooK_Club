package com.bookclub.service;

import com.bookclub.dto.FeedItemDTO;
import com.bookclub.model.Review;
import com.bookclub.model.UserBook;
import com.bookclub.repository.FollowRepository;
import com.bookclub.repository.ReviewRepository;
import com.bookclub.repository.UserBookRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class FeedService {
    private final FollowRepository followRepository;
    private final UserBookRepository userBookRepository;
    private final ReviewRepository reviewRepository;

    public FeedService(FollowRepository followRepository, UserBookRepository userBookRepository, ReviewRepository reviewRepository) {
        this.followRepository = followRepository;
        this.userBookRepository = userBookRepository;
        this.reviewRepository = reviewRepository;
    }

    public List<FeedItemDTO> getFeedForUser(UUID userId, int page, int size) {
        List<UUID> followingIds = followRepository.findFollowingIds(userId);

        if (followingIds.isEmpty()) {
            return new ArrayList<>();
        }

        PageRequest pageRequest = PageRequest.of(page, size);

        // Fetch recent shelf activity
        List<UserBook> recentUserBooks = userBookRepository.findRecentActivityByUsers(followingIds, pageRequest);
        
        // Fetch recent reviews
        List<Review> recentReviews = reviewRepository.findRecentReviewsByUsers(followingIds, pageRequest);

        List<FeedItemDTO> feedItems = new ArrayList<>();

        for (UserBook ub : recentUserBooks) {
            feedItems.add(FeedItemDTO.builder()
                    .username(ub.getUser().getUsername())
                    .bookTitle(ub.getBook().getTitle())
                    .bookAuthor(ub.getBook().getAuthor())
                    .actionType(ub.getStatus().name())
                    .timestamp(ub.getUpdatedAt() != null ? ub.getUpdatedAt() : ub.getCreatedAt())
                    .build());
        }

        for (Review r : recentReviews) {
            feedItems.add(FeedItemDTO.builder()
                    .username(r.getUser().getUsername())
                    .bookTitle(r.getBook().getTitle())
                    .bookAuthor(r.getBook().getAuthor())
                    .actionType("REVIEWED")
                    .rating(r.getRating())
                    .reviewText(r.getReviewText())
                    .timestamp(r.getCreatedAt())
                    .build());
        }

        return feedItems.stream()
                .sorted(Comparator.comparing(FeedItemDTO::getTimestamp).reversed())
                .limit(size)
                .collect(Collectors.toList());
    }
}

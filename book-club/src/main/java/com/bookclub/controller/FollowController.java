package com.bookclub.controller;

import com.bookclub.security.UserDetailsImpl;
import com.bookclub.service.FollowService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/follow")
public class FollowController {
    private final FollowService followService;

    public FollowController(FollowService followService) {
        this.followService = followService;
    }

    @PostMapping("/{userId}")
    public ResponseEntity<?> followUser(@PathVariable UUID userId, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        followService.followUser(userDetails.getId(), userId);
        return ResponseEntity.ok("Successfully followed user");
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<?> unfollowUser(@PathVariable UUID userId, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        followService.unfollowUser(userDetails.getId(), userId);
        return ResponseEntity.ok("Successfully unfollowed user");
    }
}

package com.bookclub.controller;

import com.bookclub.dto.GoalRequest;
import com.bookclub.model.ReadingGoal;
import com.bookclub.security.UserDetailsImpl;
import com.bookclub.service.GoalService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/goals")
public class GoalController {
    private final GoalService goalService;

    public GoalController(GoalService goalService) {
        this.goalService = goalService;
    }

    @PostMapping
    public ResponseEntity<ReadingGoal> setGoal(@RequestBody GoalRequest request, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(goalService.setGoal(userDetails.getId(), request));
    }

    @GetMapping("/me")
    public ResponseEntity<ReadingGoal> getMyGoal(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return goalService.getCurrentYearGoal(userDetails.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

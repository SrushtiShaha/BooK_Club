package com.bookclub.service;

import com.bookclub.dto.GoalRequest;
import com.bookclub.model.ReadingGoal;
import com.bookclub.model.User;
import com.bookclub.repository.ReadingGoalRepository;
import com.bookclub.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;
import java.time.Year;

@Service
public class GoalService {
    private final ReadingGoalRepository goalRepository;
    private final UserRepository userRepository;

    public GoalService(ReadingGoalRepository goalRepository, UserRepository userRepository) {
        this.goalRepository = goalRepository;
        this.userRepository = userRepository;
    }

    public ReadingGoal setGoal(UUID userId, GoalRequest request) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        
        Optional<ReadingGoal> existingGoal = goalRepository.findByUserIdAndYear(userId, request.getYear());
        ReadingGoal goal;

        if (existingGoal.isPresent()) {
            goal = existingGoal.get();
            goal.setTargetBooks(request.getTargetBooks());
        } else {
            goal = new ReadingGoal();
            goal.setUser(user);
            goal.setYear(request.getYear());
            goal.setTargetBooks(request.getTargetBooks());
        }

        return goalRepository.save(goal);
    }

    public Optional<ReadingGoal> getCurrentYearGoal(UUID userId) {
        int currentYear = Year.now().getValue();
        return goalRepository.findByUserIdAndYear(userId, currentYear);
    }
}

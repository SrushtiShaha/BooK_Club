package com.bookclub.repository;

import com.bookclub.model.ReadingGoal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ReadingGoalRepository extends JpaRepository<ReadingGoal, UUID> {
    Optional<ReadingGoal> findByUserIdAndYear(UUID userId, Integer year);
}

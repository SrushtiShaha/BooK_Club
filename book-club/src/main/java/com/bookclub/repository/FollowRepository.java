package com.bookclub.repository;

import com.bookclub.model.Follow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface FollowRepository extends JpaRepository<Follow, UUID> {
    Optional<Follow> findByFollowerIdAndFollowedId(UUID followerId, UUID followedId);
    
    @Query("SELECT f.followed.id FROM Follow f WHERE f.follower.id = :followerId")
    List<UUID> findFollowingIds(@Param("followerId") UUID followerId);
}

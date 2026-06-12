package com.bookclub.repository;

import com.bookclub.model.UserBook;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserBookRepository extends JpaRepository<UserBook, UUID> {
    List<UserBook> findByUserId(UUID userId);
    Optional<UserBook> findByUserIdAndBookId(UUID userId, UUID bookId);

    @Query("SELECT ub FROM UserBook ub WHERE ub.user.id IN :userIds ORDER BY ub.updatedAt DESC")
    List<UserBook> findRecentActivityByUsers(@Param("userIds") List<UUID> userIds, Pageable pageable);
}

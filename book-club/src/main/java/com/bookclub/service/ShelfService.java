package com.bookclub.service;

import com.bookclub.dto.ShelfRequest;
import com.bookclub.model.Book;
import com.bookclub.model.User;
import com.bookclub.model.UserBook;
import com.bookclub.repository.BookRepository;
import com.bookclub.repository.UserBookRepository;
import com.bookclub.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ShelfService {
    private final UserBookRepository userBookRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    public ShelfService(UserBookRepository userBookRepository, UserRepository userRepository, BookRepository bookRepository) {
        this.userBookRepository = userBookRepository;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
    }

    public List<UserBook> getUserShelf(UUID userId) {
        return userBookRepository.findByUserId(userId);
    }

    public UserBook addOrUpdateBookOnShelf(UUID userId, ShelfRequest request) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Book book = bookRepository.findById(request.getBookId()).orElseThrow(() -> new RuntimeException("Book not found"));

        Optional<UserBook> existingRecord = userBookRepository.findByUserIdAndBookId(userId, book.getId());

        UserBook userBook;
        if (existingRecord.isPresent()) {
            userBook = existingRecord.get();
            userBook.setStatus(request.getStatus());
            if (request.getProgressPercentage() != null) {
                userBook.setProgressPercentage(request.getProgressPercentage());
            }
        } else {
            userBook = new UserBook();
            userBook.setUser(user);
            userBook.setBook(book);
            userBook.setStatus(request.getStatus());
            userBook.setProgressPercentage(request.getProgressPercentage() != null ? request.getProgressPercentage() : 0);
        }

        return userBookRepository.save(userBook);
    }
}

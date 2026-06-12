package com.bookclub.config;

import com.bookclub.model.Book;
import com.bookclub.repository.BookRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder {
    private final BookRepository bookRepository;

    public DataSeeder(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    @PostConstruct
    public void seedData() {
        if (bookRepository.count() == 0) {
            Book b1 = new Book();
            b1.setTitle("Dune");
            b1.setAuthor("Frank Herbert");
            bookRepository.save(b1);

            Book b2 = new Book();
            b2.setTitle("Project Hail Mary");
            b2.setAuthor("Andy Weir");
            bookRepository.save(b2);

            Book b3 = new Book();
            b3.setTitle("Atomic Habits");
            b3.setAuthor("James Clear");
            bookRepository.save(b3);

            Book b4 = new Book();
            b4.setTitle("The Three-Body Problem");
            b4.setAuthor("Cixin Liu");
            bookRepository.save(b4);
        }
    }
}

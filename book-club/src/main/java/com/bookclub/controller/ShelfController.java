package com.bookclub.controller;

import com.bookclub.dto.ShelfRequest;
import com.bookclub.model.UserBook;
import com.bookclub.security.UserDetailsImpl;
import com.bookclub.service.ShelfService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shelf")
public class ShelfController {
    private final ShelfService shelfService;

    public ShelfController(ShelfService shelfService) {
        this.shelfService = shelfService;
    }

    @GetMapping("/me")
    public ResponseEntity<List<UserBook>> getMyShelf(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(shelfService.getUserShelf(userDetails.getId()));
    }

    @PostMapping
    public ResponseEntity<UserBook> addBookToShelf(@RequestBody ShelfRequest request, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(shelfService.addOrUpdateBookOnShelf(userDetails.getId(), request));
    }

    @PatchMapping
    public ResponseEntity<UserBook> updateShelfStatus(@RequestBody ShelfRequest request, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return ResponseEntity.ok(shelfService.addOrUpdateBookOnShelf(userDetails.getId(), request));
    }
}

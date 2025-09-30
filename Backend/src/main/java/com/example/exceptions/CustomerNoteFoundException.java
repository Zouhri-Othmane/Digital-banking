package com.example.exceptions;
public class CustomerNoteFoundException extends RuntimeException {
    public CustomerNoteFoundException(String message) {
        super(message);
    }
}

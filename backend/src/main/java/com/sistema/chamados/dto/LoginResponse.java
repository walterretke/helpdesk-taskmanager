package com.sistema.chamados.dto;

public record LoginResponse(
        Long id,
        String username,
        String role,
        String token
) {}

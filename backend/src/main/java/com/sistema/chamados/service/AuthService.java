package com.sistema.chamados.service;

import com.sistema.chamados.dto.LoginRequest;
import com.sistema.chamados.dto.LoginResponse;
import com.sistema.chamados.exception.UnauthorizedException;
import com.sistema.chamados.model.Usuario;
import com.sistema.chamados.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenStore tokenStore;

    public LoginResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByUsername(request.username())
                .orElseThrow(() -> new UnauthorizedException("Credenciais inválidas"));

        if (!passwordEncoder.matches(request.password(), usuario.getPassword())) {
            throw new UnauthorizedException("Credenciais inválidas");
        }

        String token = tokenStore.generate(usuario);
        return new LoginResponse(usuario.getId(), usuario.getUsername(), usuario.getRole().name(), token);
    }
}

package com.sistema.chamados.service;

import com.sistema.chamados.model.Role;
import com.sistema.chamados.model.Usuario;
import com.sistema.chamados.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataLoader implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (usuarioRepository.count() > 0) return;

        String encodedPassword = passwordEncoder.encode("123456");

        usuarioRepository.saveAll(List.of(
                Usuario.builder().username("cliente01").password(encodedPassword).role(Role.CLIENTE).build(),
                Usuario.builder().username("cliente02").password(encodedPassword).role(Role.CLIENTE).build(),
                Usuario.builder().username("atendente01").password(encodedPassword).role(Role.ATENDENTE).build()
        ));

        log.info("Usuários de demonstração criados: cliente01, cliente02, atendente01 (senha: 123456)");
    }
}

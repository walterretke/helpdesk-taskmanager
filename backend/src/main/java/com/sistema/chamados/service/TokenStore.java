package com.sistema.chamados.service;

import com.sistema.chamados.model.Usuario;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class TokenStore {

    private final Map<String, Usuario> store = new ConcurrentHashMap<>();

    public String generate(Usuario usuario) {
        String token = UUID.randomUUID().toString();
        store.put(token, usuario);
        return token;
    }

    public Usuario resolve(String token) {
        return store.get(token);
    }

    public void invalidate(String token) {
        store.remove(token);
    }
}

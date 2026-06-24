package com.sistema.chamados.dto;

import com.sistema.chamados.model.Chamado;

import java.time.LocalDateTime;

public record ChamadoResponse(
        Long id,
        String titulo,
        String descricao,
        String status,
        LocalDateTime dataCriacao,
        LocalDateTime dataAtualizacao,
        UsuarioSummary usuarioCliente,
        UsuarioSummary usuarioAtendente
) {
    public record UsuarioSummary(Long id, String username, String role) {}

    public static ChamadoResponse from(Chamado c) {
        return new ChamadoResponse(
                c.getId(),
                c.getTitulo(),
                c.getDescricao(),
                c.getStatus().name(),
                c.getDataCriacao(),
                c.getDataAtualizacao(),
                new UsuarioSummary(
                        c.getUsuarioCliente().getId(),
                        c.getUsuarioCliente().getUsername(),
                        c.getUsuarioCliente().getRole().name()
                ),
                c.getUsuarioAtendente() != null
                        ? new UsuarioSummary(
                                c.getUsuarioAtendente().getId(),
                                c.getUsuarioAtendente().getUsername(),
                                c.getUsuarioAtendente().getRole().name())
                        : null
        );
    }
}

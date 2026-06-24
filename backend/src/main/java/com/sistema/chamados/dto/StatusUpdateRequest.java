package com.sistema.chamados.dto;

import com.sistema.chamados.model.StatusChamado;
import jakarta.validation.constraints.NotNull;

public record StatusUpdateRequest(
        @NotNull(message = "Status é obrigatório") StatusChamado status
) {}

package com.sistema.chamados.controller;

import com.sistema.chamados.dto.ChamadoRequest;
import com.sistema.chamados.dto.ChamadoResponse;
import com.sistema.chamados.dto.StatusUpdateRequest;
import com.sistema.chamados.model.Usuario;
import com.sistema.chamados.service.ChamadoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chamados")
@RequiredArgsConstructor
public class ChamadoController {

    private final ChamadoService chamadoService;

    @GetMapping
    public ResponseEntity<List<ChamadoResponse>> listar(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String titulo,
            @AuthenticationPrincipal Usuario currentUser) {
        return ResponseEntity.ok(chamadoService.listar(status, titulo, currentUser));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ChamadoResponse> buscarPorId(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario currentUser) {
        return ResponseEntity.ok(chamadoService.buscarPorId(id, currentUser));
    }

    @PostMapping
    public ResponseEntity<ChamadoResponse> criar(
            @Valid @RequestBody ChamadoRequest request,
            @AuthenticationPrincipal Usuario currentUser) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(chamadoService.criar(request, currentUser));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ChamadoResponse> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody ChamadoRequest request,
            @AuthenticationPrincipal Usuario currentUser) {
        return ResponseEntity.ok(chamadoService.atualizar(id, request, currentUser));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ChamadoResponse> atualizarStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request,
            @AuthenticationPrincipal Usuario currentUser) {
        return ResponseEntity.ok(chamadoService.atualizarStatus(id, request.status(), currentUser));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(
            @PathVariable Long id,
            @AuthenticationPrincipal Usuario currentUser) {
        chamadoService.excluir(id, currentUser);
        return ResponseEntity.noContent().build();
    }
}

package com.sistema.chamados.service;

import com.sistema.chamados.dto.ChamadoRequest;
import com.sistema.chamados.dto.ChamadoResponse;
import com.sistema.chamados.exception.BusinessException;
import com.sistema.chamados.exception.ResourceNotFoundException;
import com.sistema.chamados.model.Chamado;
import com.sistema.chamados.model.Role;
import com.sistema.chamados.model.StatusChamado;
import com.sistema.chamados.model.Usuario;
import com.sistema.chamados.repository.ChamadoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ChamadoService {

    private final ChamadoRepository chamadoRepository;

    @Transactional(readOnly = true)
    public List<ChamadoResponse> listar(String statusParam, String titulo, Usuario currentUser) {
        StatusChamado status = resolveStatus(statusParam);
        String tituloFilter = (titulo != null && !titulo.isBlank()) ? titulo : null;

        List<Chamado> chamados = currentUser.getRole() == Role.ATENDENTE
                ? chamadoRepository.findWithFilters(status, tituloFilter)
                : chamadoRepository.findByClienteWithFilters(currentUser, status, tituloFilter);

        return chamados.stream().map(ChamadoResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public ChamadoResponse buscarPorId(Long id, Usuario currentUser) {
        return ChamadoResponse.from(findAndValidateAccess(id, currentUser));
    }

    public ChamadoResponse criar(ChamadoRequest request, Usuario currentUser) {
        Chamado chamado = Chamado.builder()
                .titulo(request.titulo())
                .descricao(request.descricao())
                .status(StatusChamado.ABERTO)
                .usuarioCliente(currentUser)
                .build();
        return ChamadoResponse.from(chamadoRepository.save(chamado));
    }

    public ChamadoResponse atualizar(Long id, ChamadoRequest request, Usuario currentUser) {
        Chamado chamado = findAndValidateAccess(id, currentUser);
        chamado.setTitulo(request.titulo());
        chamado.setDescricao(request.descricao());
        if (currentUser.getRole() == Role.ATENDENTE && request.status() != null) {
            chamado.setStatus(request.status());
        }
        return ChamadoResponse.from(chamadoRepository.save(chamado));
    }

    public ChamadoResponse atualizarStatus(Long id, StatusChamado novoStatus, Usuario currentUser) {
        if (currentUser.getRole() != Role.ATENDENTE) {
            throw new BusinessException("Apenas atendentes podem alterar o status do chamado");
        }
        Chamado chamado = chamadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Chamado não encontrado"));
        chamado.setStatus(novoStatus);
        return ChamadoResponse.from(chamadoRepository.save(chamado));
    }

    public void excluir(Long id, Usuario currentUser) {
        chamadoRepository.delete(findAndValidateAccess(id, currentUser));
    }

    private Chamado findAndValidateAccess(Long id, Usuario currentUser) {
        Chamado chamado = chamadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Chamado não encontrado: id=" + id));
        if (currentUser.getRole() == Role.CLIENTE
                && !chamado.getUsuarioCliente().getId().equals(currentUser.getId())) {
            throw new BusinessException("Acesso negado a este chamado");
        }
        return chamado;
    }

    private StatusChamado resolveStatus(String statusParam) {
        if (statusParam == null || statusParam.isBlank()) return null;
        try {
            return StatusChamado.valueOf(statusParam.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new BusinessException("Status inválido: " + statusParam);
        }
    }
}

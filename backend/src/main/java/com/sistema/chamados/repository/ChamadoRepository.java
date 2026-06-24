package com.sistema.chamados.repository;

import com.sistema.chamados.model.Chamado;
import com.sistema.chamados.model.StatusChamado;
import com.sistema.chamados.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ChamadoRepository extends JpaRepository<Chamado, Long> {

    @Query("SELECT c FROM Chamado c WHERE " +
           "(:status IS NULL OR c.status = :status) AND " +
           "(:titulo IS NULL OR LOWER(c.titulo) LIKE LOWER(CONCAT('%', :titulo, '%')))")
    List<Chamado> findWithFilters(@Param("status") StatusChamado status,
                                  @Param("titulo") String titulo);

    @Query("SELECT c FROM Chamado c WHERE c.usuarioCliente = :cliente AND " +
           "(:status IS NULL OR c.status = :status) AND " +
           "(:titulo IS NULL OR LOWER(c.titulo) LIKE LOWER(CONCAT('%', :titulo, '%')))")
    List<Chamado> findByClienteWithFilters(@Param("cliente") Usuario cliente,
                                            @Param("status") StatusChamado status,
                                            @Param("titulo") String titulo);
}

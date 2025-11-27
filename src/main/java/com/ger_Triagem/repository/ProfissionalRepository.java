package com.ger_Triagem.repository;

import com.ger_Triagem.entities.Profissional;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ProfissionalRepository extends JpaRepository<Profissional, Long> {
    Optional<Profissional> findByEmail(String email);
    Optional<Profissional> findByCodigoAcesso(String codigoAcesso);
    boolean existsByEmail(String email);
    boolean existsByCodigoAcesso(String codigoAcesso);
}
package com.ger_Triagem.repository;

import com.ger_Triagem.entities.Triagem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TriagemRepository extends JpaRepository<Triagem, Long> {
    List<Triagem> findByOrderByDataCriacaoDesc();
}
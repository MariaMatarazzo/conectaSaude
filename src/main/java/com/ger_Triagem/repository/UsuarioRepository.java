package com.ger_Triagem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ger_Triagem.entities.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
	Usuario findByEmail(String email);

}

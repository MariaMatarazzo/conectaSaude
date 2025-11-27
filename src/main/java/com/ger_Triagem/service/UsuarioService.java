package com.ger_Triagem.service;

import com.ger_Triagem.entities.Usuario;
import com.ger_Triagem.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // ----------------------
    // CADASTRO
    // ----------------------
    public Usuario register(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    // ----------------------
    // LOGIN
    // ----------------------
    public Usuario login(String email, String senha) {
        Usuario usuario = usuarioRepository.findByEmail(email);

        if (usuario != null && usuario.getSenha().equals(senha)) {
            return usuario;
        }
        return null;
    }

    // ----------------------
    // LISTAR
    // ----------------------
    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    // ----------------------
    // BUSCAR POR ID
    // ----------------------
    public Usuario buscarPorId(Long id) {
        return usuarioRepository.findById(id).orElse(null);
    }

    // ----------------------
    // ATUALIZAR
    // ----------------------
    public Usuario atualizar(Long id, Usuario novosDados) {
        Usuario usuario = buscarPorId(id);

        if (usuario == null) return null;

        usuario.setNome(novosDados.getNome());
        usuario.setEmail(novosDados.getEmail());
        usuario.setSenha(novosDados.getSenha());

        return usuarioRepository.save(usuario);
    }

    // ----------------------
    // DELETAR
    // ----------------------
    public boolean deletar(Long id) {
        if (!usuarioRepository.existsById(id)) return false;

        usuarioRepository.deleteById(id);
        return true;
    }
}

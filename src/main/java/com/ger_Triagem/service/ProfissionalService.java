package com.ger_Triagem.service;

import com.ger_Triagem.entities.Profissional;
import com.ger_Triagem.repository.ProfissionalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProfissionalService {
    
    @Autowired
    private ProfissionalRepository profissionalRepository;
    
    public Profissional login(String email, String senha) {
        Optional<Profissional> profissional = profissionalRepository.findByEmail(email);
        if (profissional.isPresent() && profissional.get().getSenha().equals(senha)) {
            return profissional.get();
        }
        return null;
    }
    
    public Profissional loginComCodigo(String codigoAcesso, String senha) {
        Optional<Profissional> profissional = profissionalRepository.findByCodigoAcesso(codigoAcesso);
        if (profissional.isPresent() && profissional.get().getSenha().equals(senha)) {
            return profissional.get();
        }
        return null;
    }
    
    public Profissional cadastrarProfissional(Profissional profissional) {
        if (profissionalRepository.existsByEmail(profissional.getEmail())) {
            throw new RuntimeException("Email já cadastrado");
        }
        if (profissionalRepository.existsByCodigoAcesso(profissional.getCodigoAcesso())) {
            throw new RuntimeException("Código de acesso já existe");
        }
        return profissionalRepository.save(profissional);
    }
    
    public Profissional buscarPorId(Long id) {
        return profissionalRepository.findById(id).orElse(null);
    }
    
    public List<Profissional> listarTodos() {
        return profissionalRepository.findAll();
    }
    
    public Profissional atualizar(Long id, Profissional profissionalAtualizado) {
        Optional<Profissional> profissionalExistente = profissionalRepository.findById(id);
        if (profissionalExistente.isPresent()) {
            Profissional profissional = profissionalExistente.get();
            if (profissionalAtualizado.getNome() != null) {
                profissional.setNome(profissionalAtualizado.getNome());
            }
            if (profissionalAtualizado.getEmail() != null) {
                profissional.setEmail(profissionalAtualizado.getEmail());
            }
            if (profissionalAtualizado.getSenha() != null) {
                profissional.setSenha(profissionalAtualizado.getSenha());
            }
            if (profissionalAtualizado.getEspecialidade() != null) {
                profissional.setEspecialidade(profissionalAtualizado.getEspecialidade());
            }
            if (profissionalAtualizado.getCodigoAcesso() != null) {
                profissional.setCodigoAcesso(profissionalAtualizado.getCodigoAcesso());
            }
            return profissionalRepository.save(profissional);
        }
        return null;
    }
    
    public boolean deletar(Long id) {
        if (profissionalRepository.existsById(id)) {
            profissionalRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
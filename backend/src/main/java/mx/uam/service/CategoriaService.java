package mx.uam.service;

import mx.uam.model.dto.CategoriaDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CategoriaService {
    CategoriaDTO create(CategoriaDTO dto);
    CategoriaDTO update(Integer id, CategoriaDTO dto);
    void delete(Integer id);
    CategoriaDTO getById(Integer id);
    Page<CategoriaDTO> getAll(Pageable pageable);
}
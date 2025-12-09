package mx.uam.service.impl;

import mx.uam.exception.BadRequestException;
import mx.uam.exception.ResourceNotFoundException;
import mx.uam.model.dto.CategoriaDTO;
import mx.uam.model.entity.Categoria;
import mx.uam.mapper.DtoMapper;
import mx.uam.repository.CategoriaRepository;
import mx.uam.service.CategoriaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;


@Service
public class CategoriaServiceImpl implements CategoriaService {

    private final CategoriaRepository categoriaRepository;

    @Autowired
    public CategoriaServiceImpl(CategoriaRepository repo) {
        this.categoriaRepository = repo;
    }

    @Override
    public CategoriaDTO create(CategoriaDTO dto) {
        if (categoriaRepository.existsByNombre(dto.getNombre())) {
            throw new BadRequestException("Ya existe una categoría con ese nombre");
        }
        Categoria entity = DtoMapper.toEntity(dto);
        Categoria saved = categoriaRepository.save(entity);
        return DtoMapper.toDto(saved);
    }

    @Override
    public CategoriaDTO update(Integer id, CategoriaDTO dto) {
        Categoria cat = categoriaRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con id " + id));
        cat.setNombre(dto.getNombre());
        cat.setDescripcion(dto.getDescripcion());
        Categoria updated = categoriaRepository.save(cat);
        return DtoMapper.toDto(updated);
    }

    @Override
    public void delete(Integer id) {
        Categoria cat = categoriaRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con id " + id));
        categoriaRepository.delete(cat);
    }

    @Override
    public CategoriaDTO getById(Integer id) {
        Categoria cat = categoriaRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con id " + id));
        return DtoMapper.toDto(cat);
    }

    @Override
    public Page<CategoriaDTO> getAll(Pageable pageable) {
        Page<Categoria> page = categoriaRepository.findAll(pageable);
        return page.map(DtoMapper::toDto);
    }
}

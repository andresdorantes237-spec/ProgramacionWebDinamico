package mx.uam.service.impl;

import mx.uam.model.dto.ProductoDTO;
import mx.uam.model.entity.Categoria;
import mx.uam.model.entity.Producto;
import mx.uam.mapper.DtoMapper;
import mx.uam.repository.CategoriaRepository;
import mx.uam.repository.ProductoRepository;
import mx.uam.service.ProductoService;
import mx.uam.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;

    @Autowired
    public ProductoServiceImpl(ProductoRepository productoRepository, CategoriaRepository categoriaRepository) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
    }

    @Override
    public ProductoDTO create(ProductoDTO dto) {
        Categoria cat = categoriaRepository.findById(dto.getIdCategoria())
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con id " + dto.getIdCategoria()));
        Producto entity = DtoMapper.toEntity(dto, cat);
        Producto saved = productoRepository.save(entity);
        return DtoMapper.toDto(saved);
    }

    @Override
    public ProductoDTO update(Integer id, ProductoDTO dto) {
        Producto prod = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id " + id));
        Categoria cat = categoriaRepository.findById(dto.getIdCategoria())
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con id " + dto.getIdCategoria()));
        prod.setNombre(dto.getNombre());
        prod.setDescripcion(dto.getDescripcion());
        prod.setPrecio(dto.getPrecio());
        prod.setStock(dto.getStock());
        prod.setCategoria(cat);
        Producto updated = productoRepository.save(prod);
        return DtoMapper.toDto(updated);
    }

    @Override
    public void delete(Integer id) {
        Producto prod = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id " + id));
        productoRepository.delete(prod);
    }

    @Override
    public ProductoDTO getById(Integer id) {
        Producto prod = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id " + id));
        return DtoMapper.toDto(prod);
    }

    @Override
    public Page<ProductoDTO> getAll(String q, Pageable pageable) {
        Page<Producto> page;
        if (q == null || q.trim().isEmpty()) {
            page = productoRepository.findAll(pageable);
        } else {
            page = productoRepository.findByNombreContainingIgnoreCase(q, pageable);
        }
        return page.map(DtoMapper::toDto);
    }
}

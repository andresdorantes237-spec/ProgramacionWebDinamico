package mx.uam.service;

import mx.uam.model.dto.ProductoDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductoService {
    ProductoDTO create(ProductoDTO dto);
    ProductoDTO update(Integer id, ProductoDTO dto);
    void delete(Integer id);
    ProductoDTO getById(Integer id);
    Page<ProductoDTO> getAll(String q, Pageable pageable); // q -> filtro por nombre
}

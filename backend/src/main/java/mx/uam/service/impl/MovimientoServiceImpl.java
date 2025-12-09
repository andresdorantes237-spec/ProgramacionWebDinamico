package mx.uam.service.impl;

import mx.uam.model.dto.MovimientoDTO;
import mx.uam.model.entity.MovimientoStock;
import mx.uam.model.entity.Producto;
import mx.uam.mapper.DtoMapper;
import mx.uam.repository.MovimientoStockRepository;
import mx.uam.exception.ResourceNotFoundException;
import mx.uam.repository.ProductoRepository;
import mx.uam.service.MovimientoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MovimientoServiceImpl implements MovimientoService {

    private final MovimientoStockRepository movimientoRepo;
    private final ProductoRepository productoRepo;

    @Autowired
    public MovimientoServiceImpl(MovimientoStockRepository movimientoRepo, ProductoRepository productoRepo) {
        this.movimientoRepo = movimientoRepo;
        this.productoRepo = productoRepo;
    }

    @Override
    @Transactional
    public MovimientoDTO create(MovimientoDTO dto) {
        Producto producto = productoRepo.findById(dto.getIdProducto())
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id " + dto.getIdProducto()));

        // Aplicar movimiento al stock
        if (dto.getTipo().name().equalsIgnoreCase("entrada")) {
            producto.setStock(producto.getStock() + dto.getCantidad());
        } else {
            int newStock = producto.getStock() - dto.getCantidad();
            if (newStock < 0) {
                throw new IllegalArgumentException("No hay stock suficiente para la salida solicitada");
            }
            producto.setStock(newStock);
        }
        productoRepo.save(producto);

        MovimientoStock movimiento = DtoMapper.toEntity(dto, producto);
        MovimientoStock saved = movimientoRepo.save(movimiento);
        return DtoMapper.toDto(saved);
    }

    @Override
    public List<MovimientoDTO> getByProducto(Integer idProducto) {
        Producto producto = productoRepo.findById(idProducto)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id " + idProducto));
        return movimientoRepo.findByProducto(producto).stream()
                .map(DtoMapper::toDto)
                .collect(Collectors.toList());
    }
}

package mx.uam.mapper;
import mx.uam.model.dto.CategoriaDTO;
import mx.uam.model.dto.MovimientoDTO;
import mx.uam.model.dto.ProductoDTO;
import mx.uam.model.entity.*;
public class DtoMapper {

    // Categoria
    public static Categoria toEntity(CategoriaDTO dto) {
        Categoria c = new Categoria();
        c.setNombre(dto.getNombre());
        c.setDescripcion(dto.getDescripcion());
        if (dto.getIdCategoria() != null) c.setIdCategoria(dto.getIdCategoria());
        return c;
    }

    public static CategoriaDTO toDto(Categoria c) {
        CategoriaDTO dto = new CategoriaDTO();
        dto.setIdCategoria(c.getIdCategoria());
        dto.setNombre(c.getNombre());
        dto.setDescripcion(c.getDescripcion());
        return dto;
    }

    // Producto
    public static Producto toEntity(ProductoDTO dto, Categoria cat) {
        Producto p = new Producto();
        if (dto.getIdProducto() != null) p.setIdProducto(dto.getIdProducto());
        p.setNombre(dto.getNombre());
        p.setDescripcion(dto.getDescripcion());
        p.setPrecio(dto.getPrecio());
        p.setStock(dto.getStock());
        p.setCategoria(cat);
        return p;
    }

    public static ProductoDTO toDto(Producto p) {
        ProductoDTO dto = new ProductoDTO();
        dto.setIdProducto(p.getIdProducto());
        dto.setNombre(p.getNombre());
        dto.setDescripcion(p.getDescripcion());
        dto.setPrecio(p.getPrecio());
        dto.setStock(p.getStock());
        dto.setIdCategoria(p.getCategoria() != null ? p.getCategoria().getIdCategoria() : null);
        return dto;
    }

    // Movimiento
    public static MovimientoStock toEntity(MovimientoDTO dto, Producto producto) {
        MovimientoStock m = new MovimientoStock();
        if (dto.getIdMovimiento() != null) m.setIdMovimiento(dto.getIdMovimiento());
        m.setProducto(producto);
        m.setTipo(dto.getTipo());
        m.setCantidad(dto.getCantidad());
        m.setDescripcion(dto.getDescripcion());
        return m;
    }

    public static MovimientoDTO toDto(MovimientoStock m) {
        MovimientoDTO dto = new MovimientoDTO();
        dto.setIdMovimiento(m.getIdMovimiento());
        dto.setIdProducto(m.getProducto() != null ? m.getProducto().getIdProducto() : null);
        dto.setTipo(m.getTipo());
        dto.setCantidad(m.getCantidad());
        dto.setDescripcion(m.getDescripcion());
        return dto;
    }
}
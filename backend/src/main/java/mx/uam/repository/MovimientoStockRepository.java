package mx.uam.repository;


import mx.uam.model.entity.MovimientoStock;
import mx.uam.model.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MovimientoStockRepository extends JpaRepository<MovimientoStock, Integer> {
    List<MovimientoStock> findByProducto(Producto producto);
}

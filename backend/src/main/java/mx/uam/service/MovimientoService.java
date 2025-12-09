package mx.uam.service;

import mx.uam.model.dto.MovimientoDTO;
import java.util.List;

public interface MovimientoService {
    MovimientoDTO create(MovimientoDTO dto);
    List<MovimientoDTO> getByProducto(Integer idProducto);
}

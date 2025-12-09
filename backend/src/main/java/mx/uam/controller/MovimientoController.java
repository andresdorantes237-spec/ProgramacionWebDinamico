package mx.uam.controller;

import mx.uam.model.dto.MovimientoDTO;
import mx.uam.service.MovimientoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movimientos")
public class MovimientoController {

    private final MovimientoService service;

    @Autowired
    public MovimientoController(MovimientoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<MovimientoDTO> create(@Validated @RequestBody MovimientoDTO dto) {
        MovimientoDTO created = service.create(dto);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/producto/{idProducto}")
    public ResponseEntity<List<MovimientoDTO>> getByProducto(@PathVariable Integer idProducto) {
        return ResponseEntity.ok(service.getByProducto(idProducto));
    }
}
# Documentación del Sistema de Gestión de Inventario

## Índice
1. [Introducción](#introducción)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Backend - Spring Boot](#backend---spring-boot)
4. [Frontend - Angular](#frontend---angular)
5. [Base de Datos](#base-de-datos)
6. [Funcionalidades Implementadas](#funcionalidades-implementadas)
7. [Flujo de Datos](#flujo-de-datos)
8. [Decisiones Técnicas](#decisiones-técnicas)

---

## Introducción

Este proyecto es un **Sistema de Gestión de Inventario** que permite administrar productos, categorías y movimientos de stock. Está diseñado con una arquitectura cliente-servidor moderna, separando completamente el frontend del backend.

**¿Por qué este proyecto?**
- Aprender a crear aplicaciones web completas desde cero
- Entender cómo el frontend y backend se comunican mediante APIs REST
- Practicar con tecnologías actuales del mercado laboral
- Implementar operaciones CRUD (Crear, Leer, Actualizar, Eliminar)

---

## Arquitectura del Sistema

El sistema utiliza una **arquitectura de tres capas**:

```
┌─────────────────┐
│   FRONTEND      │  ← Usuario interactúa aquí (Angular)
│   (Angular)     │
└────────┬────────┘
         │ HTTP/JSON
         ↓
┌─────────────────┐
│    BACKEND      │  ← Lógica de negocio (Spring Boot)
│  (Spring Boot)  │
└────────┬────────┘
         │ JDBC
         ↓
┌─────────────────┐
│  BASE DE DATOS  │  ← Almacenamiento persistente (MySQL)
│     (MySQL)     │
└─────────────────┘
```

### ¿Por qué separar frontend y backend?

1. **Mantenimiento más fácil**: Si quiero cambiar el diseño visual, solo modifico Angular sin tocar el backend
2. **Reutilización**: El mismo backend puede servir a diferentes frontends (web, móvil, desktop)
3. **Especialización**: Un equipo puede trabajar en el frontend y otro en el backend sin conflictos
4. **Escalabilidad**: Puedo tener muchos clientes (frontend) conectándose a un solo servidor (backend)

---

## Backend - Spring Boot

El backend es el "cerebro" de la aplicación. Maneja toda la lógica de negocio y se comunica con la base de datos.

### Estructura del Proyecto Backend

```
backend/
├── src/main/java/mx/uam/
│   ├── Main.java                    ← Punto de entrada de la aplicación
│   ├── config/
│   │   └── WebConfig.java           ← Configuración de CORS
│   ├── controller/                  ← Reciben peticiones HTTP
│   │   ├── ProductoController.java
│   │   ├── CategoriaController.java
│   │   └── MovimientoController.java
│   ├── service/                     ← Lógica de negocio
│   │   ├── ProductoService.java
│   │   ├── CategoriaService.java
│   │   └── MovimientoService.java
│   ├── repository/                  ← Acceso a base de datos
│   │   ├── ProductoRepository.java
│   │   ├── CategoriaRepository.java
│   │   └── MovimientoStockRepository.java
│   ├── model/
│   │   ├── entity/                  ← Representan tablas de la BD
│   │   │   ├── Producto.java
│   │   │   ├── Categoria.java
│   │   │   └── MovimientoStock.java
│   │   └── dto/                     ← Objetos para transferir datos
│   │       ├── ProductoDTO.java
│   │       ├── CategoriaDTO.java
│   │       └── MovimientoDTO.java
│   └── exception/                   ← Manejo de errores
└── src/main/resources/
    └── application.properties       ← Configuración de conexión a BD
```

### ¿Qué hace cada capa?

#### 1. **Controllers (Controladores)**
Son los "recepcionistas" del backend. Reciben las peticiones HTTP del frontend y devuelven respuestas.

**Ejemplo:** `ProductoController.java`
```java
@RestController
@RequestMapping("/api/productos")
public class ProductoController {
    
    // GET http://localhost:8080/api/productos
    // Devuelve todos los productos con paginación
    @GetMapping
    public Page<ProductoDTO> getAllProductos() {
        return productoService.findAll(pageable);
    }
    
    // POST http://localhost:8080/api/productos
    // Crea un nuevo producto
    @PostMapping
    public ProductoDTO createProducto(@RequestBody ProductoDTO dto) {
        return productoService.save(dto);
    }
}
```

**¿Por qué usamos `@RestController`?**
- Le dice a Spring que esta clase va a recibir y responder peticiones HTTP
- Automáticamente convierte objetos Java a JSON (lo que entiende el frontend)

**¿Por qué usar `@RequestMapping`?**
- Define la ruta base: todas las URLs de productos empiezan con `/api/productos`
- Organiza mejor el código: si cambio la ruta, solo la modifico en un lugar

#### 2. **Services (Servicios)**
Aquí está la **lógica de negocio**. Los servicios deciden qué hacer con los datos.

**Ejemplo:** `MovimientoServiceImpl.java`
```java
@Service
public class MovimientoServiceImpl implements MovimientoService {
    
    public MovimientoDTO registrarMovimiento(MovimientoDTO dto) {
        // 1. Buscar el producto
        Producto producto = productoRepository.findById(dto.getIdProducto())
            .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));
        
        // 2. Actualizar el stock según el tipo de movimiento
        if (dto.getTipo() == MovementType.ENTRADA) {
            producto.setStock(producto.getStock() + dto.getCantidad());
        } else {
            producto.setStock(producto.getStock() - dto.getCantidad());
        }
        
        // 3. Guardar el producto actualizado
        productoRepository.save(producto);
        
        // 4. Registrar el movimiento
        MovimientoStock movimiento = new MovimientoStock();
        movimiento.setProducto(producto);
        movimiento.setTipo(dto.getTipo());
        movimiento.setCantidad(dto.getCantidad());
        
        return mapper.toDTO(movimientoRepository.save(movimiento));
    }
}
```

**¿Por qué separar Controllers de Services?**
- **Responsabilidad única**: El controller solo maneja HTTP, el service maneja la lógica
- **Reutilización**: Puedo llamar al service desde diferentes controllers
- **Testing**: Puedo probar la lógica sin necesidad de hacer peticiones HTTP

#### 3. **Repositories (Repositorios)**
Son el puente entre Java y la base de datos. **Spring Data JPA** hace la magia por nosotros.

```java
@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    // Spring crea automáticamente estos métodos:
    // - save()
    // - findById()
    // - findAll()
    // - delete()
    
    // Solo necesito declarar métodos personalizados
    List<Producto> findByIdCategoria(Long idCategoria);
}
```

**¿Por qué es tan simple?**
- Spring Data JPA genera el código SQL automáticamente
- Solo declaro la interfaz, Spring implementa todo por mí
- Menos código = menos errores

#### 4. **Entities vs DTOs**

**Entity (Entidad):** Representa una **tabla de la base de datos**
```java
@Entity
@Table(name = "productos")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProducto;
    
    private String nombre;
    private Double precio;
    private Integer stock;
    
    @ManyToOne
    @JoinColumn(name = "id_categoria")
    private Categoria categoria; // Relación con otra tabla
}
```

**DTO (Data Transfer Object):** Objeto para **transferir datos** entre capas
```java
public class ProductoDTO {
    private Long idProducto;
    private String nombre;
    private Double precio;
    private Integer stock;
    private Long idCategoria; // Solo el ID, no toda la categoría
}
```

**¿Por qué usar ambos?**
1. **Seguridad**: No expongo toda la estructura de mi base de datos al frontend
2. **Control**: Decido exactamente qué datos enviar y recibir
3. **Evitar problemas**: Las relaciones (@ManyToOne) pueden causar loops infinitos en JSON

### Configuración Importante

**application.properties** - Conexión a la base de datos:
```properties
# Conexión a MySQL
spring.datasource.url=jdbc:mysql://localhost:3306/inventario
spring.datasource.username=root
spring.datasource.password=andres2005

# Hibernate crea/actualiza las tablas automáticamente
spring.jpa.hibernate.ddl-auto=update

# Muestra las consultas SQL en consola (útil para aprender)
spring.jpa.show-sql=true
```

**WebConfig.java** - Configuración de CORS:
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:4200") // Permite peticiones desde Angular
                .allowedMethods("GET", "POST", "PUT", "DELETE");
    }
}
```

**¿Qué es CORS y por qué lo necesito?**
- CORS = Cross-Origin Resource Sharing (Compartir recursos entre diferentes orígenes)
- Por seguridad, los navegadores bloquean peticiones entre diferentes dominios
- Angular corre en `localhost:4200` y el backend en `localhost:8080`
- Sin CORS, el navegador rechazaría las peticiones

---

## Frontend - Angular

El frontend es la **interfaz visual** donde el usuario interactúa. Angular se encarga de mostrar los datos y capturar las acciones del usuario.

### Estructura del Proyecto Frontend

```
frontend/src/app/
├── app.ts                           ← Componente raíz
├── app.html                         ← Template principal con navegación
├── app.routes.ts                    ← Definición de rutas
├── app.config.ts                    ← Configuración de Angular
│
├── models/                          ← Interfaces TypeScript
│   ├── producto.model.ts
│   ├── categoria.model.ts
│   └── movimiento.model.ts
│
├── services/                        ← Comunicación con el backend
│   ├── producto.service.ts
│   ├── categoria.service.ts
│   └── movimiento.service.ts
│
└── components/                      ← Componentes de UI
    ├── product-list.component.ts
    ├── product-form.component.ts
    ├── product-edit.component.ts
    ├── category-list.component.ts
    ├── category-form.component.ts
    ├── category-edit.component.ts
    ├── movimiento-list.component.ts
    └── movimiento-form.component.ts
```

### Conceptos Clave de Angular

#### 1. **Componentes**
Un componente = Bloque de construcción de la interfaz

Cada componente tiene:
- **TypeScript (.ts)**: Lógica y datos
- **HTML (.html)**: Estructura visual
- **CSS (.css)**: Estilos (en este proyecto están vacíos)

**Ejemplo:** `product-list.component.ts`
```typescript
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  // Señales para cambio de detección reactivo
  productos = signal<Producto[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  
  constructor(private productoService: ProductoService) {}
  
  ngOnInit(): void {
    this.load(); // Se ejecuta cuando el componente se muestra
  }
  
  load() {
    this.loading.set(true);
    this.productoService.getAll().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Error cargando productos');
        this.loading.set(false);
      }
    });
  }
}
```

**¿Qué hace cada parte?**
- `@Component`: Decorador que le dice a Angular "esto es un componente"
- `signal()`: Sistema reactivo de Angular 20 (alternativa a Zone.js)
- `ngOnInit()`: Se ejecuta una vez cuando el componente se carga
- `subscribe()`: Escucha la respuesta del backend (asíncrono)

#### 2. **Services (Servicios)**
Manejan la **comunicación HTTP** con el backend.

**Ejemplo:** `producto.service.ts`
```typescript
@Injectable({
  providedIn: 'root' // Un solo servicio para toda la app
})
export class ProductoService {
  private apiUrl = `${API_BASE}/productos`;
  
  constructor(private http: HttpClient) {}
  
  getAll(): Observable<Producto[]> {
    return this.http.get<Page<Producto>>(`${this.apiUrl}?size=100`)
      .pipe(
        map(page => page.content) // Extraigo solo el array de productos
      );
  }
  
  create(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, producto);
  }
  
  update(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, producto);
  }
  
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
```

**¿Por qué usar servicios?**
- **Centralización**: Todas las peticiones HTTP en un solo lugar
- **Reutilización**: Cualquier componente puede usar el servicio
- **Mantenimiento**: Si cambia la URL del backend, solo modifico el servicio

#### 3. **Routing (Enrutamiento)**
Define qué componente mostrar según la URL.

**app.routes.ts:**
```typescript
export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  
  // Lazy loading: carga el componente solo cuando se necesita
  { 
    path: 'productos', 
    loadComponent: () => import('./components/product-list.component')
      .then(m => m.ProductListComponent) 
  },
  { 
    path: 'productos/new', 
    loadComponent: () => import('./components/product-form.component')
      .then(m => m.ProductFormComponent) 
  },
  { 
    path: 'productos/:id/edit', 
    loadComponent: () => import('./components/product-edit.component')
      .then(m => m.ProductEditComponent) 
  }
];
```

**¿Qué es Lazy Loading?**
- Solo carga el componente cuando el usuario navega a esa ruta
- Reduce el tamaño inicial de la aplicación
- Mejora el tiempo de carga

#### 4. **Signals (Señales)**
Angular 20 introduce **signals** para detección de cambios sin Zone.js.

**Antes (sin signals):**
```typescript
productos: Producto[] = []; // Angular no sabe cuándo cambia
```

**Ahora (con signals):**
```typescript
productos = signal<Producto[]>([]); // Angular reacciona automáticamente

// Para modificar:
this.productos.set([...]); // Actualiza y re-renderiza

// Para leer en el template:
<div *ngFor="let p of productos()"> // Nota los paréntesis ()
```

**¿Por qué usar signals?**
- **Rendimiento**: Solo actualiza lo que cambió
- **Simplicidad**: Más intuitivo que Zone.js
- **Futuro**: Angular se está moviendo hacia este modelo

#### 5. **Template Syntax**
El HTML de Angular tiene "superpoderes":

```html
<!-- Mostrar condicionalmente -->
<div *ngIf="loading()">Cargando...</div>
<div *ngIf="error()">{{ error() }}</div>

<!-- Iterar sobre arrays -->
<tr *ngFor="let producto of productos()">
  <td>{{ producto.nombre }}</td>
  <td>{{ producto.precio | number:'1.2-2' }}</td> <!-- Pipes para formato -->
</tr>

<!-- Navegación -->
<a routerLink="/productos/new">Nuevo Producto</a>
<a [routerLink]="['/productos', producto.id, 'edit']">Editar</a>

<!-- Eventos -->
<button (click)="delete(producto.id)">Eliminar</button>

<!-- Two-way binding -->
<input [(ngModel)]="producto.nombre">
```

### Flujo de un Componente de Formulario

**product-form.component.ts:**
```typescript
export class ProductFormComponent implements OnInit {
  model: Producto = { nombre: '', precio: 0, stock: 0, idCategoria: 0 };
  categorias: Categoria[] = [];
  
  ngOnInit() {
    // Cargo las categorías para el dropdown
    this.categoriaService.getAll().subscribe(data => {
      this.categorias = data;
    });
  }
  
  onSubmit() {
    // Validación básica
    if (!this.model.nombre || this.model.precio <= 0) {
      alert('Complete todos los campos');
      return;
    }
    
    // Envío al backend
    this.productoService.create(this.model).subscribe({
      next: () => {
        alert('Producto creado');
        this.router.navigate(['/productos']); // Redirijo a la lista
      },
      error: (e) => {
        alert('Error: ' + (e?.error?.message || 'Error desconocido'));
      }
    });
  }
}
```

---

## Base de Datos

Uso **MySQL** para almacenar todos los datos de forma persistente.

### Tablas Principales

#### 1. **categorias**
```sql
CREATE TABLE categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(255)
);
```

#### 2. **productos**
```sql
CREATE TABLE productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    id_categoria INT,
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);
```

#### 3. **movimientos_stock**
```sql
CREATE TABLE movimientos_stock (
    id_movimiento INT AUTO_INCREMENT PRIMARY KEY,
    id_producto INT NOT NULL,
    tipo ENUM('ENTRADA', 'SALIDA') NOT NULL,
    cantidad INT NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    descripcion VARCHAR(255),
    FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);
```

### Relaciones

```
┌─────────────┐       ┌──────────────┐       ┌────────────────┐
│ categorias  │ 1   N │  productos   │ 1   N │ movimientos    │
│             │◄──────│              │◄──────│                │
│ id_categoria│       │ id_categoria │       │ id_producto    │
└─────────────┘       └──────────────┘       └────────────────┘
```

- **Una categoría** puede tener **muchos productos** (1:N)
- **Un producto** puede tener **muchos movimientos** (1:N)

---

## Funcionalidades Implementadas

### 1. **Gestión de Productos**
- ✅ Listar todos los productos con su categoría
- ✅ Crear nuevo producto
- ✅ Editar producto existente
- ✅ Eliminar producto
- ✅ Ver movimientos de stock de un producto

### 2. **Gestión de Categorías**
- ✅ Listar todas las categorías
- ✅ Crear nueva categoría
- ✅ Editar categoría existente
- ✅ Eliminar categoría
- ✅ Validación de nombres únicos

### 3. **Gestión de Stock**
- ✅ Registrar entrada de mercancía (aumenta stock)
- ✅ Registrar salida de mercancía (disminuye stock)
- ✅ Actualización automática del stock del producto
- ✅ Historial de todos los movimientos

### 4. **Características Técnicas**
- ✅ API REST con paginación
- ✅ Validaciones en frontend y backend
- ✅ Manejo de errores con mensajes descriptivos
- ✅ Navegación con lazy loading
- ✅ Signals para detección de cambios reactiva
- ✅ CORS configurado correctamente

---

## Flujo de Datos

### Ejemplo: Crear un Producto

1. **Usuario en el Frontend:**
   - Completa el formulario en `product-form.component.html`
   - Click en "Guardar"

2. **Componente Angular:**
   ```typescript
   onSubmit() {
     this.productoService.create(this.model).subscribe(...);
   }
   ```

3. **Service Angular:**
   ```typescript
   create(producto: Producto): Observable<Producto> {
     return this.http.post<Producto>(`${this.apiUrl}`, producto);
   }
   ```
   - Hace petición HTTP POST a `http://localhost:8080/api/productos`
   - Envía el objeto producto en formato JSON

4. **Controller Spring Boot:**
   ```java
   @PostMapping
   public ProductoDTO create(@RequestBody ProductoDTO dto) {
     return productoService.save(dto);
   }
   ```
   - Recibe el JSON y lo convierte a ProductoDTO
   - Llama al service

5. **Service Spring Boot:**
   ```java
   public ProductoDTO save(ProductoDTO dto) {
     Producto entity = mapper.toEntity(dto);
     Producto saved = repository.save(entity);
     return mapper.toDTO(saved);
   }
   ```
   - Convierte DTO → Entity
   - Guarda en la base de datos
   - Convierte Entity → DTO
   - Retorna el DTO

6. **Repository:**
   ```java
   repository.save(entity); // Spring genera: INSERT INTO productos...
   ```

7. **Base de Datos:**
   - Ejecuta: `INSERT INTO productos (nombre, precio, stock, id_categoria) VALUES (...)`
   - Retorna el producto con su ID generado

8. **Respuesta de vuelta:**
   - Backend → Frontend: JSON con el producto creado
   - Frontend: Muestra mensaje de éxito y navega a la lista

---

## Decisiones Técnicas

### ¿Por qué Spring Boot?
- **Rápido de configurar**: No necesito configurar manualmente Tomcat, JPA, etc.
- **Convenciones**: Menos código boilerplate
- **Comunidad**: Mucha documentación y ejemplos
- **Mercado laboral**: Es el estándar en empresas

### ¿Por qué Angular?
- **TypeScript**: Detecta errores antes de ejecutar
- **Componentes reutilizables**: Código más organizado
- **Herramientas**: CLI poderoso para generar código
- **Arquitectura**: Estructura clara y escalable

### ¿Por qué MySQL?
- **Gratuito y open source**
- **Ampliamente usado**: Hay mucha documentación
- **Relacional**: Perfecto para datos estructurados con relaciones
- **Fácil de instalar**: Compatible con Windows/Mac/Linux

### ¿Por qué DTOs?
Podría enviar las entities directamente, pero:
- **Seguridad**: No expongo campos sensibles
- **Control**: Decido exactamente qué datos enviar
- **Evito loops**: Las relaciones bidireccionales causan problemas en JSON

### ¿Por qué Signals en Angular?
- **Rendimiento**: Más eficiente que Zone.js
- **Código más limpio**: Más fácil de entender
- **Futuro-proof**: Angular está migrando a este modelo

### ¿Por qué Lazy Loading?
- **Carga inicial rápida**: Solo descarga el código necesario
- **Mejor experiencia**: El usuario ve la página más rápido
- **Ahorro de recursos**: No carga componentes que no se usan

---

## Cómo Ejecutar el Proyecto

### Backend
```bash
cd backend
mvn clean package -DskipTests
java -jar target/employees_service-main-1.0-SNAPSHOT.jar
```
Corre en: `http://localhost:8080`

### Frontend (desarrollo)
```bash
cd frontend
npm start
```
Corre en: `http://localhost:4200`

### Frontend (producción con backend)
```bash
cd frontend
ng build
# Copiar dist/frontend/browser/* a backend/src/main/resources/static/
cd backend
mvn clean package -DskipTests
java -jar target/employees_service-main-1.0-SNAPSHOT.jar
```
Todo corre en: `http://localhost:8080`

---

## Conclusiones

Este proyecto demuestra:

1. **Arquitectura cliente-servidor**: Frontend y backend completamente separados
2. **API REST**: Comunicación mediante HTTP y JSON
3. **CRUD completo**: Operaciones básicas en todas las entidades
4. **Relaciones entre entidades**: Productos con categorías, movimientos con productos
5. **Validaciones**: En ambos lados (frontend y backend)
6. **Manejo de errores**: Try-catch y mensajes descriptivos
7. **Código organizado**: Separación de responsabilidades en capas
8. **Tecnologías actuales**: Spring Boot 3, Angular 20, MySQL 8

**Aprendizajes clave:**
- Cómo el frontend y backend se comunican
- Importancia de separar la lógica en capas
- Uso de DTOs para transferir datos
- Signals para detección de cambios reactiva
- Lazy loading para optimizar carga
- CORS para permitir peticiones entre dominios

**Posibles mejoras futuras:**
- Agregar estilos CSS profesionales
- Implementar autenticación de usuarios
- Agregar pruebas unitarias
- Paginación en el frontend
- Filtros y búsquedas
- Reportes en PDF/Excel

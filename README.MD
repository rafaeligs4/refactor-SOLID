# Refactorización SOLID - Proyecto Node.js

Este proyecto es un ejercicio práctico de ingeniería de software enfocado en la refactorización de código legado aplicando los principios **SOLID**. El objetivo principal es transformar un código monolítico y fuertemente acoplado en una arquitectura limpia, mantenible y escalable.

## 🚀 Propósito

El punto de partida es el archivo `src/index.original.ts`, el cual contiene una "God Class" que viola múltiples principios de diseño. A través de este ejercicio, hemos refactorizado esa lógica distribuyendo responsabilidades y desacoplando componentes para lograr un sistema robusto.

## 📦 Instalación y Uso

1. **Clonar el repositorio**
2. **Instalar dependencias**
   ```bash
   npm install
   ```
3. **Ejecutar el proyecto**
   ```bash
   npm run start
   # O en modo desarrollo
   npm run dev
   ```

## 📂 Estructura del Proyecto

El código se ha reorganizado en `src/` separando claramente las capas y responsabilidades:

```text
src/
├── classes/
│   ├── db/                 # Implementaciones de persistencia (Base de Datos)
│   ├── service/            # Servicios externos
│   │   ├── payment/        # Estrategias de pago (Tarjeta, PayPal, etc.)
│   │   ├── emailNotification.service.ts
│   │   └── smtpEmail.service.ts
│   ├── pedido.repository.ts # Repositorio para manejo de datos de pedidos
│   ├── pedido.ts           # Entidad de Dominio (Datos y lógica de negocio pura)
│   └── procesadorPedido.class.ts # Orquestador del flujo (Caso de Uso)
├── interfaces/             # Contratos (Abstracciones)
│   ├── emailProvider.interface.ts
│   ├── items.interface.ts
│   └── pagos.interface.ts
├── index.original.ts       # Código legado de referencia (El "Antes")
└── index.ts                # Punto de entrada de la aplicación refactorizada
```

## 🛠️ Cambios Realizados (Aplicando SOLID)

### 1. Single Responsibility Principle (SRP) - Principio de Responsabilidad Única
**Problema:** La clase original validaba, calculaba totales, procesaba pagos, guardaba en BD y enviaba correos.
**Solución:** Se dividió la lógica en clases especializadas:
- **`Pedido`**: Solo gestiona la información y validación del pedido.
- **`PedidoRepository`**: Solo se encarga de guardar en la base de datos.
- **`EmailNotificationService`**: Solo gestiona la lógica de notificaciones.
- **`ProcesadorPago...`**: Clases dedicadas para cada tipo de pago.

### 2. Open/Closed Principle (OCP) - Principio Abierto/Cerrado
**Problema:** Para agregar un nuevo método de pago, había que modificar la clase principal con más `if/else`.
**Solución:** Se creó la interfaz `Pagos`.
- Ahora, el sistema está **abierto a la extensión** (puedes agregar `PagoBitcoin` creando una nueva clase) pero **cerrado a la modificación** (no necesitas tocar el `ProcesadorPedido` para que funcione).

### 3. Interface Segregation Principle (ISP) - Segregación de Interfaces
**Problema:** Depender de clases grandes o interfaces genéricas.
**Solución:** Se definieron interfaces pequeñas y específicas como `IEmailProvider` y `Pagos`. Las clases clientes solo conocen los métodos que realmente necesitan usar.

### 4. Dependency Inversion Principle (DIP) - Inversión de Dependencias
**Problema:** El procesador creaba instancias directamente (`new SmtpMailer()`), creando un acoplamiento fuerte.
**Solución:**
- Se introdujo la inyección de dependencias en el constructor de `ProcesadorPedido`.
- La clase ahora depende de la abstracción `IEmailProvider`, no de la implementación concreta `SmtpMailer`. Esto facilita el testing y el cambio de proveedores de correo sin romper el código.

// El Código "MALO" - Violación masiva de S.O.L.I.D.

class ProcesadorDePedidos {
    public procesar(pedido: any) {
        // --- Principio S (Responsabilidad Única) ---
        // Razón 1: Validar el pedido
        if (!pedido.id || !pedido.items) {
            console.error("Pedido inválido.");
            return;
        }

        // Razón 2: Calcular el total
        let total = 0;
        for (const item of pedido.items) {
            total += item.precio * item.cantidad;
        }
        console.log(`Calculando total: $${total}`);

        // --- Principio O (Abierto/Cerrado) ---
        // ¿Qué pasa si añadimos un nuevo tipo de pago?
        if (pedido.tipoDePago === 'TARJETA') {
            // Lógica para procesar tarjeta de crédito
            this.procesarPagoConTarjeta(total);
        } else if (pedido.tipoDePago === 'PAYPAL') {
            // Lógica para procesar PayPal
            this.procesarPagoConPaypal(total);
        }

        // --- Principio I (Segregación de Interfaces) ---
        // Esta clase también guarda en la base de datos...
        this.guardarEnDB(pedido);
        
        // ...y también envía emails.
        this.enviarEmailConfirmacion(pedido);
    }

    // Método acoplado a la implementación
    private procesarPagoConTarjeta(monto: number) {
        console.log(`Procesando pago de $${monto} con Tarjeta de Crédito...`);
    }

    // Otro método acoplado
    private procesarPagoConPaypal(monto: number) {
        console.log(`Procesando pago de $${monto} con PayPal...`);
    }

    // --- Principio D (Inversión de Dependencias) ---
    // Esta clase depende directamente de una implementación concreta
    private guardarEnDB(pedido: any) {
        const db = new MySqlDatabase(); // ¡Dependencia directa!
        db.conectarYGuardar(pedido);
    }

    private enviarEmailConfirmacion(pedido: any) {
        // ¡Otra dependencia directa!
        const mailer = new SmtpMailer(); 
        mailer.enviar(pedido.email, "Confirmación de pedido");
    }
}

// --- Módulos de bajo nivel (Implementaciones concretas) ---
class MySqlDatabase {
    public conectarYGuardar(datos: any) {
        console.log("Guardando datos en MySQL...");
    }
}

class SmtpMailer {
    public enviar(destinatario: string, asunto: string) {
        console.log(`Enviando email a ${destinatario} por SMTP.`);
    }
}

// --- Uso ---
const pedido = {
    id: 123,
    items: [{ precio: 100, cantidad: 2 }],
    tipoDePago: 'TARJETA',
    email: 'cliente@email.com'
};

const procesador = new ProcesadorDePedidos();
procesador.procesar(pedido);
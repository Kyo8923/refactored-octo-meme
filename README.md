🔧 Cortadora de Vinil Casera - Modelo 3D + Planos

Aplicación web interactiva para visualizar y construir una cortadora de vinil tipo guillotina/papelería.

📁 Archivos

- `index.html` - Página principal
- `css/style.css` - Estilos
- `js/main.js` - Lógica Three.js y planos SVG

🚀 Cómo usar

Opción 1: Servidor local (recomendado)

```bash
# Python 3
cd cortadora_vinil_3d
python -m http.server 8000

# O con Node.js
npx serve .
```

Luego abre: `http://localhost:8000`

Opción 2: Directo
Abre `index.html` en un navegador moderno (Chrome, Firefox, Edge)

🎮 Funcionalidades

Modelo 3D
- Rotación automática - Vista orbital continua
- Desarme animado - Botón "Vista desarmada" separa todas las piezas
- Desarme manual - Slider para controlar el nivel de despiece
- Selección de piezas - Click en pieza o en la lista lateral
- Cotas de medidas - Líneas verdes con dimensiones
- Modo alambre - Ver estructura interna

Planos 2D
- Vista Superior - Plano de corte con posición de tornillos
- Vista Frontal - Corte transversal con alturas
- Vista Lateral - Perfil con sistema de corte
- Vista Explosionada - Despiece completo con códigos
- Descargar SVG - Exportar planos para imprimir

Materiales
- Lista completa con precios estimados
- Especificaciones técnicas
- Alternativas de materiales

Ensamblaje
- 6 pasos detallados
- Posición exacta de cada tornillo
- Tips de ajuste y calibración

📐 Especificaciones Técnicas

Parámetro	Valor	
Ancho total	600mm	
Profundidad	400mm	
Altura total	128mm	
Material base	MDF 18mm	
Sistema corte	Cúter 18mm retráctil	
Guía	Varilla Ø8mm + rodamientos 608ZZ	
Capacidad corte	Hasta 500mm de ancho	

🔩 Lista de Tornillos

Tipo	Cantidad	Ubicación	
M5×30	8	Base estructura	
M5×30	4	Base de corte	
M4×20	4	Guías laterales	
M4×12	2	Soporte cúter	
M6×40	2	Regla tope	
Tuerca M5	4	Regla tope	
Arandela M5	8	Todas las fijaciones	

🛠️ Construcción

Herramientas necesarias
- Sierra caladora o circular
- Taladro con brocas de 4mm y 5mm
- Destornillador Phillips
- Lijas 120 y 220
- Escuadra
- Cinta métrica
- Lápiz y papel para plantillas

Pasos resumidos
1. Cortar todas las piezas de MDF según planos
2. Lijar y preparar superficies
3. Ensamblar base principal con cola y tornillos
4. Instalar guías laterales paralelas
5. Montar sistema de corte (varilla + rodamientos)
6. Ajustar profundidad de cúter y calibrar

💰 Costo Estimado

Concepto	Rango	
Materiales	25-40	
Herrajes	8-12	
Acabados	5-8	
TOTAL	38-60	

vs. Cortadora comercial: 200-500

📱 Compatibilidad

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Requiere WebGL

📄 Licencia

Proyecto educativo de dominio público con licencia GNU-GPL3.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ============================================
// CONFIGURACIÓN GLOBAL
// ============================================
const CONFIG = {
    width: 600,      // mm - ancho total
    depth: 400,      // mm - profundidad
    baseHeight: 18,  // mm - grosor base MDF 18mm
    cutBaseHeight: 12, // mm - grosor base de corte
    guideHeight: 80, // mm - alto guías laterales
    guideWidth: 18,  // mm - grosor guías
    colors: {
        base: 0x8B7355,        // MDF color madera
        cutBase: 0xA0A0A0,     // Base de corte gris
        guide: 0x2196F3,       // Guías azul
        ruler: 0x9C27B0,       // Regla púrpura
        cutter: 0xFF5722,      // Cúter naranja
        screw: 0xFFC107,       // Tornillos amarillo
        metal: 0xC0C0C0,       // Metal varilla
        bearing: 0x606060,     // Rodamientos
        dimension: 0x00FF00,   // Cotas verde
        rubber: 0x333333       // Goma
    }
};

// Datos de piezas para info y desarme
const PARTS_DATA = [
    {
        code: 'B1',
        name: 'Base Principal',
        description: 'Estructura principal de MDF 18mm. Soporta todo el peso y proporciona estabilidad.',
        material: 'MDF 18mm - 600×400mm',
        screws: '8× M5×30 (esquinas y centro)',
        position: [0, CONFIG.baseHeight/2, 0],
        explodeOffset: [0, -80, 0]
    },
    {
        code: 'B2',
        name: 'Base de Corte',
        description: 'Superficie donde se apoya el vinil para cortar. Debe ser lisa y plana.',
        material: 'MDF 12mm - 580×380mm',
        screws: '4× M5×30 (esquinas internas)',
        position: [0, CONFIG.baseHeight + CONFIG.cutBaseHeight/2, 0],
        explodeOffset: [0, -30, 0]
    },
    {
        code: 'G1',
        name: 'Guía Lateral Izquierda',
        description: 'Guía que mantiene el vinil alineado durante el corte. Debe ser perpendicular a la base.',
        material: 'MDF 18mm - 400×80mm',
        screws: '2× M4×20 (avellanados)',
        position: [-CONFIG.width/2 + CONFIG.guideWidth/2, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight/2, 0],
        explodeOffset: [-120, 0, 0]
    },
    {
        code: 'G2',
        name: 'Guía Lateral Derecha',
        description: 'Segunda guía lateral. Ambas guías deben estar perfectamente paralelas.',
        material: 'MDF 18mm - 400×80mm',
        screws: '2× M4×20 (avellanados)',
        position: [CONFIG.width/2 - CONFIG.guideWidth/2, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight/2, 0],
        explodeOffset: [120, 0, 0]
    },
    {
        code: 'R1',
        name: 'Regla Tope Móvil',
        description: 'Regla ajustable para medir y cortar diferentes tamaños. Se desliza sobre la base.',
        material: 'Aluminio 500×40×5mm',
        screws: '2× perno M6×40, 4× tuerca M5',
        position: [0, CONFIG.baseHeight + CONFIG.cutBaseHeight + 5, -CONFIG.depth/4],
        explodeOffset: [0, 0, -100]
    },
    {
        code: 'C1',
        name: 'Soporte Cúter',
        description: 'Soporte que sostiene el cúter y permite ajustar la profundidad de corte.',
        material: 'Impresión 3D o aluminio',
        screws: '2× M4×12',
        position: [0, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 20, 0],
        explodeOffset: [0, 80, 0]
    },
    {
        code: 'C2',
        name: 'Cúter Industrial',
        description: 'Cuchilla retráctil de 18mm. Profundidad ajustable para cortar solo el vinil.',
        material: 'Cúter 18mm estándar',
        screws: 'Incluido en soporte',
        position: [0, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 35, 0],
        explodeOffset: [0, 120, 0]
    },
    {
        code: 'V1',
        name: 'Varilla Guía',
        description: 'Eje de acero pulido sobre el que se desliza el soporte del cúter.',
        material: 'Acero Ø8mm - 400mm',
        screws: 'Fijación con tornillos M4',
        position: [0, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 10, 0],
        explodeOffset: [0, 50, 50]
    },
    {
        code: 'B3',
        name: 'Rodamiento 608ZZ Izq.',
        description: 'Rodamiento de bolas que permite el deslizamiento suave del sistema de corte.',
        material: 'Acero 8×22×7mm',
        screws: 'Presión ajuste',
        position: [-CONFIG.width/2 + CONFIG.guideWidth + 15, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 10, 0],
        explodeOffset: [-80, 50, 50]
    },
    {
        code: 'B4',
        name: 'Rodamiento 608ZZ Der.',
        description: 'Segundo rodamiento para balancear el sistema de corte.',
        material: 'Acero 8×22×7mm',
        screws: 'Presión ajuste',
        position: [CONFIG.width/2 - CONFIG.guideWidth - 15, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 10, 0],
        explodeOffset: [80, 50, 50]
    },
    {
        code: 'P1',
        name: 'Pata Goma 1',
        description: 'Tope de goma antideslizante para estabilidad.',
        material: 'Goma Ø20mm',
        screws: 'Adhesivo',
        position: [-CONFIG.width/2 + 30, 5, -CONFIG.depth/2 + 30],
        explodeOffset: [-40, -40, -40]
    },
    {
        code: 'P2',
        name: 'Pata Goma 2',
        description: 'Tope de goma antideslizante.',
        material: 'Goma Ø20mm',
        screws: 'Adhesivo',
        position: [CONFIG.width/2 - 30, 5, -CONFIG.depth/2 + 30],
        explodeOffset: [40, -40, -40]
    },
    {
        code: 'P3',
        name: 'Pata Goma 3',
        description: 'Tope de goma antideslizante.',
        material: 'Goma Ø20mm',
        screws: 'Adhesivo',
        position: [-CONFIG.width/2 + 30, 5, CONFIG.depth/2 - 30],
        explodeOffset: [-40, -40, 40]
    },
    {
        code: 'P4',
        name: 'Pata Goma 4',
        description: 'Tope de goma antideslizante.',
        material: 'Goma Ø20mm',
        screws: 'Adhesivo',
        position: [CONFIG.width/2 - 30, 5, CONFIG.depth/2 - 30],
        explodeOffset: [40, -40, 40]
    }
];

// Tornillos y sus posiciones
const SCREWS_DATA = [
    // Base principal - esquinas
    { pos: [-CONFIG.width/2 + 25, CONFIG.baseHeight + 5, -CONFIG.depth/2 + 25], type: 'M5x30', part: 'B1' },
    { pos: [CONFIG.width/2 - 25, CONFIG.baseHeight + 5, -CONFIG.depth/2 + 25], type: 'M5x30', part: 'B1' },
    { pos: [-CONFIG.width/2 + 25, CONFIG.baseHeight + 5, CONFIG.depth/2 - 25], type: 'M5x30', part: 'B1' },
    { pos: [CONFIG.width/2 - 25, CONFIG.baseHeight + 5, CONFIG.depth/2 - 25], type: 'M5x30', part: 'B1' },
    // Base de corte
    { pos: [-200, CONFIG.baseHeight + CONFIG.cutBaseHeight + 5, -150], type: 'M5x30', part: 'B2' },
    { pos: [200, CONFIG.baseHeight + CONFIG.cutBaseHeight + 5, -150], type: 'M5x30', part: 'B2' },
    { pos: [-200, CONFIG.baseHeight + CONFIG.cutBaseHeight + 5, 150], type: 'M5x30', part: 'B2' },
    { pos: [200, CONFIG.baseHeight + CONFIG.cutBaseHeight + 5, 150], type: 'M5x30', part: 'B2' },
    // Guías laterales
    { pos: [-CONFIG.width/2 + CONFIG.guideWidth/2, CONFIG.baseHeight + CONFIG.cutBaseHeight + 40, -150], type: 'M4x20', part: 'G1' },
    { pos: [-CONFIG.width/2 + CONFIG.guideWidth/2, CONFIG.baseHeight + CONFIG.cutBaseHeight + 40, 150], type: 'M4x20', part: 'G1' },
    { pos: [CONFIG.width/2 - CONFIG.guideWidth/2, CONFIG.baseHeight + CONFIG.cutBaseHeight + 40, -150], type: 'M4x20', part: 'G2' },
    { pos: [CONFIG.width/2 - CONFIG.guideWidth/2, CONFIG.baseHeight + CONFIG.cutBaseHeight + 40, 150], type: 'M4x20', part: 'G2' },
    // Soporte cúter
    { pos: [-15, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 20, 0], type: 'M4x12', part: 'C1' },
    { pos: [15, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight - 20, 0], type: 'M4x12', part: 'C1' },
    // Regla tope
    { pos: [-200, CONFIG.baseHeight + CONFIG.cutBaseHeight + 10, -CONFIG.depth/4], type: 'M6x40', part: 'R1' },
    { pos: [200, CONFIG.baseHeight + CONFIG.cutBaseHeight + 10, -CONFIG.depth/4], type: 'M6x40', part: 'R1' },
];

// ============================================
// VARIABLES GLOBALES
// ============================================
let scene, camera, renderer, controls;
let parts = [];
let screws = [];
let dimensionLines = [];
let selectedPart = null;
let explodeFactor = 0;
let autoRotate = true;
let raycaster, mouse;

// ============================================
// INICIALIZACIÓN
// ============================================
function init() {
    // Escena
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0f);
    scene.fog = new THREE.Fog(0x0a0a0f, 1000, 3000);

    // Cámara
    camera = new THREE.PerspectiveCamera(45, 1, 1, 5000);
    camera.position.set(500, 400, 600);

    // Renderer
    const container = document.getElementById('canvas-container');
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Controles
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.target.set(0, 50, 0);
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.5;

    // Raycaster para selección
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // Luces
    setupLights();

    // Crear modelo
    buildModel();

    // Crear lista de piezas
    buildPartsList();

    // Event listeners
    setupEventListeners();

    // Animación
    animate();
}

// ============================================
// LUCES
// ============================================
function setupLights() {
    // Luz ambiental
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    // Luz principal
    const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
    mainLight.position.set(300, 500, 300);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 1500;
    const d = 500;
    mainLight.shadow.camera.left = -d;
    mainLight.shadow.camera.right = d;
    mainLight.shadow.camera.top = d;
    mainLight.shadow.camera.bottom = -d;
    scene.add(mainLight);

    // Luz de relleno
    const fillLight = new THREE.DirectionalLight(0x4488ff, 0.3);
    fillLight.position.set(-300, 200, -300);
    scene.add(fillLight);

    // Luz de rim
    const rimLight = new THREE.DirectionalLight(0xff8844, 0.2);
    rimLight.position.set(0, 100, -400);
    scene.add(rimLight);

    // Point light extra
    const pointLight = new THREE.PointLight(0xffffff, 0.5, 1000);
    pointLight.position.set(0, 300, 0);
    scene.add(pointLight);
}

// ============================================
// CONSTRUCCIÓN DEL MODELO
// ============================================
function buildModel() {
    // Limpiar grupo anterior
    const oldGroup = scene.getObjectByName('modelGroup');
    if (oldGroup) scene.remove(oldGroup);

    const modelGroup = new THREE.Group();
    modelGroup.name = 'modelGroup';

    parts = [];
    screws = [];

    // Crear cada pieza
    PARTS_DATA.forEach((partData, index) => {
        const part = createPart(partData, index);
        modelGroup.add(part.mesh);
        parts.push(part);
    });

    // Crear tornillos
    SCREWS_DATA.forEach((screwData, index) => {
        const screw = createScrew(screwData, index);
        modelGroup.add(screw.mesh);
        screws.push(screw);
    });

    // Crear líneas de cota
    createDimensions(modelGroup);

    // Suelo
    const floorGeometry = new THREE.PlaneGeometry(2000, 2000);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.8,
        metalness: 0.2
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1;
    floor.receiveShadow = true;
    modelGroup.add(floor);

    // Grid
    const gridHelper = new THREE.GridHelper(1000, 20, 0x444444, 0x222222);
    gridHelper.position.y = 0;
    modelGroup.add(gridHelper);

    scene.add(modelGroup);
}

// ============================================
// CREAR PIEZA
// ============================================
function createPart(data, index) {
    let geometry, material, mesh;

    const defaultMaterial = new THREE.MeshStandardMaterial({
        color: CONFIG.colors.base,
        roughness: 0.7,
        metalness: 0.1
    });

    switch(data.code) {
        case 'B1': // Base principal
            geometry = new THREE.BoxGeometry(CONFIG.width, CONFIG.baseHeight, CONFIG.depth);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.base,
                roughness: 0.8,
                metalness: 0.05
            });
            break;

        case 'B2': // Base de corte
            geometry = new THREE.BoxGeometry(CONFIG.width - 20, CONFIG.cutBaseHeight, CONFIG.depth - 20);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.cutBase,
                roughness: 0.5,
                metalness: 0.3
            });
            break;

        case 'G1':
        case 'G2': // Guías laterales
            geometry = new THREE.BoxGeometry(CONFIG.guideWidth, CONFIG.guideHeight, CONFIG.depth - 40);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.guide,
                roughness: 0.6,
                metalness: 0.2
            });
            break;

        case 'R1': // Regla tope
            geometry = new THREE.BoxGeometry(500, 5, 40);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.ruler,
                roughness: 0.4,
                metalness: 0.6
            });
            break;

        case 'C1': // Soporte cúter
            geometry = new THREE.BoxGeometry(60, 40, 30);
            material = new THREE.MeshStandardMaterial({
                color: 0x555555,
                roughness: 0.5,
                metalness: 0.5
            });
            break;

        case 'C2': // Cúter
            geometry = new THREE.BoxGeometry(25, 80, 15);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.cutter,
                roughness: 0.4,
                metalness: 0.3
            });
            break;

        case 'V1': // Varilla
            geometry = new THREE.CylinderGeometry(4, 4, CONFIG.width - 60, 16);
            geometry.rotateZ(Math.PI / 2);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.metal,
                roughness: 0.2,
                metalness: 0.9
            });
            break;

        case 'B3':
        case 'B4': // Rodamientos
            geometry = new THREE.TorusGeometry(11, 3.5, 8, 16);
            geometry.rotateY(Math.PI / 2);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.bearing,
                roughness: 0.3,
                metalness: 0.8
            });
            break;

        case 'P1':
        case 'P2':
        case 'P3':
        case 'P4': // Patas de goma
            geometry = new THREE.CylinderGeometry(10, 10, 8, 16);
            material = new THREE.MeshStandardMaterial({
                color: CONFIG.colors.rubber,
                roughness: 0.9,
                metalness: 0
            });
            break;

        default:
            geometry = new THREE.BoxGeometry(50, 50, 50);
            material = defaultMaterial;
    }

    mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...data.position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
        code: data.code,
        name: data.name,
        description: data.description,
        material: data.material,
        screws: data.screws,
        index: index,
        originalPos: [...data.position],
        explodeOffset: [...data.explodeOffset]
    };

    // Añadir borde para mejor visualización
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 });
    const edgesLines = new THREE.LineSegments(edges, lineMaterial);
    mesh.add(edgesLines);

    return { mesh, data };
}

// ============================================
// CREAR TORNILLO
// ============================================
function createScrew(data, index) {
    // Cabeza del tornillo
    const headGeometry = new THREE.CylinderGeometry(5, 5, 3, 6);
    const headMaterial = new THREE.MeshStandardMaterial({
        color: CONFIG.colors.screw,
        roughness: 0.3,
        metalness: 0.8
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);

    // Cuerpo del tornillo
    const bodyGeometry = new THREE.CylinderGeometry(2.5, 2.5, 20, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x888888,
        roughness: 0.4,
        metalness: 0.7
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = -10;

    const group = new THREE.Group();
    group.add(head);
    group.add(body);
    group.position.set(...data.pos);
    group.castShadow = true;

    group.userData = {
        type: 'screw',
        screwType: data.type,
        part: data.part,
        index: index,
        originalPos: [...data.pos]
    };

    return { mesh: group, data };
}

// ============================================
// LÍNEAS DE COTA
// ============================================
function createDimensions(parent) {
    dimensionLines = [];
    const dimMaterial = new THREE.LineBasicMaterial({ color: CONFIG.colors.dimension });

    // Cota ancho
    const widthDim = createDimensionLine(
        new THREE.Vector3(-CONFIG.width/2, 0, CONFIG.depth/2 + 30),
        new THREE.Vector3(CONFIG.width/2, 0, CONFIG.depth/2 + 30),
        `${CONFIG.width}mm`
    );
    parent.add(widthDim);
    dimensionLines.push(widthDim);

    // Cota profundidad
    const depthDim = createDimensionLine(
        new THREE.Vector3(CONFIG.width/2 + 30, 0, -CONFIG.depth/2),
        new THREE.Vector3(CONFIG.width/2 + 30, 0, CONFIG.depth/2),
        `${CONFIG.depth}mm`
    );
    parent.add(depthDim);
    dimensionLines.push(depthDim);

    // Cota altura guías
    const heightDim = createDimensionLine(
        new THREE.Vector3(CONFIG.width/2 + 50, CONFIG.baseHeight + CONFIG.cutBaseHeight, CONFIG.depth/2),
        new THREE.Vector3(CONFIG.width/2 + 50, CONFIG.baseHeight + CONFIG.cutBaseHeight + CONFIG.guideHeight, CONFIG.depth/2),
        `${CONFIG.guideHeight}mm`
    );
    parent.add(heightDim);
    dimensionLines.push(heightDim);
}

function createDimensionLine(start, end, label) {
    const group = new THREE.Group();

    // Línea principal
    const points = [start, end];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: CONFIG.colors.dimension }));
    group.add(line);

    // Líneas de extensión
    const ext1 = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
            start.clone().add(new THREE.Vector3(0, -10, 0)),
            start.clone().add(new THREE.Vector3(0, 10, 0))
        ]),
        new THREE.LineBasicMaterial({ color: CONFIG.colors.dimension })
    );
    group.add(ext1);

    const ext2 = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
            end.clone().add(new THREE.Vector3(0, -10, 0)),
            end.clone().add(new THREE.Vector3(0, 10, 0))
        ]),
        new THREE.LineBasicMaterial({ color: CONFIG.colors.dimension })
    );
    group.add(ext2);

    // Texto
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 64;
    context.fillStyle = '#00FF00';
    context.font = 'Bold 32px Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(label, 128, 32);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(80, 20, 1);
    sprite.position.copy(start.clone().add(end).multiplyScalar(0.5));
    sprite.position.y += 25;
    group.add(sprite);

    return group;
}

// ============================================
// LISTA DE PIEZAS
// ============================================
function buildPartsList() {
    const container = document.getElementById('parts-list');
    container.innerHTML = '';

    PARTS_DATA.forEach((part, index) => {
        const div = document.createElement('div');
        div.className = 'part-item';
        div.innerHTML = `
            <div class="part-code">${part.code}</div>
            <div class="part-name">${part.name}</div>
        `;
        div.addEventListener('click', () => selectPart(index));
        container.appendChild(div);
    });
}

function selectPart(index) {
    // Deseleccionar anterior
    if (selectedPart !== null) {
        const prevItem = document.querySelectorAll('.part-item')[selectedPart];
        if (prevItem) prevItem.classList.remove('selected');
        if (parts[selectedPart]) {
            parts[selectedPart].mesh.material.emissive.setHex(0x000000);
        }
    }

    selectedPart = index;

    // Seleccionar nueva
    const item = document.querySelectorAll('.part-item')[index];
    if (item) item.classList.add('selected');

    const part = parts[index];
    if (part) {
        part.mesh.material.emissive.setHex(0x2196F3);
        part.mesh.material.emissiveIntensity = 0.3;

        // Mostrar info
        const infoPanel = document.getElementById('part-info');
        infoPanel.classList.remove('hidden');
        document.getElementById('part-name').textContent = `${part.data.code} - ${part.data.name}`;
        document.getElementById('part-description').textContent = part.data.description;
        document.getElementById('part-material').textContent = `📦 Material: ${part.data.material}`;
        document.getElementById('part-screws').textContent = `🔩 Fijación: ${part.data.screws}`;

        // Scroll a la pieza en la lista
        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Botones de cámara
    document.getElementById('btn-rotate').addEventListener('click', function() {
        autoRotate = !autoRotate;
        controls.autoRotate = autoRotate;
        this.classList.toggle('active', autoRotate);
    });

    document.getElementById('btn-reset-cam').addEventListener('click', () => {
        camera.position.set(500, 400, 600);
        controls.target.set(0, 50, 0);
    });

    // Botones de desarme
    document.getElementById('btn-explode').addEventListener('click', () => {
        animateExplode(1);
    });

    document.getElementById('btn-assemble').addEventListener('click', () => {
        animateExplode(0);
    });

    // Slider de desarme
    const slider = document.getElementById('explode-slider');
    slider.addEventListener('input', (e) => {
        explodeFactor = e.target.value / 100;
        document.getElementById('explode-value').textContent = `${e.target.value}%`;
        applyExplode();
    });

    // Checkboxes
    document.getElementById('show-dimensions').addEventListener('change', (e) => {
        dimensionLines.forEach(dim => dim.visible = e.target.checked);
    });

    document.getElementById('show-screws').addEventListener('change', (e) => {
        screws.forEach(screw => screw.mesh.visible = e.target.checked);
    });

    document.getElementById('wireframe').addEventListener('change', (e) => {
        parts.forEach(part => {
            part.mesh.material.wireframe = e.target.checked;
        });
    });

    // Click en canvas para seleccionar pieza
    const canvas = renderer.domElement;
    canvas.addEventListener('click', onCanvasClick);

    // Resize
    window.addEventListener('resize', onWindowResize);

    // Botones de plano
    document.querySelectorAll('.plano-view-btn').forEach(btn => {
        btn.addEventListener('click', () => switchPlanoView(btn.dataset.view));
    });

    document.getElementById('btn-download-svg').addEventListener('click', downloadSVG);
}

// ============================================
// CAMBIO DE TAB
// ============================================
function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');

    if (tabName === '3d') {
        onWindowResize();
    } else if (tabName === 'plano') {
        initPlano();
    }
}

// ============================================
// CLICK EN CANVAS
// ============================================
function onCanvasClick(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const meshes = parts.map(p => p.mesh);
    const intersects = raycaster.intersectObjects(meshes, true);

    if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && obj.userData.code === undefined) {
            obj = obj.parent;
        }
        if (obj && obj.userData.index !== undefined) {
            selectPart(obj.userData.index);
        }
    }
}

// ============================================
// DESARME
// ============================================
function applyExplode() {
    parts.forEach(part => {
        const orig = part.mesh.userData.originalPos;
        const offset = part.mesh.userData.explodeOffset;
        part.mesh.position.set(
            orig[0] + offset[0] * explodeFactor,
            orig[1] + offset[1] * explodeFactor,
            orig[2] + offset[2] * explodeFactor
        );
    });

    screws.forEach(screw => {
        const orig = screw.mesh.userData.originalPos;
        // Los tornillos se mueven con su pieza asociada
        const partIndex = PARTS_DATA.findIndex(p => p.code === screw.mesh.userData.part);
        if (partIndex >= 0) {
            const partOffset = PARTS_DATA[partIndex].explodeOffset;
            screw.mesh.position.set(
                orig[0] + partOffset[0] * explodeFactor,
                orig[1] + partOffset[1] * explodeFactor,
                orig[2] + partOffset[2] * explodeFactor
            );
        }
    });
}

function animateExplode(target) {
    const start = explodeFactor;
    const duration = 1000;
    const startTime = Date.now();

    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        explodeFactor = start + (target - start) * eased;
        document.getElementById('explode-slider').value = explodeFactor * 100;
        document.getElementById('explode-value').textContent = `${Math.round(explodeFactor * 100)}%`;
        applyExplode();

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// ============================================
// RESIZE
// ============================================
function onWindowResize() {
    const container = document.getElementById('canvas-container');
    if (container.clientWidth === 0) return;

    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

// ============================================
// ANIMACIÓN
// ============================================
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

// ============================================
// PLANO 2D
// ============================================
let currentPlanoView = 'vista-superior';

function initPlano() {
    switchPlanoView(currentPlanoView);
}

function switchPlanoView(view) {
    currentPlanoView = view;
    document.querySelectorAll('.plano-view-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    renderPlano(view);
}

function renderPlano(view) {
    const container = document.getElementById('plano-canvas');
    container.innerHTML = '';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 800 600');
    svg.style.maxWidth = '100%';
    svg.style.height = 'auto';

    // Fondo
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('width', '800');
    bg.setAttribute('height', '600');
    bg.setAttribute('fill', '#0a0a0f');
    svg.appendChild(bg);

    // Grid
    const gridPattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
    gridPattern.setAttribute('id', 'grid');
    gridPattern.setAttribute('width', '20');
    gridPattern.setAttribute('height', '20');
    gridPattern.setAttribute('patternUnits', 'userSpaceOnUse');
    const gridPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    gridPath.setAttribute('d', 'M 20 0 L 0 0 0 20');
    gridPath.setAttribute('fill', 'none');
    gridPath.setAttribute('stroke', '#1a1a2e');
    gridPath.setAttribute('stroke-width', '0.5');
    gridPattern.appendChild(gridPath);
    svg.appendChild(gridPattern);

    const gridRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    gridRect.setAttribute('width', '800');
    gridRect.setAttribute('height', '600');
    gridRect.setAttribute('fill', 'url(#grid)');
    svg.appendChild(gridRect);

    switch(view) {
        case 'vista-superior':
            renderVistaSuperior(svg);
            break;
        case 'vista-frontal':
            renderVistaFrontal(svg);
            break;
        case 'vista-lateral':
            renderVistaLateral(svg);
            break;
        case 'vista-explosionada':
            renderVistaExplosionada(svg);
            break;
    }

    container.appendChild(svg);
}

function renderVistaSuperior(svg) {
    const scale = 0.8;
    const offsetX = 400;
    const offsetY = 300;

    // Título
    addText(svg, 400, 40, 'VISTA SUPERIOR - PLANO DE CORTE', '#2196F3', 20, 'middle', 'bold');
    addText(svg, 400, 65, 'Escala 1:1.25 (1mm = 0.8px)', '#888', 12, 'middle');

    // Base principal
    const baseW = CONFIG.width * scale;
    const baseD = CONFIG.depth * scale;
    addRect(svg, offsetX - baseW/2, offsetY - baseD/2, baseW, baseD, '#8B7355', '#5D4E37', 2);
    addText(svg, offsetX, offsetY, 'B1 - Base Principal', '#fff', 14, 'middle');

    // Base de corte
    const cutW = (CONFIG.width - 20) * scale;
    const cutD = (CONFIG.depth - 20) * scale;
    addRect(svg, offsetX - cutW/2, offsetY - cutD/2, cutW, cutD, '#A0A0A0', '#707070', 1.5);
    addText(svg, offsetX, offsetY - 50, 'B2 - Base de Corte', '#333', 11, 'middle');

    // Guías laterales
    const guideW = CONFIG.guideWidth * scale;
    const guideD = (CONFIG.depth - 40) * scale;
    addRect(svg, offsetX - baseW/2, offsetY - guideD/2, guideW, guideD, '#2196F3', '#1565C0', 1.5);
    addRect(svg, offsetX + baseW/2 - guideW, offsetY - guideD/2, guideW, guideD, '#2196F3', '#1565C0', 1.5);
    addText(svg, offsetX - baseW/2 + guideW/2, offsetY, 'G1', '#fff', 10, 'middle');
    addText(svg, offsetX + baseW/2 - guideW/2, offsetY, 'G2', '#fff', 10, 'middle');

    // Regla tope
    const rulerW = 500 * scale;
    const rulerD = 40 * scale;
    addRect(svg, offsetX - rulerW/2, offsetY - 80, rulerW, rulerD, '#9C27B0', '#6A1B9A', 1.5);
    addText(svg, offsetX, offsetY - 80 + rulerD/2 + 4, 'R1 - Regla Tope', '#fff', 10, 'middle');

    // Varilla
    const rodW = (CONFIG.width - 60) * scale;
    addLine(svg, offsetX - rodW/2, offsetY + 100, offsetX + rodW/2, offsetY + 100, '#C0C0C0', 4);
    addText(svg, offsetX, offsetY + 120, 'V1 - Varilla Guía Ø8mm', '#C0C0C0', 10, 'middle');

    // Tornillos
    const screwPositions = [
        [-CONFIG.width/2 + 25, -CONFIG.depth/2 + 25],
        [CONFIG.width/2 - 25, -CONFIG.depth/2 + 25],
        [-CONFIG.width/2 + 25, CONFIG.depth/2 - 25],
        [CONFIG.width/2 - 25, CONFIG.depth/2 - 25],
        [-200, -150], [200, -150], [-200, 150], [200, 150]
    ];
    screwPositions.forEach(pos => {
        addCircle(svg, offsetX + pos[0] * scale, offsetY + pos[1] * scale, 4, '#FFC107', '#FF8F00', 1);
    });

    // Cotas
    addDimension(svg, offsetX - baseW/2, offsetY + baseD/2 + 30, offsetX + baseW/2, offsetY + baseD/2 + 30, '600mm');
    addDimension(svg, offsetX + baseW/2 + 30, offsetY - baseD/2, offsetX + baseW/2 + 30, offsetY + baseD/2, '400mm');

    // Cotas guías
    addDimension(svg, offsetX - baseW/2 - 20, offsetY - guideD/2, offsetX - baseW/2 - 20, offsetY + guideD/2, '360mm');
}

function renderVistaFrontal(svg) {
    const scale = 0.8;
    const offsetX = 400;
    const offsetY = 350;

    addText(svg, 400, 40, 'VISTA FRONTAL - CORTE TRANSVERSAL', '#2196F3', 20, 'middle', 'bold');
    addText(svg, 400, 65, 'Escala 1:1.25', '#888', 12, 'middle');

    const baseW = CONFIG.width * scale;
    const baseH = CONFIG.baseHeight * scale;
    const cutH = CONFIG.cutBaseHeight * scale;
    const guideH = CONFIG.guideHeight * scale;
    const guideW = CONFIG.guideWidth * scale;

    // Base principal
    addRect(svg, offsetX - baseW/2, offsetY - baseH, baseW, baseH, '#8B7355', '#5D4E37', 2);
    addText(svg, offsetX, offsetY - baseH/2 + 4, 'B1 (18mm)', '#fff', 10, 'middle');

    // Base de corte
    const cutW = (CONFIG.width - 20) * scale;
    addRect(svg, offsetX - cutW/2, offsetY - baseH - cutH, cutW, cutH, '#A0A0A0', '#707070', 1.5);
    addText(svg, offsetX, offsetY - baseH - cutH/2 + 4, 'B2 (12mm)', '#333', 9, 'middle');

    // Guías laterales
    addRect(svg, offsetX - baseW/2, offsetY - baseH - cutH - guideH, guideW, guideH, '#2196F3', '#1565C0', 1.5);
    addRect(svg, offsetX + baseW/2 - guideW, offsetY - baseH - cutH - guideH, guideW, guideH, '#2196F3', '#1565C0', 1.5);
    addText(svg, offsetX - baseW/2 + guideW/2, offsetY - baseH - cutH - guideH/2, 'G1', '#fff', 10, 'middle');
    addText(svg, offsetX + baseW/2 - guideW/2, offsetY - baseH - cutH - guideH/2, 'G2', '#fff', 10, 'middle');

    // Varilla
    const rodY = offsetY - baseH - cutH - guideH + 10 * scale;
    const rodW = (CONFIG.width - 60) * scale;
    addLine(svg, offsetX - rodW/2, rodY, offsetX + rodW/2, rodY, '#C0C0C0', 6);
    addCircle(svg, offsetX - rodW/2, rodY, 5, '#606060', '#404040', 1);
    addCircle(svg, offsetX + rodW/2, rodY, 5, '#606060', '#404040', 1);
    addText(svg, offsetX, rodY - 15, 'V1 + Rodamientos', '#C0C0C0', 9, 'middle');

    // Soporte cúter
    const supY = rodY - 20;
    addRect(svg, offsetX - 24, supY - 32, 48, 32, '#555555', '#333333', 1.5);
    addText(svg, offsetX, supY - 16, 'C1', '#fff', 9, 'middle');

    // Cúter
    addRect(svg, offsetX - 10, supY - 64, 20, 32, '#FF5722', '#E64A19', 1.5);
    addText(svg, offsetX, supY - 48, 'C2', '#fff', 8, 'middle');

    // Tornillos en guías
    addCircle(svg, offsetX - baseW/2 + guideW/2, offsetY - baseH - cutH - guideH/2, 4, '#FFC107', '#FF8F00', 1);
    addCircle(svg, offsetX + baseW/2 - guideW/2, offsetY - baseH - cutH - guideH/2, 4, '#FFC107', '#FF8F00', 1);

    // Cotas
    addDimension(svg, offsetX - baseW/2, offsetY + 20, offsetX + baseW/2, offsetY + 20, '600mm');
    addDimension(svg, offsetX + baseW/2 + 30, offsetY - baseH - cutH - guideH, offsetX + baseW/2 + 30, offsetY, '110mm total');

    // Cota altura guía
    addDimension(svg, offsetX - baseW/2 - 20, offsetY - baseH - cutH - guideH, offsetX - baseW/2 - 20, offsetY - baseH - cutH, '80mm');
}

function renderVistaLateral(svg) {
    const scale = 0.8;
    const offsetX = 400;
    const offsetY = 350;

    addText(svg, 400, 40, 'VISTA LATERAL - PERFIL', '#2196F3', 20, 'middle', 'bold');

    const baseD = CONFIG.depth * scale;
    const baseH = CONFIG.baseHeight * scale;
    const cutH = CONFIG.cutBaseHeight * scale;
    const guideH = CONFIG.guideHeight * scale;
    const guideW = CONFIG.guideWidth * scale;

    // Base principal
    addRect(svg, offsetX - baseD/2, offsetY - baseH, baseD, baseH, '#8B7355', '#5D4E37', 2);
    addText(svg, offsetX, offsetY - baseH/2 + 4, 'B1', '#fff', 10, 'middle');

    // Base de corte
    const cutD = (CONFIG.depth - 20) * scale;
    addRect(svg, offsetX - cutD/2, offsetY - baseH - cutH, cutD, cutH, '#A0A0A0', '#707070', 1.5);

    // Guía lateral (vista de perfil)
    addRect(svg, offsetX - guideW/2, offsetY - baseH - cutH - guideH, guideW, guideH, '#2196F3', '#1565C0', 1.5);
    addText(svg, offsetX, offsetY - baseH - cutH - guideH/2, 'G1/G2', '#fff', 9, 'middle');

    // Varilla (vista lateral - círculo)
    const rodY = offsetY - baseH - cutH - guideH + 10 * scale;
    addCircle(svg, offsetX, rodY, 6, '#C0C0C0', '#909090', 2);
    addText(svg, offsetX + 20, rodY + 4, 'V1 Ø8mm', '#C0C0C0', 9, 'start');

    // Rodamiento
    addCircle(svg, offsetX, rodY, 11, 'none', '#606060', 2);
    addText(svg, offsetX - 25, rodY + 4, 'B3/B4', '#606060', 8, 'end');

    // Soporte cúter
    addRect(svg, offsetX - 15, rodY - 35, 30, 25, '#555555', '#333333', 1.5);
    addText(svg, offsetX, rodY - 22, 'C1', '#fff', 8, 'middle');

    // Cúter (perfil)
    addRect(svg, offsetX - 8, rodY - 65, 16, 30, '#FF5722', '#E64A19', 1.5);

    // Regla tope
    addRect(svg, offsetX - 100, offsetY - baseH - cutH - 4, 200, 4, '#9C27B0', '#6A1B9A', 1);
    addText(svg, offsetX, offsetY - baseH - cutH - 12, 'R1 - Regla Tope', '#9C27B0', 9, 'middle');

    // Patas
    addRect(svg, offsetX - baseD/2 + 20, offsetY - 8, 16, 8, '#333333', '#222222', 1);
    addRect(svg, offsetX + baseD/2 - 36, offsetY - 8, 16, 8, '#333333', '#222222', 1);
    addText(svg, offsetX - baseD/2 + 28, offsetY + 15, 'P1-P4', '#666', 8, 'middle');

    // Cotas
    addDimension(svg, offsetX - baseD/2, offsetY + 30, offsetX + baseD/2, offsetY + 30, '400mm');
    addDimension(svg, offsetX + baseD/2 + 30, offsetY - baseH - cutH - guideH, offsetX + baseD/2 + 30, offsetY, '110mm');
}

function renderVistaExplosionada(svg) {
    addText(svg, 400, 40, 'VISTA EXPLOSIONADA - DESPIECE', '#2196F3', 20, 'middle', 'bold');
    addText(svg, 400, 65, 'Todas las piezas separadas con código', '#888', 12, 'middle');

    const items = [
        { code: 'C2', name: 'Cúter', y: 100, color: '#FF5722', w: 30, h: 60 },
        { code: 'C1', name: 'Soporte Cúter', y: 190, color: '#555555', w: 60, h: 40 },
        { code: 'V1', name: 'Varilla Guía', y: 260, color: '#C0C0C0', w: 300, h: 8 },
        { code: 'B3/B4', name: 'Rodamientos 608ZZ', y: 300, color: '#606060', w: 40, h: 20 },
        { code: 'G1/G2', name: 'Guías Laterales', y: 360, color: '#2196F3', w: 80, h: 60 },
        { code: 'R1', name: 'Regla Tope', y: 440, color: '#9C27B0', w: 250, h: 15 },
        { code: 'B2', name: 'Base de Corte', y: 490, color: '#A0A0A0', w: 280, h: 12 },
        { code: 'B1', name: 'Base Principal', y: 540, color: '#8B7355', w: 300, h: 18 },
        { code: 'P1-P4', name: 'Patas Goma', y: 580, color: '#333333', w: 60, h: 10 },
    ];

    items.forEach(item => {
        const x = 250;
        addRect(svg, x - item.w/2, item.y - item.h/2, item.w, item.h, item.color, shadeColor(item.color, -30), 1.5);
        addText(svg, x + item.w/2 + 20, item.y, `${item.code} - ${item.name}`, '#e0e0e0', 12, 'start');
        // Línea de conexión
        addLine(svg, x + item.w/2, item.y, x + item.w/2 + 15, item.y, '#444', 1);
    });

    // Tornillos a la derecha
    addText(svg, 550, 100, 'TORNILLOS:', '#FFC107', 14, 'start', 'bold');
    const screwsList = [
        '8× M5×30 - Base estructura',
        '4× M5×30 - Base corte',
        '4× M4×20 - Guías laterales',
        '2× M4×12 - Soporte cúter',
        '2× M6×40 - Regla tope',
        '4× Tuerca M5 autoblocante',
        '8× Arandela M5 plana'
    ];
    screwsList.forEach((s, i) => {
        addText(svg, 550, 130 + i * 22, s, '#ccc', 11, 'start');
    });
}

// ============================================
// UTILIDADES SVG
// ============================================
function addRect(svg, x, y, w, h, fill, stroke, strokeWidth) {
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', x);
    rect.setAttribute('y', y);
    rect.setAttribute('width', w);
    rect.setAttribute('height', h);
    rect.setAttribute('fill', fill);
    rect.setAttribute('stroke', stroke);
    rect.setAttribute('stroke-width', strokeWidth);
    svg.appendChild(rect);
    return rect;
}

function addCircle(svg, cx, cy, r, fill, stroke, strokeWidth) {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', cx);
    circle.setAttribute('cy', cy);
    circle.setAttribute('r', r);
    circle.setAttribute('fill', fill);
    circle.setAttribute('stroke', stroke);
    circle.setAttribute('stroke-width', strokeWidth);
    svg.appendChild(circle);
    return circle;
}

function addLine(svg, x1, y1, x2, y2, stroke, strokeWidth) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', stroke);
    line.setAttribute('stroke-width', strokeWidth);
    svg.appendChild(line);
    return line;
}

function addText(svg, x, y, content, fill, size, anchor, weight) {
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', x);
    text.setAttribute('y', y);
    text.setAttribute('fill', fill);
    text.setAttribute('font-size', size);
    text.setAttribute('text-anchor', anchor || 'start');
    if (weight) text.setAttribute('font-weight', weight);
    text.textContent = content;
    svg.appendChild(text);
    return text;
}

function addDimension(svg, x1, y1, x2, y2, label) {
    // Línea principal
    addLine(svg, x1, y1, x2, y2, '#00FF00', 1);
    // Extensiones
    addLine(svg, x1, y1 - 5, x1, y1 + 5, '#00FF00', 1);
    addLine(svg, x2, y2 - 5, x2, y2 + 5, '#00FF00', 1);
    // Texto
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    addText(svg, midX, midY - 8, label, '#00FF00', 11, 'middle');
}

function shadeColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255))
        .toString(16).slice(1);
}

// ============================================
// DESCARGAR SVG
// ============================================
function downloadSVG() {
    const svg = document.querySelector('#plano-canvas svg');
    if (!svg) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);

    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plano_cortadora_vinil_${currentPlanoView}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ============================================
// INICIAR
// ============================================
init();

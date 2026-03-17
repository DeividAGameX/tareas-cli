# Tarea CLI

CLI personal desarrollado en Node.js para crear "proyectos" o tareas en LaTex para investigaciones académicas.

## ¿Qué hace?

Este CLI permite automatizar la creación de un "proyecto" o tareas en LaTex utilizando un template por defecto. De momento solo crea un tipo de template agregando un carne, nombre del estudiante y nombre de la investigación, pero eventualmente quiero agregar un poco mas de complejidad para tener varios templates de varios tipos de investigaciones académicas.

## Instalación

Realiza la clonación del repositorio

```bash
git clone https://github.com/DeividAGameX/tareas-cli
```

Posteriormente entra a la carpeta creada al clonar el repositorio

```bash
cd tarea-cli
```

Una vez dentro del proyecto instalamos dependencias

```bash
npm install
```

E instalamos el cliente

```bash
npm link
```

## Uso

Para crear una tarea/proyecto ejecutamos

```bash
tarea init mi-proyecto
```

**Nota**: Debemos de siempre agregar después de `init` el nombre de la carpeta donde se guardaran nuestros archivos de nuestra tarea de LaTex.

Posteriormente nos preguntara lo siguiente:

1. Titulo de la investigación
2. Nombre del estudiante
3. Carne del estudiante (Soporte unicamente para números de 8 dígitos exactos)

Una vez llenada la información, comenzara a generar los archivos necesarios

### Ejemplo

```bash
tarea init mi-tarea
```

Esto genera una estructura similar a:

```bash
mi-tarea/
├── images/
│   └── logo.png
├── sections/
│   ├── conclusion.tex
│   ├── contenido.tex
│   └── introduccion.tex
├── bibliografia.bib
└── main.text
```

## Opciones

### Sobrescribir archivos existentes

```bash
tarea init blog-test --force
```

## Tecnologías

- Node.js
- JavaScript
- Chalk
- Prompts
- Boxen
- Ora

## Estado del proyecto

En desarrollo. Este proyecto seguirá creciendo con nuevas plantillas y automatizaciones.

## Próximas mejoras

- [ ] Templates mas variado
- [ ] Configuración interactiva
- [ ] Soporte para archivos personalizados
- [ ] Publicación en npm

## Licencia

MIT

MIT © 2026 David Riz

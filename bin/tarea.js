#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import chalk from "chalk";
import prompts from "prompts";
import boxen from "boxen";
import ora from "ora";
import {fileURLToPath} from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const brand = chalk.bold.cyan("seka");
const ok = chalk.green("✔");
const warn = chalk.yellow("⚠");
const err = chalk.red("✖");

function title(text) {
    console.log(
        boxen(chalk.bold.white(text), {
            padding: 1,
            margin: 1,
            borderStyle: "round",
        }),
    );
}

function help() {
    console.log(`
Uso:
  tarea init <nombre> [--force]

Ejemplo:
  tarea init mi-app
  tarea init mi-app --force
`);
}

function safeWrite(filePath, content, force = false) {
    if (fs.existsSync(filePath) && !force) {
        console.log(`⏭️  Existe, se omite: ${filePath}`);
        return;
    }
    fs.writeFileSync(filePath, content, "utf8");
}

function createImage(dirPath) {
    fs.cpSync(
        path.join(__dirname, "assets", "logo.png"),
        path.join(dirPath, "images", "logo.png"),
    );
}

function ensureDir(dirPath) {
    fs.mkdirSync(dirPath, {recursive: true});
}

async function initProject(name, {force = false} = {}) {
    const root = path.resolve(process.cwd(), name);

    if (fs.existsSync(root) && !force) {
        console.log(`${err} Carpeta ya existe: ${root}`);
        process.exit(1);
    }

    const res = await prompts(
        [
            {
                type: "text",
                name: "title",
                message: "Titulo de la investigación:",
                validate: (v) =>
                    v?.trim() ? true : "Escribe un titulo válido",
            },
            {
                type: "text",
                name: "name",
                message: "Nombre del estudiante:",
                validate: (v) =>
                    v?.trim() ? true : "Escriba un nombre válido",
            },
            {
                type: "text",
                name: "carne",
                message: "Carne del estudiante:",
                validate: (v) => {
                    if (!v?.trim()) return "Escriba un carne válido";
                    const carneRegex = /^[0-9]{8}$/;
                    if (!carneRegex.test(v)) return "Carne inválido";
                    return true;
                },
            },
        ],
        {
            onCancel: () => {
                console.log(`\n${warn} Cancelado.`);
                process.exit(0);
            },
        },
    );

    const spinner = ora("Generando carpeta base").start();
    ensureDir(root);
    console.log(`Carpeta base generada`);

    console.log("Creando assets");
    createImage(root);
    console.log(`${ok} Assets creados`);

    console.log("Creando main.tex");
    safeWrite(
        path.join(root, "main.tex"),
        `\\documentclass[12pt,letterpaper]{article}

\\usepackage[T1]{fontenc}
\\usepackage[scaled]{helvet}
\\renewcommand{\\familydefault}{\\sfdefault}

% --- Idioma y codificación ---
\\usepackage[spanish]{babel}
\\usepackage[utf8]{inputenc}

% --- Márgenes ---
\\usepackage[margin=1in]{geometry}

% --- Imagen y links ---
\\usepackage{graphicx}
\\usepackage[hidelinks]{hyperref}

% --- Espaciado (renglón) ---
\\usepackage{setspace}
\\onehalfspacing % renglón cerrado: \\singlespacing

% --- Recomendado para babel + biblatex ---
\\usepackage{csquotes}

% --- Tipografía (si te da problemas, comenta estas líneas) ---
\\usepackage[final]{microtype}
\\microtypesetup{protrusion=true, expansion=true}

% --- Bibliografía ---
\\usepackage[
  backend=biber,
  style=ieee,
  sorting=none
]{biblatex}
\\addbibresource{bibliografia.bib}

% --- Datos (edita aquí) ---
\\newcommand{\\TituloInvestigacion}{${res.title}}
\\newcommand{\\AutorNombre}{${res.name}}
\\newcommand{\\Carne}{${res.carne}}
\\newcommand{\\FechaDocumento}{\\today}

\\begin{document}

% =========================
% CARÁTULA
% =========================
\\begin{titlepage}
  \\centering
  \\vspace*{1cm}
  \\includegraphics[width=0.70\\textwidth]{images/logo.png}

  \\vspace{2.5cm}
  {\\LARGE \\textbf{\\TituloInvestigacion}\\par}
  \\vspace{1.0cm}

  \\vfill
  {\\large \\AutorNombre\\par}
  \\vspace{0.3cm}
  {\\large \\Carne\\par}
  \\vspace{0.3cm}
  {\\large \\FechaDocumento\\par}
  \\vspace*{1cm}
\\end{titlepage}

% =========================
% ÍNDICE
% =========================
\\tableofcontents
\\newpage

% =========================
% SECCIONES SEPARADAS
% =========================
\\input{sections/introduccion}
\\newpage
\\input{sections/contenido}
\\newpage
\\input{sections/conclusion}

% =========================
% BIBLIOGRAFÍA
% =========================
\\newpage
\\nocite{*}
% Si quieres imprimir todo aunque no cites:
% \\nocite{*}
\\printbibliography[title={Bibliografía}]

\\end{document}`,
        force,
    );
    console.log(`${ok} Archivo: Main.tex generado`);

    console.log("Creando carpeta de secciones");
    ensureDir(path.join(root, "sections"));

    console.log("Creando introduccion.tex");
    safeWrite(
        path.join(root, "sections", "introduccion.tex"),
        `\\section{introducción}`,
        force,
    );
    console.log(`${ok} Archivo: introduccion.tex generado`);

    console.log("Creando contenido.tex");
    safeWrite(
        path.join(root, "sections", "contenido.tex"),
        `\\section{Contenido}`,
        force,
    );
    console.log(`${ok} Archivo: contenido.tex generado`);

    console.log("Creando conclusion.tex");
    safeWrite(
        path.join(root, "sections", "conclusion.tex"),
        `\\section{Conclusión}`,
        force,
    );
    console.log(`${ok} Archivo: conclusion.tex generado`);

    console.log("Creando bibliografia.bib");
    safeWrite(
        path.join(root, "bibliografia.bib"),
        `\\section{Conclusión}`,
        force,
    );
    console.log(`${ok} Archivo: bibliografia.bib generado`);

    spinner.succeed("Proyecto creado");

    console.log(
        boxen(
            [
                `${ok} ${chalk.bold("Resumen")}`,
                "",
                `${chalk.dim("Investigación:")} ${chalk.white(res.title)}`,
                `${chalk.dim("Nombre:")} ${chalk.white(res.name)}`,
                `${chalk.dim("Carne:")} ${chalk.white(res.carne)}`,
            ].join("\n"),
            {padding: 1, borderStyle: "round"},
        ),
    );

    console.log(`\n${ok} Ejecuta:\n  ${chalk.cyan(`code ${name}`)}\n`);
}

function main() {
    title(`${brand} CLI`);

    const args = process.argv.slice(2);

    if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
        help();
        process.exit(0);
    }

    const cmd = args[0];

    if (cmd === "init") {
        const name = args[1];
        const force = args.includes("--force");

        if (!name) {
            console.error(`${err} Falta el nombre. Ej: tarea init mi-app`);
            process.exit(1);
        }
        try {
            initProject(name, {force});
        } catch (e) {
            console.error("❌ Error:", error.message);
            process.exit(1);
        }
    } else {
        console.error(`${err} ${e?.message ?? e}`);
        help();
        process.exit(1);
    }
}

main();

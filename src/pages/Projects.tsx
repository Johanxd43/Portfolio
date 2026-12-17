import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import TerminalBreadcrumbs from '../components/TerminalBreadcrumbs';

interface CaseStudy {
  id: string;
  title: string;
  context: string;
  problem: string;
  decision: string;
  evidence: string;
  technologies: string[];
  link?: { label: string; url: string };
}

const cases: CaseStudy[] = [
  {
    id: 'multiverse',
    title: 'Multiverse Computing — optimización aplicada a mecanizado',
    context: 'Sep. 2022–jul. 2023 · Python y optimización',
    problem: 'Trasladar optimización matemática a un problema industrial de mecanizado, donde una solución teórica no basta si no encaja en el proceso real.',
    decision: 'Modelar con enfoque QUBO y construir la capa Python con SciPy, NumPy y D-Wave Ocean SDK, manteniendo el foco en el problema operativo.',
    evidence: 'Experiencia verificada en trayectoria laboral. Sin métricas públicas inventadas: el valor defendible es la intersección software + industria + optimización.',
    technologies: ['Python', 'SciPy', 'NumPy', 'QUBO', 'D-Wave Ocean SDK'],
  },
  {
    id: 'landoo-odoo',
    title: 'Landoo — Odoo funcional para logística y fabricación',
    context: 'Ene.–nov. 2024 · Consultor funcional logístico Odoo',
    problem: 'Procesos de fabricación, logística y CRM que necesitan encajar en Odoo sin romper la operativa diaria de los usuarios.',
    decision: 'Análisis GAP antes de parametrizar, formación de usuarios y automatizaciones Python/PostgreSQL solo donde el estándar no llegaba.',
    evidence: 'Rol funcional en partner Odoo: MRP, logística, CRM, GAP y automatizaciones. No presentado como backend principal.',
    technologies: ['Odoo', 'MRP', 'Logística', 'CRM', 'Python', 'PostgreSQL'],
  },
  {
    id: 'adakar-wms',
    title: 'Adakar — integraciones WMS y operadores logísticos',
    context: 'Ago. 2025–ene. 2026 · Integración de sistemas y bases de datos',
    problem: 'Datos de almacén que deben fluir entre WMS, operadores logísticos y terminales RDT sin perder trazabilidad.',
    decision: 'SQL sobre RedPrairie WMS e integraciones REST con contratos claros y errores trazables.',
    evidence: 'Experiencia verificada en integración WMS/REST. Detalles de cliente y cifras no públicos, por eso no se publican.',
    technologies: ['RedPrairie WMS', 'SQL', 'REST', 'RDT', 'Integraciones'],
  },
  {
    id: 'transcriber',
    title: 'transcriber-v2t — transcripción y resumen en Python',
    context: 'Proyecto público · Python',
    problem: 'Convertir audio en texto útil exige más que transcribir: separar hablantes y resumir para poder reutilizar la información.',
    decision: 'Estructura modular con transcripción, diarización y resumen, más tests para no depender de una demo frágil.',
    evidence: 'Código público inspeccionable en GitHub, con carpeta de tests.',
    technologies: ['Python', 'Transcripción', 'Diarización', 'Tests'],
    link: { label: 'Ver código', url: 'https://github.com/Johanxd43/transcriber-v2t' },
  },
  {
    id: 'portfolio',
    title: 'Este portfolio — prueba pública y mantenible',
    context: 'Proyecto público · React/TypeScript',
    problem: 'Un portfolio con métricas inventadas o enlaces falsos destruye credibilidad en segundos.',
    decision: 'Case studies problema → decisión → evidencia, fechas verificadas, enlaces reales y despliegue en GitHub Pages.',
    evidence: 'Repositorio público y web desplegada; cada afirmación se puede contrastar.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GitHub Pages'],
    link: { label: 'Ver código', url: 'https://github.com/Johanxd43/Portfolio' },
  },
];

const Projects = () => (
  <div className="min-h-screen bg-[#0a0a0f] text-white">
    <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <TerminalBreadcrumbs />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
        <p className="text-sm uppercase tracking-[0.3em] text-teal-300 mb-4">Case studies</p>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
          Problema. Decisión. Evidencia.
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl">
          Python backend, IA aplicada y Odoo/ERP/WMS con trayectoria verificable. Sin métricas inventadas ni demos falsas.
        </p>
      </motion.div>

      <div className="space-y-8">
        {cases.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
            className="border border-gray-800 bg-gray-900/40 rounded-2xl p-6 md:p-8"
          >
            <p className="text-sm text-teal-300 font-mono mb-2">{item.context}</p>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{item.title}</h2>
            <dl className="grid md:grid-cols-3 gap-6 text-gray-300 leading-relaxed">
              <div>
                <dt className="text-white font-semibold mb-2">Problema</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt className="text-white font-semibold mb-2">Decisión</dt>
                <dd>{item.decision}</dd>
              </div>
              <div>
                <dt className="text-white font-semibold mb-2">Evidencia</dt>
                <dd>{item.evidence}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-2 mt-7">
              {item.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700">
                  {tech}
                </span>
              ))}
              {item.link && (
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-semibold hover:bg-teal-200 transition-colors"
                >
                  <Github className="h-5 w-5" /> {item.link.label} <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </div>
);

export default Projects;

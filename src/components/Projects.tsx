import { motion } from 'motion/react';
import { ExternalLink, Github, FileText, Video, Presentation } from 'lucide-react';
import { ReactNode } from 'react';
import pollinatorProjectImg from '../assets/images/AutoDetectFlowerImagesWebsite.png';
import bachelorCapstoneProjectImg from '../assets/images/BachelorCapstoneProject.png';
import eComerceWebProjectImg from '../assets/images/eComerceWebsite.png';
import resExpProjectImg from '../assets/images/ResidentialExperience.png';
import colonImageReportImg from '../assets/images/ColonImageClassify.png';
import companyAcqReportImg from '../assets/images/CompanyAcquisition.png';
import auPostgrad3DImg from '../assets/images/AUPostgradAccommodation3D.png';
import pollinatorProjectPresentationPdf from '../assets/files/AutoDetectFlowerImagesPresentation.pdf';
import bachelorCapstoneReportPdf from '../assets/files/BachelorCapstoneReport.pdf';
import resExpProjectPdf from '../assets/files/ResidentialExperiencePresentation.pdf';
import colonImageReportPdf from '../assets/files/ColonImageClassifyReport.pdf';
import companyAcqReportPdf from '../assets/files/CompanyAcquisitionReport.pdf';
import OldPhoneWebAppPresentationPdf from '../assets/files/OldPhoneDealsWebApplicationPresentation.pdf';

interface Project {
  title: string;
  description: ReactNode;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  report?: string;
  presentation?: string;
  video?: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'Automated Detection of Pollinator–Flower Interactions from Citizen Science Images',
      description: (
        <>
          Master’s Capstone Project: Led a 7-member team, driving project direction and aligning with client requirements. Built a <span className="font-semibold text-accent-text">Full-Stack Real-time Analytics Website</span> and Docker to process and visualise pollinator–flower interactions. Developed <span className="font-semibold text-accent-text">YOLO-based object detection</span> and a multi-head <span className="font-semibold text-accent-text">Vision Transformer classifier</span> achieving <span className="font-semibold text-accent-text">over 90% accuracy</span>.
        </>
      ),
      image: pollinatorProjectImg,
      tags: ['Python', 'YOLO', 'Vision Transformer', 'Docker', 'Full-Stack', 'AI Analysis Platform'],
      presentation: pollinatorProjectPresentationPdf,
      video: 'https://youtu.be/x1Q3w7FKB1w',
    },
    {
      title: 'Design and Implementation of an Information and Communication Security Mechanism Integrating Deep Learning and Image Encryption Techniques',
      description: (
        <>
          Bachelor’s Capstone Project: Implemented and trained <span className="font-semibold text-accent-text">Face Recognition</span> and <span className="font-semibold text-accent-text">Visual Speech Recognition</span> models to simulate bank system verification, improving accuracy <span className="font-semibold text-accent-text">from 79% to 92%</span>.
        </>
      ),
      image: bachelorCapstoneProjectImg,
      tags: ['Face Recoginition', 'Visual Speech Recoginition', 'Machine Learning', 'Reversible Data Hiding', 'Research'],
      report: bachelorCapstoneReportPdf,
      video: 'https://youtu.be/eGEFksBydkU',
    },
    {
      title: 'Understanding and Modelling the Determinants of Residential Experience',
      description: (
        <>
          Computational Statistical Methods: Led a 5-member team through a <span className="font-semibold text-accent-text">Full Data Analytics Workflow</span>, including Data Acquisition, Cleaning, EDA, and Feature Engineering. Designed a Machine Learning pipeline with <span className="font-semibold text-accent-text">SMOTE for data balancing</span> and <span className="font-semibold text-accent-text">PCA for feature reduction</span>, achieving top performance with <span className="font-semibold text-accent-text">XGBoost (86% accuracy and 0.97 AUC)</span> for residential experience forecasting.
        </>
      ),
      image: resExpProjectImg,
      tags: ['R', 'XGBoost', 'PCA', 'SMOTE', 'Data Analysis'],
      presentation: resExpProjectPdf,
      video: 'https://youtu.be/BPJTSNJ0PAE',
    },
    {
      title: 'Colon Pathology Image Classification',
      description: (
        <>
          Machine Learning and Data Mining: Built an end-to-end data pipeline including preprocessing, model development, and hyperparameter tuning. Evaluated <span className="font-semibold text-accent-text">Random Forest</span>, <span className="font-semibold text-accent-text">MLP</span>, and <span className="font-semibold text-accent-text">CNN</span> models, achieving best performance with <span className="font-semibold text-accent-text">CNN (93% accuracy, 94% F1)</span>. Delivered a structured research report with key findings and insights.
        </>
      ),
      image: colonImageReportImg,
      tags: ['Machine Learning', 'CNN', 'MLP', 'Random Forest'],
      report: colonImageReportPdf,
    },
    {
      title: 'Company Acquisition Report',
      description: (
        <>
          Professional Practice in IT: Designed a simulated IT consultancy firm and developed a <span className="font-semibold text-accent-text">Human Resource Management System</span> integration proposal for Ernst & Young (EY). Planned and documented the integration process.
        </>
      ),
      image: companyAcqReportImg,
      tags: ['IT Consultancy', 'System Integration', 'Project Management', 'Human Resource Management System'],
      report: companyAcqReportPdf,
    },
    {
      title: 'eCommerce Web Application',
      description: (
        <>
          Web Application Development: Developed a <span className="font-semibold text-accent-text">full-stack web application “OldPhoneDeals”</span>, a <span className="font-semibold text-accent-text">Dockerized MEAN-stack</span> second-hand phone marketplace, using <span className="font-semibold text-accent-text">MongoDB</span> for data management. Implemented <span className="font-semibold text-accent-text">Angular interfaces</span> and <span className="font-semibold text-accent-text">Express/TypeScript APIs</span> for search, authentication, cart/checkout, wishlist, reviews, user listings, and admin management, improving end-to-end usability and data handling.
        </>
      ),
      image: eComerceWebProjectImg,
      tags: ['Full-stack', 'MEAN Stack', 'Docker', 'RESTful API', 'MVC Architecture', 'Authentication'],
      presentation: OldPhoneWebAppPresentationPdf,
    },
    {
      title: 'AU Postgrad Accommodation in 3D',
      description: (
        <>
          Turned an <span className="font-semibold text-accent-text">iPhone LiDAR scan</span> of my University of Sydney postgrad accommodation into a <span className="font-semibold text-accent-text">live, walkable 3D website</span>. It has <span className="font-semibold text-accent-text">nearly 100 interactive objects</span>, a custom data-conversion pipeline, and automated deployment. By directing an <span className="font-semibold text-accent-text">AI coding agent</span>, took the <span className="font-semibold text-accent-text">1.3 GB raw scan</span> to a lightweight, privacy-safe site in <span className="font-semibold text-accent-text">about one working day</span>, work estimated would take 6+ weeks of full-time solo development. Extending <a href="https://github.com/wesbos/3d-model-anything" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:opacity-80">Wes Bos's open-source 3D Model Anything</a>.
        </>
      ),
      image: auPostgrad3DImg,
      tags: ['AI-Agent Development', 'LiDAR', 'TypeScript', 'Three.js', 'WebGL', 'Side Project'],
      demo: 'https://hpuv.github.io/au-postgrad-accommodation',
    },
  ];

  return (
    <section id="projects" className="min-h-screen pt-32 pb-24 bg-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-bg-secondary rounded-2xl overflow-hidden border border-border shadow-sm card-hover flex flex-col"
            >
              <div className="relative overflow-hidden bg-border aspect-w-16 aspect-h-9">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-text mb-3">
                  {project.title}
                </h3>
                <p className="text-text-muted mb-6 flex-1 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-border text-text text-sm font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {(project.github || project.demo || project.report || project.presentation || project.video) && (
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    {project.report && (
                      <a
                        href={project.report}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400 hover:opacity-80 transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                        Report
                      </a>
                    )}
                    {project.presentation && (
                      <a
                        href={project.presentation}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-orange-700 dark:text-orange-400 hover:opacity-80 transition-colors"
                      >
                        <Presentation className="w-4 h-4" />
                        Presentation
                      </a>
                    )}
                    {project.video && (
                      <a
                        href={project.video}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:opacity-80 transition-colors"
                      >
                        <Video className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-orange-700 dark:text-orange-400 hover:opacity-80 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Website
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import './micro-study.css';
import App from './App.tsx';
import ProjectPage from './sections/ProjectPage';
import { findProjectPage } from './data/projectPages';

const page = findProjectPage(window.location.pathname);
const root = document.getElementById('root')!;
const content = <StrictMode>{page ? <ProjectPage page={page} /> : <App />}</StrictMode>;
if (root.hasChildNodes()) {
  hydrateRoot(root, content);
} else {
  createRoot(root).render(content);
}

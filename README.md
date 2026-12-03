# Fluid-Compartment-Sim

> **MagoPredator SPAIN** · Simulador fisiológico interactivo de ósmosis y fluidoterapia intravenosa (ICF / ECF)

[Español](#español) · [English](#english) · [Français](#français)

---

## Español

### Propósito docente
Herramienta interactiva para estudiantes y profesionales de **Medicina**, **Enfermería**, **Urgencias** y **Cuidados Críticos** que permite visualizar el desplazamiento osmótico del agua entre el compartimento intracelular (**ICF**) y extracelular (**ECF**) tras administrar soluciones intravenosas.

### Fundamento fisiológico y soluciones IV
- **Equilibrio osmótico:** El agua difunde a través de membranas semipermeables hasta igualar la osmolaridad efectiva entre ECF e ICF.
- **Soluciones incluidas:** `0.9% NaCl` (~308 mOsm/L, isotónica), `Ringer Lactato` (~273 mOsm/L, isotónica balanceada), `Glucosa 5%` (isotónica en bolsa, hipotónica efectiva tras metabolizarse la glucosa), `0.45% NaCl` (~154 mOsm/L, hipotónica) y `3% NaCl` (~1026 mOsm/L, hipertónica).
- **Escenarios clínicos:** Homeostasis basal, deshidratación hipernatrémica, SIADH/hiponatremia y shock hipovolémico.

### Uso y despliegue
- **Demo en vivo:** https://amurlaniakea.github.io/Fluid-Compartment-Sim/
- **Ejecución local:** `python3 -m http.server 8000` y abrir `http://localhost:8000`
- **Pruebas:** `node --test tests/*.test.js`

---

## English

### Educational Purpose
Interactive simulator built for **Medical**, **Nursing**, **Emergency Medicine**, and **Critical Care** trainees to observe real-time osmotic water shifts between Intracellular (**ICF**) and Extracellular (**ECF**) fluid compartments during IV therapy.

### Physiological Basis & IV Solutions
- **Osmotic Equilibrium:** Water moves across semipermeable membranes toward osmotic balance between ECF and ICF.
- **Included Solutions:** `0.9% NaCl` (~308 mOsm/L, isotonic), `Lactated Ringer's` (~273 mOsm/L, balanced isotonic), `5% Dextrose` (isotonic in bag, physiologically hypotonic after cellular glucose metabolism), `0.45% NaCl` (~154 mOsm/L, hypotonic), and `3% NaCl` (~1026 mOsm/L, hypertonic).
- **Clinical Scenarios:** Baseline homeostasis, hypernatremic dehydration, SIADH/hyponatremia, and hypovolemic shock.

### Usage
- **Live Demo:** https://amurlaniakea.github.io/Fluid-Compartment-Sim/
- **Local Run:** `python3 -m http.server 8000` and open `http://localhost:8000`
- **Tests:** `node --test tests/*.test.js`

---

## Français

### Objectif pédagogique
Simulateur interactif destiné aux étudiants et soignants en **Médecine**, **Soins infirmiers**, **Urgences** et **Soins critiques** pour visualiser les transferts osmotiques d'eau entre les compartiments intracellulaire (**ICF**) et extracellulaire (**ECF**) lors de la perfusion de solutés.

### Bases physiologiques et solutés IV
- **Équilibre osmotique :** L'eau traverse les membranes semi-perméables jusqu'à l'équilibre osmotique entre l'ECF et l'ICF.
- **Solutés inclus :** `NaCl 0,9%` (~308 mOsm/L, isotonique), `Ringer Lactate` (~273 mOsm/L, isotonique équilibré), `Glucosé 5%` (isotonique en poche, hypotonique effectif après métabolisme cellulaire du glucose), `NaCl 0,45%` (~154 mOsm/L, hypotonique) et `NaCl 3%` (~1026 mOsm/L, hypertonique).
- **Scénarios cliniques :** Homéostasie basale, déshydratation hypernatrémique, SIADH/hyponatrémie et choc hypovolémique.

### Utilisation
- **Démo en ligne :** https://amurlaniakea.github.io/Fluid-Compartment-Sim/
- **Exécution locale :** `python3 -m http.server 8000` puis ouvrir `http://localhost:8000`
- **Tests :** `node --test tests/*.test.js`

---

## Autoría y Licencia / Authorship & License
- **Autor / Author / Auteur:** Pedro Sordo Martínez (`amurlaniakea@gmail.com`)
- **Repositorio / Repository:** https://github.com/amurlaniakea/Fluid-Compartment-Sim
- **Licencia / License:** `AGPL-3.0-or-later` (ver `LICENSE`)

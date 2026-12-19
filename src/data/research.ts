import type { Entry } from "./types";
import { webAgents } from "./publications";
export const research: Entry[] = [
  {
    organization: "UW-Madison Computer Sciences",
    role: "Undergraduate Research Assistant",
    start: "Sep 2025",
    end: "Dec 2025",
    logo: "uw.svg",
    overview:
      "I contributed to Parallel WebBench, a benchmark comprising 1,679 verified records for evaluating how LLM agents retrieve and synthesize information across multiple webpages. I also co-authored a paper on web agent failure modes published at an ICML 2026 workshop.",
    workshop: {
      label: "ICML 2026 workshop",
      url: "https://fagen-workshop.github.io/",
    },
    details: [
      {
        heading: "Research Motivation",
        paragraphs: [
          "LLM web agents can successfully navigate websites, retrieve relevant information, and confidently produce answers that remain incomplete or incorrect. Our research investigated this discrepancy between task completion and correctness, particularly when agents must explore multiple navigation paths and synthesize information from distributed sources.",
        ],
      },
      {
        heading: "Benchmark Development",
        paragraphs: [
          "I manually navigated websites to establish ground-truth answers for evaluation questions, documenting navigation paths, visited URLs, parallelization degree, and the number of steps required to retrieve relevant information. My annotations contributed to Parallel WebBench’s collection of 1,679 verified records, including 350 manually curated parallel navigation tasks.",
        ],
      },
      {
        heading: "Research Findings",
        paragraphs: [
          "Our study identified three recurring failure modes in web agents, including repetitive search loops caused by context limitations, premature termination with incomplete answers, and failures to synthesize relevant information despite successfully retrieving it.",
        ],
        paper: webAgents,
      },
    ],
  },
  {
    organization: "UWPlasma Research Group",
    role: "Undergraduate Research Assistant",
    start: "Sep 2025",
    end: "May 2026",
    logo: "plasma.png",
    location: "UW-Madison Physics",
    overview:
      "I trained a neural network on five million synthetic stellarator coil configurations to approximate geometric constraints for nuclear fusion research. I also extended an open-source JAX-based plasma simulation framework to support more complex particle interactions with simulation boundaries.",
    details: [
      {
        heading: "Deep Learning for Stellarator Coil Optimization",
        paragraphs: [
          "Stellarators are nuclear fusion devices that use complex, three-dimensional magnetic coils to confine plasma. Identifying suitable coil configurations requires evaluating numerous candidate designs against physical and engineering constraints. My research explored whether neural networks could approximate these evaluations to accelerate the screening of candidate designs.",
          "I independently developed a synthetic data generation pipeline using NumPy and SIMSOPT to generate five million randomized stellarator coil configurations. Each coil was represented using Fourier coefficients describing its three-dimensional geometry, with SIMSOPT supplying ground-truth measurements of arc length and mean squared curvature.",
          "I designed and trained a multi-output, fully connected neural network in PyTorch to predict both geometric properties directly from 63-dimensional Fourier coefficient vectors. I experimented with different network architectures, activation functions, and dropout rates, while implementing target standardization and outlier clipping to address differences in the magnitude and variability of the prediction targets.",
          "I also developed an evaluation pipeline to measure prediction errors on independently generated coil configurations and analyze model performance across different coil lengths. Initial experiments indicated that the model predicted arc length more reliably than mean squared curvature, which remained a significant challenge.",
        ],
      },
      {
        heading: "Plasma Simulation Framework Development",
        paragraphs: [
          "I contributed to JAX-in-Cell, an open-source particle-in-cell (PIC) plasma simulation framework built with JAX, extending its capabilities for modeling particle interactions with simulation boundaries.",
          "I implemented configurable mixed and velocity-dependent boundary conditions to model partial particle absorption and reflection. These conditions dynamically adjusted macroparticle charge and mass while preserving the charge-to-mass ratio. I also introduced configurable coefficients of restitution to support both elastic and inelastic particle collisions.",
          "To accommodate time-varying particle properties, I extended the Boris and Crank–Nicolson integration algorithms and updated the framework’s kinetic energy diagnostics to account for changes in macroparticle mass throughout a simulation.",
          "I developed unit tests covering individual and vectorized particle interactions, documented the new configuration parameters, and created simulation examples visualizing the effects of different boundary conditions on kinetic energy over time.",
        ],
      },
    ],
  },
];

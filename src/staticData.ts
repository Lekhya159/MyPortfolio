export const STATIC_DATA = {
  "profile": {
    "name": "Lekhya Kondagunta",
    "headline": "M.Tech | Data Science & Engineering",
    "location": "NIT Jalandhar, Punjab, India",
    "education": [
      {
        "institution": "Dr. B. R. Ambedkar National Institute of Technology, Jalandhar",
        "degree": "M.Tech",
        "field": "Data Science and Engineering",
        "period": "2026–Present",
        "cgpa": ""
      },
      {
        "institution": "Jawaharlal Nehru Technological University, Anantapur",
        "degree": "B.Tech",
        "field": "Computer Science and Engineering",
        "period": "2020–2024",
        "cgpa": ""
      }
    ],
    "experience": [
      {
        "role": "Research Intern — Computer Vision",
        "organisation": "Defence Research and Development Organisation (DRDO) · Hyderabad",
        "period": "14 February 2024 – 24 May 2024",
        "repository": "https://github.com/Lekhya159/Face-Detection",
        "technologies": ["Python", "Detectron2", "OpenCV", "Faster R-CNN", "ResNet-50 FPN", "DeepFace", "VGG-Face", "PyTorch", "Streamlit"],
        "highlights": [
          "Worked on Video Analysis for Facial Recognition using Detectron2 and DeepFace.",
          "Developed a video and image-folder processing workflow to detect faces, extract face regions and retain timestamp-based image outputs.",
          "Used Detectron2 with a Faster R-CNN ResNet-50 FPN detector for face detection, followed by DeepFace with the VGG-Face model for facial representation and recognition workflows.",
          "Built a Streamlit interface to make the video and folder processing workflow accessible, and used PyTorch/CUDA acceleration where available."
        ]
      }
    ],
    "achievements": [],
    "links": {
      "github": "https://github.com/Lekhya159",
      "linkedin": "#",
      "email": ""
    },
    "summary": "M.Tech student in Data Science and Engineering at NIT Jalandhar, with an undergraduate background in Computer Science and Engineering from JNTU Anantapur. Focused on data science, machine learning, statistical reasoning and software development."
  },
  "skills": {
    "Programming Languages": [
      "Python",
      "C",
      "C++",
      "R",
      "SQL"
    ],
    "Data Science & Scientific Computing": [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook"
    ],
    "Machine Learning & Computer Vision": [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Detectron2",
      "InsightFace",
      "OpenCV",
      "FAISS",
      "ArcFace"
    ],
    "Model Inference & GPU Computing": [
      "ONNX Runtime",
      "CUDA",
      "OpenCL"
    ],
    "Backend & API Development": [
      "FastAPI",
      "gRPC",
      "Uvicorn",
      "aiokafka",
      "asyncpg",
      "Streamlit"
    ],
    "Distributed Systems & Messaging": [
      "Apache Kafka",
      "Redis"
    ],
    "Databases & Data Access": [
      "PostgreSQL",
      "SQLite",
      "SQLAlchemy"
    ],
    "Observability & Monitoring": [
      "Prometheus"
    ],
    "Frontend Development": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS"
    ],
    "Developer Tools": [
      "Git",
      "GitHub",
      "VS Code",
      "Docker",
      "CMake",
      "Linux",
      "WSL2"
    ],
    "Statistics & Mathematical Foundations": [
      "Probability & Statistics",
      "Linear Algebra",
      "Statistical Modelling",
      "Optimization",
      "Regression & Classification",
      "Neural Networks",
      "Model Evaluation"
    ],
    "Computer Science Fundamentals": [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems"
    ]
  },
  "projects": [
    {
      "slug": "hadlo",
      "title": "HADLO — Hardware-Aware Deep Learning Optimization Platform",
      "category": "Deep Learning Systems",
      "stack": ["Python", "PyTorch", "ONNX Runtime", "CUDA", "FP16", "OpenCL", "Streamlit"],
      "summary": "A benchmarking and analysis platform for evaluating deep-learning inference across frameworks, execution providers, precision modes and batch sizes, with numerical validation alongside latency and throughput measurements.",
      "details": [
        "Benchmarked ResNet18 and ResNet50 across PyTorch and ONNX execution paths, precision modes and batch sizes from 1 to 32.",
        "Collected 108 benchmark observations, using warm-up iterations followed by measured inference runs for each configuration.",
        "Compared latency, throughput and numerical agreement instead of treating speed alone as a successful optimization.",
        "Implemented an OpenCL matrix-multiplication experiment comparing a naive kernel with tiled variants."
      ],
      "repository": "https://github.com/Lekhya159/HADLO",
      "metrics": [
        {"label": "ResNet18 maximum measured speedup", "value": "28.78×", "qualifier": "batch size 16"},
        {"label": "ResNet50 maximum measured speedup", "value": "28.35×", "qualifier": "batch size 32"},
        {"label": "Benchmark observations", "value": "108"}
      ],
      "case_study": {
        "problem": "Inference performance depends on more than the model architecture. Framework choice, execution provider, precision and batch size interact with the available hardware. HADLO was built to measure those interactions while checking whether optimized outputs remain numerically close to the reference.",
        "architecture": [
          "Model analysis and hardware discovery establish the model and execution environment.",
          "Optimization/runtime paths evaluate PyTorch and ONNX Runtime configurations, including supported precision modes and batch sizes.",
          "The benchmark layer records latency and throughput across configurations.",
          "Numerical evaluation compares optimized outputs with the reference using cosine similarity, MAE, relative L2 error and Top-1/Top-5 agreement.",
          "Reports and visualizations expose measured results and configuration trade-offs."
        ],
        "engineering_decisions": [
          "Treat performance and numerical agreement as coupled acceptance criteria rather than optimizing latency in isolation.",
          "Use batch-size-specific measurements because throughput gains do not imply the same latency behaviour at batch size one.",
          "Keep warm-up iterations separate from measured iterations to reduce initialization effects in reported timings.",
          "Include a native OpenCL tiled-kernel experiment to examine how memory access and work partitioning affect matrix-multiplication performance."
        ],
        "evidence": [
          "The best quality-validated batch-size-one configuration for both tested models was ONNX Runtime CUDA FP16.",
          "ResNet18 batch-size-one measurement: 1.6338 ms median latency, 570.81 samples/s and 11.61× speedup.",
          "ResNet50 batch-size-one measurement: 2.8577 ms median latency, 343.28 samples/s and 17.15× speedup.",
          "The recorded maximum speedups were 28.78× for ResNet18 at batch size 16 and 28.35× for ResNet50 at batch size 32.",
          "84 configurations passed the recorded quality checks and 24 failed; passing checks included very high cosine similarity and 100% Top-1 agreement for both models."
        ],
        "limitations": [
          "Measurements describe the tested laptop, models and workloads; they are not universal performance guarantees.",
          "Numerical agreement checks do not establish dataset-level accuracy or downstream task quality.",
          "Results can change with hardware, drivers, runtime versions, input shapes and workload conditions."
        ]
      }
    },
    {
      "slug": "aether",
      "title": "AETHER — Distributed Event Processing Platform",
      "category": "Distributed Systems",
      "stack": ["Python", "FastAPI", "gRPC", "Apache Kafka", "PostgreSQL", "Redis", "Docker"],
      "summary": "A distributed event-processing system built around partition-aware workers, Kafka-based event transport and sharded PostgreSQL storage, with operational tests for throughput, recovery and delivery behaviour.",
      "details": [
        "Designed an ingestion and processing path using FastAPI, gRPC, Kafka and partition-aware workers.",
        "Implemented routing across 64 virtual partitions to configured PostgreSQL shards, with event identifiers supporting idempotent writes.",
        "Added bounded in-flight work, retries with backoff, circuit breakers, dead-letter handling and Redis cache-aside behaviour.",
        "Evaluated sustained processing and injected worker, Kafka, database and overload failures to observe recovery and event-loss behaviour."
      ],
      "repository": "https://github.com/Lekhya159/AETHER",
      "metrics": [
        {"label": "Events processed in 30-minute soak", "value": "8.26M"},
        {"label": "Sustained accepted throughput", "value": "4,586.91/s"},
        {"label": "Reported event error rate", "value": "0%", "qualifier": "30-minute soak"}
      ],
      "case_study": {
        "problem": "Build an event-processing pipeline that can accept sustained traffic, distribute work across storage shards and recover from selected component failures while making delivery and operational behaviour observable.",
        "architecture": [
          "FastAPI provides the event-ingestion interface, with gRPC used for internal service communication.",
          "Kafka transports events to partition-aware workers.",
          "A 64-virtual-partition routing scheme maps events to configured PostgreSQL shards.",
          "PostgreSQL stores processed events, while event_id-based idempotency prevents duplicate deliveries from becoming duplicate stored records.",
          "Redis supports cache-aside reads; retries, backoff, circuit breakers and dead-letter handling address selected failure paths."
        ],
        "engineering_decisions": [
          "Use partition-aware routing to make the event-to-storage path explicit and distribute work across configured shards.",
          "Design for at-least-once delivery and idempotent writes rather than claiming exactly-once processing.",
          "Bound in-flight work and apply retry/backoff and circuit-breaker behaviour to reduce uncontrolled pressure during failures.",
          "Validate the system with soak, concurrency and fault-injection runs, and preserve failed test outcomes rather than reporting only successful scenarios."
        ],
        "evidence": [
          "The documented 30-minute soak recorded 8,257,300 events accepted and processed, with 4,586.91 events/s sustained accepted throughput and a reported 0% event error rate.",
          "The same soak recorded 0 rejected requests, 0 failed requests, a 37.12-second drain and a final Kafka consumer-group lag of 0.",
          "The five-minute run recorded 1,334,800 events at 4,446.32 events/s, with a reported 0% event error rate.",
          "Seven documented fault-injection scenarios covered worker crash, ingestion outage, duplicate delivery, overload, database latency, Kafka restart and database outage; the reports recorded no event loss in those scenarios.",
          "Concurrency levels 8, 16 and 32 passed the recorded test, while concurrency 64 failed with an 84.109% event error rate and 28,385 failed requests."
        ],
        "limitations": [
          "The concurrency-64 failure is a documented capacity boundary; the full concurrency suite was marked FAILED.",
          "The experiments are local test results, not independent physical replication or production-scale guarantees.",
          "The documented setup uses Kafka replication factor 1 and two logical PostgreSQL databases on the same server; it does not demonstrate physical database replication, TLS, a load balancer or dynamic service discovery.",
          "The system uses at-least-once delivery with idempotent writes, not an exactly-once delivery guarantee."
        ]
      }
    }
  ]
} as const;

export const FAQ_ANSWERS: Record<string, string> = {
  "What am I studying?": "I am pursuing Data Science and Engineering at National Institute of Technology, Jalandhar. I completed my B.Tech in Computer Science and Engineering at JNTU Anantapur.",
  "Which programming languages do I use?": "My programming toolkit includes Python, C, C++, R and SQL.",
  "What tools do I use for data science and machine learning?": "My toolkit includes NumPy, Pandas, Matplotlib, Seaborn, Jupyter, scikit-learn, TensorFlow, Keras and PyTorch."
};

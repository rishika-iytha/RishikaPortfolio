import { ResumeData } from "./types";

export const RESUME_DATA: ResumeData = {
  name: "Rishika Iytha Sridhar",
  email: "iytha.rishika@gmail.com",
  linkedin: "linkedin.com/in/rishika-iytha",
  github: "github.com/rishika-iytha",
  phone: "+1 404-428-0913",
  location: "Pittsburgh, PA",
  education: [
    {
      degree: "Master of Science in Biomedical Engineering",
      institution: "Georgia Institute of Technology",
      location: "Atlanta, USA",
      period: "August 2022 - May 2024",
      cgpa: "3.8/4.0",
      coursework: ["Statistical Machine Learning", "Computer Vision", "Digital/Medical Image Processing", "Medical Robotics"]
    },
    {
      degree: "Bachelor of Engineering in Medical Electronics (BME)",
      institution: "B.M.S College of Engineering",
      location: "Bengaluru, India",
      period: "August 2018 - July 2022",
      cgpa: "9.38/10",
      coursework: ["Signal Processing", "Clinical Data Analysis", "Physics of Medical Imaging", "Medical Image Processing"]
    }
  ],
  skills: [
    {
      category: "Programming Languages",
      skills: ["Python", "C", "HTML", "C#"]
    },
    {
      category: "Software Skills",
      skills: ["Matlab", "OpenCV", "PyTorch", "Keras", "Machine Learning", "SQL", "AWS", "NLP", "Generative AI (RAG, CrewAI)"]
    },
    {
      category: "Hardware Skills",
      skills: ["Arduino", "RaspberryPi"]
    }
  ],
  experience: [
    {
      role: "Data Scientist",
      company: "Smith & Nephew",
      location: "Pittsburgh, Pennsylvania",
      period: "June 2024 - Present",
      highlights: [
        "Architected an end-to-end surgical AI suite in PyTorch, leveraging Multihead Attention mechanisms and pre-trained landmarking models to automate 3D anatomical registration.",
        "Architected a multi-agent orchestration framework utilizing crewAI to automate high-complexity knee surgical planning.",
        "Designed a hybrid DL architecture for 3D bone model reconstruction from Biplanar X-rays and built a custom FusionNet for MRI-to-X-ray registration.",
        "Streamlined model delivery by containerizing deep learning pipelines and developing robust RESTful APIs via Flask."
      ],
      technologies: ["PyTorch", "crewAI", "ITK", "Flask", "RESTful APIs", "Multihead Attention"]
    },
    {
      role: "Graduate Research Assistant",
      company: "Kamaleswaran Lab, Emory University",
      location: "Atlanta, Georgia",
      period: "August 2022 - May 2024",
      highlights: [
        "Enhanced the Segment Anything Model (SAM) by integrating spatial attention layers, achieving a 0.90 Dice score for automated lung segmentation.",
        "Pioneered an HIV risk assessment ML model for high-likelihood patient identification."
      ],
      technologies: ["SAM", "Spatial Attention", "ML", "Predictive Modeling"]
    },
    {
      role: "Artificial Intelligence Data Science Intern",
      company: "Smith & Nephew",
      location: "Pittsburgh, Pennsylvania",
      period: "May 2023 - August 2023",
      highlights: [
        "Developed risk classification ML models for Pressure Injuries (XGBoost, Catboost), achieving an AUC of 0.92.",
        "Built and optimized an anatomy-driven CNN for Leg X-ray classification, achieving an AUC of 0.85."
      ],
      technologies: ["XGBoost", "Catboost", "CNN", "AWS", "ML Modeling"]
    },
    {
      role: "Machine Learning Intern",
      company: "Niramai Health Analytics",
      location: "Bengaluru, India",
      period: "March 2022 - July 2022",
      highlights: [
        "Engineered a C#-compatible inference pipeline for ResNet50 using ONNX for real-time breast cancer screening."
      ],
      technologies: ["C#", "ResNet50", "ONNX", "Model Optimization"]
    },
    {
      role: "Research and Development Intern",
      company: "Aarnaq MedTech, Indian Institute of Science",
      location: "Bengaluru, India",
      period: "March 2022 - July 2022",
      highlights: [
        "Spearheaded a cross-functional team in the end-to-end development of a DenseNet-based deep learning model for Diabetic Retinopathy detection (94% accuracy)."
      ],
      technologies: ["DenseNet", "Deep Learning", "Medical Imaging", "R&D"]
    }
  ],
  projects: [
    {
      title: "LinkedIn Agent",
      description: "Autonomous agent hosted on Hugging Face for LinkedIn automation and insights.",
      highlights: [
        "Built using OpenAI Agent Framework and hosted on Hugging Face Spaces.",
        "Automates profile analysis and engagement strategies."
      ],
      link: "https://huggingface.co/spaces/RishikaIS/rish_career_convo"
    },
    {
      title: "Multi-Agent Orchestration",
      description: "Autonomous agents for career support and travel planning.",
      highlights: [
        "Designed a Career Agent on Hugging Face using OpenAI Agent Framework with custom tool-calling.",
        "Orchestrated a multi-agent 'crew' using CrewAI for automated end-to-end travel planning."
      ]
    },
    {
      title: "Semantic Brain Tissue Classification",
      description: "Classifying intricate brain structures using advanced feature extraction.",
      highlights: [
        "Employed ML algorithms to classify Background, Blood vessel, and Cell with an AUC of 0.9."
      ]
    },
    {
      title: "Custom Hybrid Semi-supervised Framework",
      description: "Hybrid learning pipeline combining unsupervised clustering with semi-supervised techniques.",
      highlights: [
        "Achieved a peak F1-score of 0.964 using K-Means, DBSCAN, and GMM.",
        "Validated model robustness using Silhouette and Completeness metrics."
      ]
    },
    {
      title: "Hemorrhage Detection in CT Images",
      description: "Systematic evaluation of pre-processing and classification for hemorrhage detection.",
      highlights: [
        "Deployed CNN and ResNet50 models achieving an F1 score of 0.91."
      ]
    }
  ],
  publications: [
    {
      title: "Lung segment anything model (LuSAM)",
      description: "A decoupled prompt-integrated framework for automated lung segmentation on chest x-Ray images.",
      link: "https://iopscience.iop.org/article/10.1088/2057-1976/ad4f8f/meta"
    },
    {
      title: "Clinicians’ Perceptions and Potential Applications of Robotics for Task Automation in Critical Care",
      description: "Qualitative study exploring ICU clinicians' perceptions of robotic technology.",
      link: "https://www.jmir.org/2025/1/e62957"
    }
  ]
};

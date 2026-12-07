/** Shared site content — edit copy here to update multiple pages. */

export const services = [
  {
    id: 'image',
    icon: 'bounding-box',
    title: 'Image Annotation',
    short: 'Precise labeling for computer vision — bounding boxes, polygons, segmentation, keypoints and landmarks.',
    href: '/services#image',
    tags: ['Bounding Box', 'Segmentation', 'Keypoints'],
    details: [
      'Bounding Box Annotation',
      'Polygon Annotation',
      'Semantic Segmentation',
      'Instance Segmentation',
      'Keypoint Annotation',
      'Landmark Annotation',
    ],
    useCases: ['Object detection', 'Autonomous vehicles', 'Medical imaging', 'Retail shelf analytics', 'Facial landmark models'],
    description:
      'We deliver pixel-accurate image annotations for computer vision pipelines — from bounding boxes and polygons to semantic and instance segmentation, keypoints, and facial or anatomical landmarks. Every batch is reviewed against your annotation guidelines before delivery.',
  },
  {
    id: 'video',
    icon: 'video',
    title: 'Video Annotation',
    short: 'Frame-accurate video labeling: object tracking, action recognition, event detection and temporal segmentation.',
    href: '/services#video',
    tags: ['Tracking', 'Frame-by-Frame', 'Events'],
    details: [
      'Object Tracking',
      'Frame-by-Frame Annotation',
      'Action Recognition',
      'Event Detection',
    ],
    useCases: ['Activity recognition', 'Sports analytics', 'Surveillance AI', 'Autonomous driving perception'],
    description:
      'Video models need temporal consistency. Our annotators track objects across frames, label actions and events, and maintain identity through occlusion — producing clean sequences ready for tracking, action recognition, and video understanding models.',
  },
  {
    id: 'audio',
    icon: 'mic',
    title: 'Audio Annotation',
    short: 'Speech transcription, speaker diarization, emotion classification and audio event labeling.',
    href: '/services#audio',
    tags: ['Transcription', 'Diarization', 'Events'],
    details: [
      'Speech Transcription',
      'Speaker Diarization',
      'Emotion and Tone Classification',
      'Audio Event Labeling',
    ],
    useCases: ['Voice assistants', 'Call center analytics', 'Meeting intelligence', 'Smart devices'],
    description:
      'From verbatim transcription to speaker diarization and acoustic event tagging, we prepare audio datasets that power speech recognition, conversational AI, and audio classification systems — in any language or dialect you require.',
  },
  {
    id: 'text',
    icon: 'file-text',
    title: 'Text Annotation',
    short: 'NER, sentiment analysis, intent classification and text categorization for NLP and LLM applications.',
    href: '/services#text',
    tags: ['NER', 'Sentiment', 'Intent'],
    details: [
      'Named Entity Recognition',
      'Sentiment Analysis',
      'Intent Classification',
      'Text Categorization',
    ],
    useCases: ['Chatbots and LLMs', 'Search relevance', 'Content moderation', 'Document processing'],
    description:
      'High-quality text annotation is the backbone of NLP. We label entities, sentiments, intents, and categories with consistent guidelines — including preference data and rubric-based scoring for LLM evaluation and fine-tuning.',
  },
  {
    id: 'lidar',
    icon: 'cube',
    title: 'LiDAR & 3D Annotation',
    short: '3D bounding boxes, point cloud segmentation and object classification for autonomous systems.',
    href: '/services#lidar',
    tags: ['3D Boxes', 'Point Cloud', 'Classification'],
    details: [
      '3D Bounding Boxes',
      'Point Cloud Segmentation',
      'Object Classification',
    ],
    useCases: ['Autonomous vehicles', 'Robotics navigation', 'Smart city sensing', 'Drone mapping'],
    description:
      'Our 3D annotation specialists work in industry-standard point cloud tools to produce precise 3D bounding boxes, segmented point clouds, and classified objects — the foundation for reliable perception in autonomous and robotic systems.',
  },
  {
    id: 'evaluation',
    icon: 'clipboard-check',
    title: 'AI Model Evaluation',
    short: 'Human evaluation of AI agents, model responses, and data quality for safer, better models.',
    href: '/services#evaluation',
    tags: ['Agent Eval', 'Response Scoring', 'QA'],
    details: [
      'AI Agent Evaluation',
      'Model Response Evaluation',
      'Data Validation',
      'Quality Assessment',
    ],
    useCases: ['LLM benchmarking', 'Agentic workflow testing', 'RLHF data', 'Model safety audits'],
    description:
      'As models grow more complex, evaluation becomes the bottleneck. Our expert reviewers score model outputs against your rubrics — covering factuality, helpfulness, safety, and instruction-following — to produce reliable evaluation datasets and quality reports.',
  },
];

export const industries = [
  {
    id: 'automotive',
    icon: 'car',
    title: 'Automotive & Autonomous Driving',
    challenge:
      'Autonomous vehicles must perceive the world with near-perfect reliability. Edge cases — unusual lighting, occluded pedestrians, erratic traffic — are rare in raw data but critical for safety.',
    solution:
      'We annotate multi-sensor datasets (camera, LiDAR, radar) with 3D bounding boxes, lane markings, and drivable-area segmentation, plus frame-accurate event labels for rare scenarios.',
    applications: ['3D object detection', 'Lane segmentation', 'Behavior prediction', 'Sensor fusion training'],
  },
  {
    id: 'healthcare',
    icon: 'heart-pulse',
    title: 'Healthcare & Medical AI',
    challenge:
      'Medical AI demands expert-level precision. Models trained on noisy or inconsistent annotations risk misdiagnosis — and regulatory scrutiny.',
    solution:
      'Our annotation teams support radiology imaging, pathology slides, clinical notes, and medical audio with specialist-reviewed labeling and multi-pass quality checks.',
    applications: ['Medical image segmentation', 'Clinical NER', 'Radiology reports', 'Patient audio analysis'],
  },
  {
    id: 'retail',
    icon: 'shopping-cart',
    title: 'Retail & E-commerce',
    challenge:
      'Visual search, inventory intelligence, and personalized recommendations all depend on clean, large-scale product and shelf data.',
    solution:
      'We label product images, packaging, shelf layouts, and customer reviews at catalog scale — with consistent attribute taxonomies your models can trust.',
    applications: ['Product recognition', 'Shelf auditing', 'Review sentiment', 'Visual search indexing'],
  },
  {
    id: 'robotics',
    icon: 'bot',
    title: 'Robotics & Automation',
    challenge:
      'Robots learn by demonstration and perception. Manipulation, grasping, and navigation tasks require dense, temporally consistent annotations.',
    solution:
      'We produce hand-keypoint, object-pose, and point-cloud annotations for manipulation datasets, plus task-level labels for imitation learning pipelines.',
    applications: ['Grasp pose estimation', 'Hand tracking', 'Navigation mapping', 'Manipulation learning'],
  },
  {
    id: 'agriculture',
    icon: 'sprout',
    title: 'Agriculture Technology',
    challenge:
      'Precision agriculture depends on detecting crop stress, pests, and yield signals — often from aerial imagery captured across vast, varied fields.',
    solution:
      'We annotate drone and satellite imagery for crop/weed segmentation, disease detection, and fruit counting — keeping label consistency across seasons and geographies.',
    applications: ['Crop segmentation', 'Disease detection', 'Yield estimation', 'Weed mapping'],
  },
  {
    id: 'enterprise',
    icon: 'cpu',
    title: 'Enterprise AI & Machine Learning',
    challenge:
      'Enterprise AI teams need diverse, high-quality training data across modalities — delivered securely, on schedule, and at scale.',
    solution:
      'From document intelligence to internal knowledge-base labeling and model evaluation, we provide dedicated annotation pods, custom tooling integrations, and SLA-backed delivery.',
    applications: ['Document AI', 'Knowledge bases', 'Internal copilots', 'Model evaluation'],
  },
];

export const workflow = [
  {
    step: '01',
    icon: 'search',
    title: 'Requirement Understanding',
    text: 'We analyze your data, model goals, and edge cases to design annotation guidelines and a delivery plan.',
  },
  {
    step: '02',
    icon: 'database',
    title: 'Data Collection & Preparation',
    text: 'We ingest, format, and normalize your datasets — or source additional data through our partner network.',
  },
  {
    step: '03',
    icon: 'pen',
    title: 'Annotation Execution',
    text: 'Trained annotators label your data in professional tools, guided by versioned guidelines and calibrated on gold-standard sets.',
  },
  {
    step: '04',
    icon: 'shield-check',
    title: 'Quality Assurance',
    text: 'Multi-tier review — automated checks, senior reviewer audits, and inter-annotator agreement scoring.',
  },
  {
    step: '05',
    icon: 'package',
    title: 'Final Dataset Delivery',
    text: 'You receive clean, validated datasets in your preferred format — with QA reports and full traceability.',
  },
];

export const values = [
  { icon: 'gem', title: 'Quality-First Approach', text: 'Every label passes defined quality gates before it reaches you. Accuracy is a process, not a promise.' },
  { icon: 'users', title: 'Scalable Workforce', text: 'A managed, trainable annotation workforce that scales from pilot batches to millions of labels.' },
  { icon: 'target', title: 'Data Accuracy', text: 'Guideline-driven labeling, gold-standard calibration, and inter-annotator agreement checks keep accuracy consistently high.' },
  { icon: 'calendar', title: 'Flexible Engagement', text: 'Project-based, retainer, or dedicated-team models — structured around your roadmap and budget.' },
  { icon: 'clock', title: 'Reliable Delivery', text: 'Milestone-based planning, transparent progress reporting, and predictable throughput at every stage.' },
  { icon: 'cpu', title: 'Human-in-the-Loop Expertise', text: 'Human judgment where it matters — edge cases, ambiguity, and safety-critical labels — augmented by smart tooling.' },
];

export const jobs = [
  { title: 'Data Annotator', type: 'Full-time / Contract', location: 'Remote', exp: 'Fresher – 1 yr', category: 'annotation' },
  { title: 'Image Annotation Specialist', type: 'Full-time', location: 'Remote / Hybrid', exp: '1 – 3 yrs', category: 'annotation' },
  { title: 'Video Annotation Specialist', type: 'Contract', location: 'Remote', exp: '1 – 3 yrs', category: 'annotation' },
  { title: 'Audio Annotation Specialist', type: 'Contract', location: 'Remote', exp: '0 – 2 yrs', category: 'annotation' },
  { title: 'Quality Analyst', type: 'Full-time', location: 'Remote / Hybrid', exp: '2 – 4 yrs', category: 'quality' },
  { title: 'AI Data Operations Associate', type: 'Full-time', location: 'Hybrid', exp: '0 – 2 yrs', category: 'operations' },
  { title: 'Project Coordinator', type: 'Full-time', location: 'Hybrid', exp: '2 – 5 yrs', category: 'operations' },
];

export const jobCategories = [
  { key: 'annotation', label: 'Annotation Roles' },
  { key: 'quality', label: 'Quality & Review' },
  { key: 'operations', label: 'Operations' },
];

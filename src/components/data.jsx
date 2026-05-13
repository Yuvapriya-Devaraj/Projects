const projects = [

  {
    id: "id1",

    title: "MedAgent - AI Clinical Assistant",

    overview:
      "AI-powered clinical assistant using Hybrid RAG, BioBERT, temporal risk prediction, and proactive healthcare intervention.",

    architecture: [

      "Frontend built using Flutter for cross-platform mobile interaction.",

      "FastAPI acts as the API gateway handling routing and authentication.",

      "Hybrid RAG pipeline combines dense FAISS retrieval with sparse BM25 retrieval.",

      "BioBERT performs medical entity extraction and intent classification.",

      "Redis stores temporary conversational memory.",

      "PostgreSQL stores patient records and audit logs.",

      "Bi-GRU model predicts temporal health risks.",

      "Celery background workers trigger proactive intervention alerts."
    ],

    workflow: [

      "User submits symptoms or healthcare query.",

      "FastAPI receives and validates request.",

      "Intent classification identifies query category.",

      "BioBERT extracts medical entities.",

      "Hybrid RAG retrieves relevant medical context.",

      "FHIR summarization organizes patient history.",

      "Bi-GRU predicts future health risks.",

      "Prompt builder constructs context-aware prompt.",

      "Llama 3.1 generates final response.",

      "Safety layer filters hallucinations and unsafe outputs."
    ],
    keyFeatures: [

  {
    title: "Hybrid RAG Retrieval",

    desc:
      "Combines dense FAISS retrieval and sparse BM25 retrieval to improve medical information accuracy and contextual understanding."
  },

  {
    title: "Medical NLP with BioBERT",

    desc:
      "Uses BioBERT for clinical entity extraction, healthcare terminology understanding, and intent classification."
  },

  {
    title: "Temporal Risk Prediction",

    desc:
      "Bi-GRU model analyzes patient history over time to predict potential future health risks."
  },

  {
    title: "Proactive Healthcare Alerts",

    desc:
      "Automatically triggers intervention alerts and recommendations using Celery background workers."
  },

  {
    title: "Context-Aware Conversations",

    desc:
      "Redis-based conversational memory enables continuity and personalized healthcare interaction."
  },

  {
    title: "Safety & Hallucination Filtering",

    desc:
      "Response validation layer reduces unsafe medical responses and improves reliability."
  }

],

    technologies: [
      {
  name: "FastAPI",

  what:
    "FastAPI is a modern Python backend framework used for building high-performance APIs. It supports asynchronous programming and automatic API documentation.",

  where:
    "FastAPI is commonly used in AI systems, machine learning APIs, microservices, and real-time backend applications.",

  why:
    "FastAPI was used in MedAgent as the API gateway to handle user requests, connect AI models, manage routing, and provide fast response times for healthcare queries."
},
      {
  name: "PyTorch",

  what:
    "PyTorch is a deep learning framework developed by Meta for building neural networks and AI models.",

  where:
    "PyTorch is widely used in NLP, computer vision, recommendation systems, and AI research.",

  why:
    "PyTorch was used to implement BioBERT and Bi-GRU models for medical entity extraction, intent classification, and temporal risk prediction."
},
     {
  name: "FAISS",

  what:
    "FAISS is a vector similarity search library developed by Meta for efficient semantic retrieval.",

  where:
    "FAISS is commonly used in Retrieval-Augmented Generation systems, semantic search engines, recommendation systems, and chatbot retrieval pipelines.",

  why:
    "FAISS was used in MedAgent to retrieve semantically relevant medical knowledge from vector embeddings during the Hybrid RAG retrieval process."
},
      {
  name: "Redis",

  what:
    "Redis is an in-memory key-value database designed for ultra-fast data access and caching.",

  where:
    "Redis is used in caching systems, session management, real-time analytics, queues, and conversational memory storage.",

  why:
    "Redis was used to temporarily store conversational context and session memory, allowing MedAgent to maintain continuity in patient interactions."
},
      {
  name: "PostgreSQL",

  what:
    "PostgreSQL is a powerful open-source relational database system used for structured and reliable data storage.",

  where:
    "PostgreSQL is commonly used in enterprise applications, healthcare systems, financial systems, and analytics platforms.",

  why:
    "PostgreSQL was used to securely store patient records, audit logs, healthcare history, and structured clinical data."
},
      {
  name: "Flutter",

  what:
    "Flutter is Google's cross-platform UI framework used for building mobile, web, and desktop applications from a single codebase.",

  where:
    "Flutter is widely used in mobile app development for Android and iOS applications.",

  why:
    "Flutter was used to create a responsive and cross-platform frontend interface for patient interaction and healthcare monitoring."
},
      {
  name: "BioBERT",

  what:
    "BioBERT is a biomedical language model built on top of BERT and trained on medical and scientific text.",

  where:
    "BioBERT is used in medical NLP tasks such as entity recognition, question answering, clinical summarization, and diagnosis support.",

  why:
    "BioBERT was used to extract medical entities, understand healthcare terminology, and improve intent classification accuracy."
},
      {
  name: "Celery",

  what:
    "Celery is a distributed task queue system used for asynchronous and background processing.",

  where:
    "Celery is commonly used in backend systems for scheduled jobs, email notifications, AI processing pipelines, and background tasks.",

  why:
    "Celery was used to run proactive healthcare interventions and background alert generation without blocking the main application."
},
      {
  name: "Llama 3.1",

  what:
    "Llama 3.1 is a large language model developed by Meta for advanced natural language understanding and generation.",

  where:
    "Llama models are used in AI assistants, chatbots, summarization systems, reasoning engines, and conversational AI applications.",

  why:
    "Llama 3.1 was used as the primary response generation model to provide intelligent, context-aware medical assistance."
},
    ],
    challenges: [

  {
    title: "Reducing AI Hallucinations",

    problem:
      "The language model sometimes generated medically incorrect or unsupported responses.",

    solution:
      "Implemented retrieval grounding, confidence filtering, and medical-source validation to improve response reliability."
  },

  {
    title: "Handling Complex Medical Terminology",

    problem:
      "General NLP models struggled to accurately understand clinical language and biomedical entities.",

    solution:
      "Integrated BioBERT to improve medical entity extraction and domain-specific language understanding."
  },

  {
    title: "Improving Retrieval Accuracy",

    problem:
      "Dense retrieval alone missed important keyword-based clinical information.",

    solution:
      "Used Hybrid RAG by combining FAISS semantic retrieval with BM25 sparse retrieval."
  },

  {
    title: "Maintaining Conversational Context",

    problem:
      "The system lost continuity during multi-turn healthcare conversations.",

    solution:
      "Redis-based conversational memory was added to temporarily store user interaction history."
  },

  {
    title: "Managing Background Processing",

    problem:
      "Risk analysis and intervention tasks slowed down the main API response.",

    solution:
      "Celery workers were used for asynchronous background task execution."
  }

],
results: [

  {
    title: "Improved Retrieval Accuracy",

    desc:
      "Hybrid RAG significantly improved retrieval relevance by combining semantic and keyword-based search methods."
  },

  {
    title: "Better Medical Understanding",

    desc:
      "BioBERT improved medical entity extraction and clinical terminology understanding compared to generic NLP models."
  },

  {
    title: "Reduced Unsafe Responses",

    desc:
      "Safety filtering and retrieval grounding helped reduce hallucinated medical outputs."
  },

  {
    title: "Faster API Performance",

    desc:
      "FastAPI asynchronous handling improved response speed for AI inference requests."
  },

  {
    title: "Improved User Interaction",

    desc:
      "Redis conversational memory enabled smoother multi-turn healthcare conversations."
  },

  {
    title: "Scalable AI Architecture",

    desc:
      "The modular architecture supports future scalability, additional AI models, and distributed deployment."
  }

],

    interviewQuestions: [

      {
        q:
          "What problem does MedAgent solve?",

        a:
          "MedAgent solves the problem of delayed and inefficient healthcare assistance by providing an AI-powered clinical assistant capable of symptom analysis, medical information retrieval, risk prediction, and proactive healthcare intervention."
      },

      {
        q:
          "Why did you choose healthcare as your domain?",

        a:
          "Healthcare systems generate large amounts of clinical data, but accessing meaningful insights quickly is difficult. I wanted to build a system that combines AI and healthcare to improve accessibility, early risk detection, and intelligent clinical support."
      },

      {
        q:
          "What makes MedAgent different from a normal chatbot?",

        a:
          ["Unlike normal chatbots, MedAgent uses:","Hybrid RAG retrieval","BioBERT medical NLP","temporal risk prediction","safety filtering","clinical context grounding","This makes responses more accurate and medically relevant."]
      },

      {
        q:
          "Explain the architecture of your project.",

        a:
          ["The system follows a layered AI architecture:","Flutter frontend for user interaction","FastAPI backend for API handling","Hybrid RAG retrieval pipeline","BioBERT for medical NLP","Bi-GRU for risk prediction","Redis for session memory","PostgreSQL for persistent storage","Llama 3.1 for response generation"]
      },
      
      {
        q:"Why did you use FastAPI instead of Flask?",

        a:["FastAPI provides: asynchronous request handling","higher performance","automatic API documentation","better scalability for ML systems","These features make it more suitable for AI-powered backend systems."]
      },

      {
        q:"Why did you choose PostgreSQL?",

        a:"PostgreSQL provides reliable relational storage, ACID compliance, and strong support for structured healthcare data such as patient records and audit logs."
      },

      {
        q:"What is RAG?",

        a:"RAG stands for Retrieval-Augmented Generation. It combines information retrieval with large language models. Instead of generating responses only from model memory, the system retrieves relevant external knowledge and uses it during response generation."
      },

      {
        q:"Why did you use Hybrid RAG?",

        a:"Hybrid RAG combines: 1)dense semantic retrieval (FAISS) 2)sparse keyword retrieval (BM25) This improves retrieval accuracy for medical terminology and clinical queries."
      },

      {
        q:"What is FAISS and why did you use it?",

        a:"FAISS is a vector similarity search library developed by Meta. It enables efficient semantic search over embedding vectors and was used for retrieving relevant medical knowledge during RAG processing."
      },

      {
        q:"How did you reduce hallucinations?",

        a:["retrieval grounding","confidence filtering","medical knowledge validation","safety layers","clinically relevant context injection"]
      },

      {
        q:"What is BioBERT?",

        a:"BioBERT is a biomedical NLP model trained on medical and scientific text. It improves understanding of clinical terminology and was used for medical entity extraction and intent classification."
      },

      {
        q:"What NLP tasks were performed?",

        a:["intent classification","entity extraction","symptom understanding","contextual response generation","medical terminology recognition"]
      },

      {
        q:"Why did you use Bi-GRU?",

        a:"Bi-GRU captures temporal dependencies in sequential healthcare data and was used for predicting future health risks from patient history."
      },

      {
        q:"What is temporal risk prediction?",

        a:"Temporal risk prediction analyzes historical patient patterns over time to predict possible future health risks before critical conditions occur."
      },

      {
        q:"Why was Redis used?",

        a:"Redis was used for storing temporary conversational memory and session context with very low latency."
      },

      {
        q:"What role does Celery play?",

        a:"Celery handles asynchronous background tasks such as proactive healthcare alerts and scheduled interventions without blocking the main application flow."
      },

      {
        q:"How does the complete workflow operate?",

        a:["User submits healthcare query",
"FastAPI processes request",
"Intent classification is performed",
"BioBERT extracts medical entities",
"Hybrid RAG retrieves medical context",
"Risk prediction runs",
"Prompt is constructed",
"Llama 3.1 generates response",
"Safety layer validates output",
"Final response is returned"]
      },

      {
        q:"How would you scale this system?",

        a:["containerization","microservices","distributed vector databases","GPU inference servers","load balancing","Kubernetes orchestration"]
      },

      {
        q:"How did you handle healthcare data security?",

        a:["Healthcare data security was improved using:","secure APIs","access control","audit logging","encrypted communication","controlled session management"]
      },

      {
        q:"How do you ensure response safety?",

        a:["Safety is ensured using:","retrieval grounding","medical-source validation","hallucination filtering","confidence scoring","restricted response generation"]
      },

      {
        q:"What was your biggest challenge?",

        a:"The biggest challenge was reducing hallucinations while maintaining medically meaningful responses in complex healthcare queries."
      },

      {
        q:"What did you personally implement?",

        a:["I worked on:","system integration","backend API design","retrieval pipeline integration","workflow structuring","AI component orchestration","frontend-backend connectivity"]
      },

      {
        q:"What future improvements can be added?",

        a:["Future improvements include:","multilingual clinical support","voice interaction","EHR integration","real-time wearable monitoring","doctor collaboration systems"]
      },

      {
        q:"What did you learn from this project?",

        a:["This project helped me understand:","AI system architecture","RAG pipelines","NLP workflows","backend integration","scalable healthcare AI design","real-world AI deployment challenges"]
      }

    ]
  },
  {
    id: "id2",

    title: "Real-Time Chat Application",

    overview:
      "A full-stack real-time communication platform supporting instant messaging, media sharing, JWT authentication, and persistent chat history using React, Node.js, MongoDB, Express, and Socket.IO.",

    architecture: [

      "React frontend provides a dynamic and responsive user interface for real-time communication.",

      "Express.js backend handles authentication APIs, friend management APIs, media upload APIs, and chat-related operations.",

      "Socket.IO enables bidirectional real-time communication between connected users.",

      "JWT middleware secures both REST APIs and socket connections through token verification.",

      "MongoDB stores user profiles, friend relationships, and room-based conversation documents.",

      "Conversation documents contain embedded message schemas for efficient chat retrieval.",

      "Multer handles media uploads including images, videos, PDFs, Word files, Excel files, and PowerPoint files.",

      "bcrypt securely hashes passwords before storing them inside the database.",

      "Dynamic room IDs are generated using sorted user identifiers to maintain consistent one-to-one chat rooms."
    ],

    workflow: [

      "User registers using username, user ID, and password.",

      "Password validation checks uppercase letters, lowercase letters, numbers, and special characters.",

      "bcrypt hashes the password before storing user information in MongoDB.",

      "User logs into the application using credentials.",

      "JWT token is generated after successful authentication.",

      "Frontend stores the token and sends it during socket connection.",

      "Socket middleware verifies the token before establishing real-time communication.",

      "Users join a private room generated using sorted user IDs.",

      "Messages are exchanged through Socket.IO events in real time.",

      "Messages are stored inside MongoDB conversation documents.",

      "Uploaded media files are processed through Multer and stored inside the uploads directory.",

      "File URLs are shared between users through real-time socket events."
    ],

    technologies: [

      {
        name: "React",

        what:
          "React is a frontend JavaScript library used for building dynamic user interfaces using reusable components.",

        where:
          "React is widely used in dashboards, social media platforms, chat applications, and modern web applications.",

        why:
          "React was used to build a responsive and interactive real-time chat interface with efficient UI rendering."
      },

      {
        name: "Node.js",

        what:
          "Node.js is a JavaScript runtime environment used for backend and server-side development.",

        where:
          "Node.js is commonly used in APIs, real-time systems, streaming services, and scalable backend applications.",

        why:
          "Node.js was used to manage backend APIs, socket communication, asynchronous event handling, and server-side operations."
      },

      {
        name: "Express.js",

        what:
          "Express.js is a lightweight Node.js framework used for building APIs and backend services.",

        where:
          "Express is commonly used in REST APIs, authentication systems, and full-stack web applications.",

        why:
          "Express.js was used to create authentication routes, chat APIs, media upload routes, and modular backend architecture."
      },

      {
        name: "MongoDB",

        what:
          "MongoDB is a NoSQL document database used for storing flexible and scalable application data.",

        where:
          "MongoDB is widely used in chat applications, social media platforms, analytics systems, and cloud-native applications.",

        why:
          "MongoDB was used to store user profiles, friend relationships, and room-based conversation documents with embedded message schemas."
      },

      {
        name: "Socket.IO",

        what:
          "Socket.IO is a real-time communication library that enables bidirectional communication between clients and servers.",

        where:
          "Socket.IO is used in chat applications, multiplayer games, live notifications, and collaborative systems.",

        why:
          "Socket.IO was used to implement instant real-time messaging and room-based communication between users."
      },

      {
        name: "JWT Authentication",

        what:
          "JWT is a token-based authentication mechanism used for securely verifying users.",

        where:
          "JWT is widely used in APIs, authentication systems, and scalable web applications.",

        why:
          "JWT was used to secure REST APIs and socket connections using token verification."
      },

      {
        name: "bcrypt",

        what:
          "bcrypt is a password hashing library used for secure password storage.",

        where:
          "bcrypt is commonly used in authentication systems and secure backend applications.",

        why:
          "bcrypt was used to hash user passwords before storing them inside MongoDB."
      },

      {
        name: "Multer",

        what:
          "Multer is a middleware used for handling multipart form-data and file uploads in Express applications.",

        where:
          "Multer is commonly used in media upload systems, cloud storage pipelines, and backend file management.",

        why:
          "Multer was used to process image, video, document, and media uploads inside the chat application."
      }

    ],

    keyFeatures: [

      {
        title: "Real-Time Messaging",

        desc:
          "Implemented instant bidirectional communication using Socket.IO event-driven architecture."
      },

      {
        title: "JWT Authentication",

        desc:
          "Secured REST APIs and socket connections using token-based authentication."
      },

      {
        title: "Room-Based Communication",

        desc:
          "Generated deterministic room IDs using sorted user identifiers for private one-to-one chats."
      },

      {
        title: "Persistent Chat History",

        desc:
          "MongoDB stores room-based conversations and embedded message history."
      },

      {
        title: "Media Sharing System",

        desc:
          "Users can upload and exchange images, videos, PDFs, and document files during conversations."
      },

      {
        title: "Friend Management",

        desc:
          "Implemented friend addition and retrieval system for chat interaction management."
      },

      {
        title: "Secure Password Storage",

        desc:
          "bcrypt hashing secures user credentials before database storage."
      },

      {
        title: "Modular Backend Architecture",

        desc:
          "Backend functionality was separated into routes, controllers, middleware, and models for maintainability and scalability."
      }

    ],

    challenges: [

      {
        title: "Maintaining Consistent Chat Rooms",

        problem:
          "Different room IDs could be generated depending on sender order.",

        solution:
          "Sorted user IDs before generating room identifiers to ensure deterministic room creation."
      },

      {
        title: "Securing Real-Time Communication",

        problem:
          "Unauthorized users should not establish socket connections.",

        solution:
          "JWT middleware validation was implemented before socket connection establishment."
      },

      {
        title: "Handling Secure Password Storage",

        problem:
          "Storing plain text passwords would create security vulnerabilities.",

        solution:
          "bcrypt hashing was used to securely hash passwords before database storage."
      },

      {
        title: "Managing Media Uploads",

        problem:
          "The application required secure handling of uploaded files and media.",

        solution:
          "Multer middleware was used with MIME-type validation and upload size restrictions."
      },

      {
        title: "Persistent Conversation Storage",

        problem:
          "Messages needed to remain accessible after reconnecting to the application.",

        solution:
          "MongoDB conversation documents were used to store embedded message history."
      },

      {
        title: "Maintaining Scalable Backend Structure",

        problem:
          "Backend logic became difficult to manage as the application expanded.",

        solution:
          "The backend was organized using modular route, controller, middleware, and model separation."
      }

    ],

    results: [

      {
        title: "Instant Real-Time Communication",

        desc:
          "Socket.IO enabled low-latency message delivery between connected users."
      },

      {
        title: "Secure Authentication Workflow",

        desc:
          "JWT authentication and bcrypt hashing improved application security."
      },

      {
        title: "Reliable Conversation Persistence",

        desc:
          "MongoDB enabled long-term storage and retrieval of chat history."
      },

      {
        title: "Efficient Media Sharing",

        desc:
          "Multer-based upload handling enabled support for multiple media formats."
      },

      {
        title: "Scalable Communication Architecture",

        desc:
          "Room-based socket communication improved private message routing efficiency."
      }

    ],
    interviewQuestions:[
      {
        q:"Explain your project architecture.",

        a:"The application follows a MERN stack architecture with real-time communication support. React was used for the frontend user interface, Express.js and Node.js handled backend APIs and server logic, MongoDB stored users and conversations, and Socket.IO enabled real-time messaging between users. JWT authentication secured both REST APIs and socket communication."
      },

      {
        q:"Why did you use Socket.IO instead of normal HTTP requests?",

        a:"HTTP follows a request-response model and is not suitable for continuous real-time communication. Socket.IO provides bidirectional communication between client and server, enabling instant message delivery with low latency and avoiding repeated polling requests."
      },

      {
        q:"How did real-time messaging work in your application?",

        a:"Users join private chat rooms generated using unique room IDs. Messages are emitted through Socket.IO events and instantly broadcasted to users inside the same room. Conversations are also stored in MongoDB for persistent chat history."
      },

      {
        q:"How did you generate unique chat room IDs?",

        a:"Both user IDs were converted to strings, sorted, and joined together to generate a deterministic room ID. This ensured both users always joined the same room regardless of sender order."
      },

      {
        q:"Why did you use JWT authentication?",

        a:"JWT provides stateless and scalable authentication. It reduces server-side session storage and works efficiently with both REST APIs and Socket.IO authentication."
      },

      {
        q:"How did authentication work in your application?",

        a:"Users register using credentials that are validated on the backend. Passwords are hashed using bcrypt before storing them in MongoDB. During login, JWT tokens are generated and sent to the frontend. The frontend sends the token during API requests and socket connection establishment, where middleware verifies the token."
      },

      {
        q:"Why did you use bcrypt?",

        a:"Passwords should never be stored in plain text. bcrypt securely hashes passwords with salting, improving security and protecting credentials even if the database is compromised."
      },

      {
        q:"How did you secure Socket.IO connections?",

        a:"JWT tokens were sent during socket handshake authentication. Socket middleware verified the token before allowing users to establish real-time communication. Invalid tokens were rejected."
      },

      {
        q:"Why did you use MongoDB?",

        a:"MongoDB provides flexible document-based storage which works well for chat applications. It efficiently stores user profiles, friend relationships, and conversation documents with embedded messages."
      },

      {
        q:"Why did you embed messages inside conversation documents?",

        a:"Embedding messages inside conversation documents simplified chat retrieval and reduced additional database queries. It was efficient for one-to-one chat systems."
      },

      {
        q:"How did media sharing work in your application?",

        a:"Frontend uploads files using multipart form-data requests. Multer processes uploaded files on the backend and stores them inside the uploads directory. The generated file URLs are shared between users through socket messages."
      },

      {
        q:"Why did you use Multer?",

        a:"Express.js does not natively support multipart file uploads. Multer simplifies file handling, supports custom storage configuration, MIME-type validation, and upload size restrictions."
      },

      {
        q:"How did you validate uploaded files?",

        a:"File MIME types were validated before upload. Unsupported file formats were rejected, upload size limits were enforced, and unique filenames were generated using timestamps to prevent collisions."
      },

      {
        q:"How did you handle duplicate users and duplicate friends?",

        a:"Unique constraints prevented duplicate user IDs. Before adding a friend, the backend checked whether the friend already existed in the user's friend list to avoid repeated entries."
      },

      {
        q:"Why did you separate routes, controllers, middleware, and models?",

        a:"The backend followed modular architecture for better maintainability and scalability. Routes handled endpoint definitions, controllers managed business logic, middleware handled authentication and validations, and models managed database structure."
      },

      {
        q:"What challenges did you face during development?",

        a:"Some major challenges included maintaining consistent room IDs, securing socket communication, handling media uploads safely, organizing scalable backend architecture, and designing efficient conversation storage."
      },

      {
        q:"How did you handle persistent chat history?",

        a:"Messages were stored inside MongoDB conversation documents. When users joined a chat room, previous messages were retrieved from the database and sent to the frontend."
      },

      {
        q:"What are the key features of your project?",

        a:"The project includes real-time messaging, JWT authentication, media sharing, room-based communication, persistent chat storage, secure password hashing, friend management, and modular backend architecture."
      },

      {
        q:"What improvements would you add in the future?",

        a:"Future improvements could include typing indicators, online/offline presence tracking, read receipts, group chats, cloud-based media storage, and end-to-end encryption."
      },

      {
        q:"Why is Socket.IO suitable for chat applications?",

        a:"Socket.IO supports low-latency bidirectional communication, event-based architecture, room-based messaging, and real-time synchronization, making it ideal for chat systems."
      }
    ]

  },

  {
  id: "id3",

  title: "Sentiment Analysis System",

  overview:
    "A machine learning-based sentiment analysis application that predicts whether airline-related tweets are positive, negative, or neutral using Natural Language Processing, TF-IDF vectorization, and supervised machine learning algorithms. The project also includes a Streamlit-based interactive frontend for real-time prediction.",

  architecture: [

    "Streamlit frontend provides an interactive interface for real-time sentiment prediction.",

    "Pandas loads and processes the airline tweet dataset.",

    "NLTK handles Natural Language Processing tasks such as stopword removal and lemmatization.",

    "TF-IDF vectorization converts textual data into numerical feature vectors.",

    "Naive Bayes and Logistic Regression models are trained for sentiment classification.",

    "Evaluation metrics such as accuracy score, classification report, and confusion matrix measure model performance.",

    "Joblib stores the trained Logistic Regression model and TF-IDF vectorizer for deployment and reuse."
  ],

  workflow: [

    "Dataset containing airline tweets is loaded using pandas.",

    "Text preprocessing removes URLs, punctuation, and unnecessary symbols.",

    "Stopwords are removed using NLTK stopword filtering.",

    "Lemmatization converts words into normalized root forms.",

    "TF-IDF vectorization transforms cleaned text into numerical vectors.",

    "Dataset is split into training and testing sets.",

    "Naive Bayes and Logistic Regression models are trained on processed data.",

    "Models are evaluated using accuracy score and classification reports.",

    "Confusion matrix visualizations are generated for performance analysis.",

    "The trained Logistic Regression model and TF-IDF vectorizer are saved using joblib.",

    "Streamlit frontend loads the saved model and vectorizer for real-time predictions.",

    "User-entered text is preprocessed, vectorized, and classified into positive, negative, or neutral sentiment."
  ],

  technologies: [

    {
      name: "Python",

      what:
        "Python is a high-level programming language widely used in machine learning, AI, and data science.",

      where:
        "Used in NLP systems, AI applications, analytics platforms, and automation systems.",

      why:
        "Python was used because of its strong ecosystem for machine learning and Natural Language Processing."
    },

    {
      name: "Streamlit",

      what:
        "Streamlit is a Python framework used for building interactive machine learning web applications.",

      where:
        "Used in AI dashboards, ML deployment systems, and data science applications.",

      why:
        "Streamlit was used to create a simple and interactive frontend for real-time sentiment prediction."
    },

    {
      name: "Pandas",

      what:
        "Pandas is a Python library used for data manipulation and analysis.",

      where:
        "Used in machine learning workflows, analytics systems, and preprocessing pipelines.",

      why:
        "Pandas was used to load, manage, and preprocess the airline tweet dataset."
    },

    {
      name: "NLTK",

      what:
        "NLTK is a Natural Language Processing library used for text preprocessing tasks.",

      where:
        "Used in chatbots, sentiment analysis systems, search engines, and NLP applications.",

      why:
        "NLTK was used for stopword removal and lemmatization during preprocessing."
    },

    {
      name: "TF-IDF Vectorizer",

      what:
        "TF-IDF is a feature extraction technique that converts text into weighted numerical vectors.",

      where:
        "Used in search engines, text classification systems, spam filtering, and NLP applications.",

      why:
        "TF-IDF was used to convert textual data into machine-readable numerical features."
    },

    {
      name: "Logistic Regression",

      what:
        "Logistic Regression is a supervised machine learning classification algorithm.",

      where:
        "Used in sentiment analysis, fraud detection, medical prediction, and classification systems.",

      why:
        "Logistic Regression produced better prediction accuracy and was selected as the final model."
    },

    {
      name: "Naive Bayes",

      what:
        "Naive Bayes is a probabilistic machine learning classification algorithm.",

      where:
        "Used in spam filtering, document classification, recommendation systems, and NLP tasks.",

      why:
        "Naive Bayes was implemented for comparison with Logistic Regression."
    },

    {
      name: "Joblib",

      what:
        "Joblib is a Python library used for saving and loading machine learning models.",

      where:
        "Used in ML deployment pipelines and production inference systems.",

      why:
        "Joblib was used to save the trained model and TF-IDF vectorizer for deployment."
    }

  ],

  keyFeatures: [

    {
      title: "Real-Time Sentiment Prediction",

      desc:
        "Users can input custom text and instantly receive sentiment predictions."
    },

    {
      title: "NLP-Based Text Preprocessing",

      desc:
        "Implemented stopword removal, URL cleaning, punctuation removal, and lemmatization."
    },

    {
      title: "TF-IDF Feature Extraction",

      desc:
        "Converted textual information into weighted numerical feature vectors."
    },

    {
      title: "Machine Learning Model Comparison",

      desc:
        "Compared Naive Bayes and Logistic Regression performance for sentiment classification."
    },

    {
      title: "Interactive Streamlit Frontend",

      desc:
        "Developed a lightweight and user-friendly interface for sentiment analysis."
    },

    {
      title: "Model Persistence",

      desc:
        "Saved trained models and vectorizers using joblib for deployment and reuse."
    },

    {
      title: "Performance Visualization",

      desc:
        "Generated confusion matrix heatmaps and sentiment distribution visualizations."
    }

  ],

  challenges: [

    {
      title: "Handling Noisy Text Data",

      problem:
        "Tweets contained URLs, punctuation, symbols, and inconsistent formatting.",

      solution:
        "Text preprocessing techniques cleaned and normalized the dataset before training."
    },

    {
      title: "Converting Text into Numerical Features",

      problem:
        "Machine learning algorithms cannot directly process raw text.",

      solution:
        "TF-IDF vectorization transformed textual data into numerical feature vectors."
    },

    {
      title: "Selecting the Best Model",

      problem:
        "Different machine learning algorithms produced different prediction performances.",

      solution:
        "Naive Bayes and Logistic Regression were evaluated using accuracy metrics and classification reports."
    },

    {
      title: "Building an Interactive Frontend",

      problem:
        "The project required a simple interface for user interaction and prediction.",

      solution:
        "Streamlit was used to build a lightweight interactive frontend."
    }

  ],

  results: [

    {
      title: "Successful Sentiment Classification",

      desc:
        "The system accurately predicted positive, negative, and neutral sentiments."
    },

    {
      title: "Improved Text Processing",

      desc:
        "NLP preprocessing improved feature quality and model prediction performance."
    },

    {
      title: "Efficient Real-Time Prediction",

      desc:
        "Saved models enabled fast sentiment prediction through the Streamlit interface."
    },

    {
      title: "Better Model Selection",

      desc:
        "Logistic Regression achieved better performance compared to Naive Bayes."
    }

  ],

  interviewQuestions:[
    {
      q:"What is sentiment analysis?",

      a:"Sentiment analysis is a Natural Language Processing technique used to identify the emotional tone of text such as positive, negative, or neutral sentiment."
    },

    {
      q:"Explain your project architecture.",

      a:"The project consists of a Streamlit frontend, NLP preprocessing pipeline, TF-IDF vectorization, and machine learning classification models. User input is processed, vectorized, and passed into a trained model for sentiment prediction."
    },

    {
      q:"Why did you use NLP in your project?",

      a:"NLP was required to preprocess and clean textual data before feeding it into machine learning models. It improved text quality and prediction accuracy."
    },

    {
      q:"Why is preprocessing important in sentiment analysis?",

      a:"Raw text contains noise such as punctuation, URLs, symbols, and unnecessary words. Preprocessing cleans and normalizes text to improve feature extraction and model performance."
    },

    {
      q:"What preprocessing techniques did you use?",

      a:["Lowercasing","URL removal","Punctuation removal","Stopword removal","Lemmatization"]
    },

    {
      q:"What is stopword removal?",

      a:"Stopword removal eliminates commonly used words such as “the”, “is”, and “and” that usually do not contribute significantly to sentiment prediction."
    },

    {
      q:"What is lemmatization?",

      a:"Lemmatization converts words into their root forms while preserving meaning. For example, “running” becomes “run”."
    },

    {
      q:"Why did you use TF-IDF?",

      a:"TF-IDF converts text into numerical vectors by assigning importance scores to words based on frequency and uniqueness. It helps machine learning models process textual data effectively."
    },

    {
      q:"What is the difference between TF and TF-IDF?",

      a:"TF counts word frequency within a document, while TF-IDF also considers how unique a word is across all documents, reducing the importance of common words."
    },

    {
      q:"Why can’t machine learning models process raw text directly?",

      a:"Machine learning algorithms require numerical input. Text must first be converted into numerical vectors using techniques like TF-IDF."
    },

    {
      q:"Which machine learning algorithms did you use?",

      a:"Naive Bayes, Logistic Regression"
    },

    {
      q:"Why did you compare multiple models?",

      a:"Different algorithms perform differently depending on the dataset. Comparing models helps identify the best-performing solution."
    },

    {
      q:"Why did you use Logistic Regression?",

      a:"Logistic Regression produced better accuracy and overall classification performance compared to Naive Bayes during evaluation."
    },

    {
      q:"What is Logistic Regression?",

      a:"Logistic Regression is a supervised machine learning classification algorithm used to predict categorical outcomes such as positive or negative sentiment."
    },

    {
      q:"What is Naive Bayes?",

      a:"Naive Bayes is a probabilistic machine learning algorithm based on Bayes’ theorem. It is commonly used for text classification tasks."
    },

    {
      q:"Why is Naive Bayes commonly used in NLP?",

      a:"Naive Bayes performs efficiently on high-dimensional text data and works well for document classification tasks."
    },

    {
      q:"What evaluation metrics did you use?",

      a:["Accuracy score","Classification report","Confusion matrix"]
    },

    {
      q:"What is a confusion matrix?",

      a:"A confusion matrix is a table used to evaluate classification performance by comparing actual labels with predicted labels."
    },

    {
      q:"What is accuracy score?",

      a:"Accuracy measures the percentage of correctly predicted samples among total predictions."
    },

    {
      q:"Why did you use Streamlit?",

      a:"Streamlit simplifies deployment of machine learning applications and allows rapid development of interactive web interfaces."
    },

    {
      q:"How does prediction happen in your application?",

      a:"User text is preprocessed, converted into TF-IDF vectors, passed into the trained model, and the predicted sentiment is displayed through Streamlit."
    },

    {
      q:"Why did you save the model using joblib?",

      a:"joblib allows trained machine learning models and vectorizers to be reused without retraining every time the application starts."
    },

    {
      q:"What dataset did you use?",

      a:"The project used an airline tweet sentiment dataset containing positive, negative, and neutral tweets."
    },

    {
      q:"What challenges did you face during development?",

      a:["Cleaning noisy text data","Converting text into numerical features","Selecting the best-performing model","Building a user-friendly frontend"]
    },

    {
      q:"How can the project be improved in the future?",

      a:["Future improvements could include:","Deep learning models","Transformer-based NLP models like BERT","Multilingual sentiment analysis","Real-time Twitter integration","Emotion detection beyond positive and negative sentiment"]
    }
  ]
}

];

export default projects;
🧠 Mini RAG (Retrieval-Augmented Generation) Project
📌 Overview

This project is a Mini Retrieval-Augmented Generation (RAG) system built with LangChain.
RAG combines document retrieval with a Large Language Model (LLM) to answer questions using external knowledge sources.

Instead of relying only on the LLM’s training data, the system retrieves relevant chunks from documents, embeds them, and provides context-aware answers.

⚙️ Tech Stack

LangChain (for chaining components)

Embeddings (OpenAI or HuggingFace)

Text Splitter (to chunk documents)

ChromaDB (for vector storage & retrieval)

LLM (Gemini / OpenAI GPT / other models)

🏗️ Workflow

Document Loader → Load PDF/text files.

Text Splitter → Break documents into smaller chunks.

Embedding Model → Convert chunks into embeddings (vectors).

Vector Store (ChromaDB) → Store embeddings for efficient search.

Retriever + LLM → Retrieve relevant context and generate accurate answers.

Clone Repository
git clone https://github.com/<your-username>/Langchain0.3.git
cd Langchain0.3

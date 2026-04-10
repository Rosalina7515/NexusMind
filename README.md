# 🧠 NexusMind (Cognitive Synapse / 认知突触)

<p align="center">
  <a href="#english"><b>English</b></a> | <a href="#简体中文"><b>简体中文</b></a>
</p>

---

<a id="english"></a>
## 🧠 NexusMind (English)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/release/python-3110/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Neo4j](https://img.shields.io/badge/Neo4j-Graph_Database-blue?logo=neo4j)](https://neo4j.com/)

> **NexusMind** is a next-generation dynamic "Second Brain" powered by Multi-Agent systems and Graph Databases. 
> It automatically ingests your fragmented thoughts, builds cross-dimensional knowledge synapses, and allows you to have deep conversations with your knowledge base within a vast 3D visual cosmos.

### ✨ Core Features

* **🤖 Agentic Ingestion Engine:** Say goodbye to manual tagging. Built-in AI agents (**Extractor**, **Critic**, and **Synthesizer**) automatically extract high-quality entities and underlying logical relationships.
* **🌌 3D Physics-Based Topology:** Ditch the boring tree directories. Powered by a physics engine built on `react-force-graph-3d`.
* **🕸️ Ontology-Driven Storage:** Utilizing **Neo4j**, the system strictly separates the Source, Concept, and Reasoning layers.
* **💬 GraphRAG Hybrid Chat Engine:** Combining vector search (for accuracy) with graph traversal (for depth).

### 🏗️ Architecture

```mermaid
graph TD
    User([👨‍💻 User]) -->|Inputs Idea/URL| API(FastAPI Gateway)
    User <-->|GraphRAG Chat| Chat(Chat Engine)
    
    API --> AgentEngine[🤖 LangGraph Agent Engine]
    AgentEngine -->|1. Extract| Extractor(Extractor)
    Extractor -->|2. Review| Critic(Critic)
    Critic -->|Reject| Extractor
    Critic -->|3. Approve| Synthesizer(Synthesizer)
    
    Synthesizer -->|Cypher Write| Neo4j[(Neo4j DB)]
    Synthesizer -->|Embedding Write| VectorDB[(Qdrant DB)]
    
    Neo4j -->|3D Data Stream| Frontend[🌌 Next.js 3D UI]
    Frontend --> User
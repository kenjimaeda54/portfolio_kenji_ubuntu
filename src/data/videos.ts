export interface Video {
  name: string
  image?: string
  video?: string
  label: string
  title: string
  desc: string
  techs: string[]
  github: string
}

export const videos: Video[] = [
  { name: 'agentic_rag_langgraph', image: '/assets/projects/agentic-rag.png', label: 'CRAG — RAG Corretivo com LangGraph', title: 'CRAG com roteamento adaptativo (LangGraph)', desc: 'Assistente de perguntas e respostas que não confia cegamente no que recupera: escolhe a fonte antes de buscar, avalia e descarta documentos irrelevantes, aciona web search quando necessário e revisa a própria resposta antes de entregar. Corrective RAG (CRAG) com roteador inspirado em Adaptive RAG, saída estruturada com Pydantic e graders independentes.', techs: ['Python', 'LangGraph', 'LangChain', 'Pydantic', 'Tavily', 'RAG'], github: 'https://github.com/kenjimaeda54/agentic_rag_langgraph' },
  { name: 'analyze_resume_fastapi', label: 'Analyze Resume — API de triagem de currículos', title: 'Análise de currículos com FastAPI + n8n', desc: 'API de RH que automatiza o funil de candidaturas ponta a ponta: recebe e valida o currículo (CPF e magic bytes), armazena no Cloudflare R2, notifica de forma assíncrona via Redis/RQ e dispara uma análise por IA no n8n que devolve um score e decide automaticamente quem segue para o recrutador. Arquitetura hexagonal, autenticação mútua via JWT e rollback de arquivos órfãos.', techs: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Cloudflare R2', 'n8n', 'JWT'], github: 'https://github.com/kenjimaeda54/analyze_resume_fastapi' },
  { name: 'your_interests_kMP', label: 'Your Interests — Descoberta de POIs', title: 'Your Interests (Kotlin Multiplatform)', desc: 'App KMP de descoberta de pontos de interesse com lógica de negócio compartilhada entre Android (Compose) e iOS (SwiftUI). Login por telefone com OTP via Supabase, mapa Mapbox, busca em tempo real com Foursquare Places API, câmera, banco local SQLDelight para funcionar offline e perfil sincronizado com a nuvem.', techs: ['Kotlin Multiplatform', 'Jetpack Compose', 'SwiftUI', 'SQLDelight', 'Supabase', 'Mapbox', 'Foursquare'], github: 'https://github.com/kenjimaeda54/your_interests_kMP' },
  { name: 'coffes_bar', video: '/assets/video/coffes_bar.mp4', image: '/assets/projects/coffes-bar.webp', label: 'Coffes Bar', title: 'Coffes Bar', desc: 'Marketplace onde o usuário seleciona cafés, realiza a compra e retira em lojas credenciadas, podendo acompanhar o histórico e os favoritos. Navegação com bottom tabs e top bar compartilhando o mesmo NavGraph, com estado de carrinho escopo por rota via Hilt.', techs: ['Kotlin', 'Jetpack Compose', 'Room', 'MVVM', 'Hilt', 'Retrofit', 'Coroutines'], github: 'https://github.com/kenjimaeda54/Coffes-Bar-jetpack-compose' },
  { name: 'make_travel', video: '/assets/video/make_travel.mp4', image: '/assets/projects/make-travel.jpg', label: 'Make Travel', title: 'Make Travel', desc: 'Aplicativo completo para viajantes que sugere opções de hospedagem e fornece informações essenciais antes da viagem, com sugestões e interação assistida por Google Gemini.', techs: ['Flutter', 'Google Gemini', 'Riverpod', 'Hooks', 'API REST', 'DIO'], github: 'https://github.com/kenjimaeda54/make_your_travel_flutter' },
]
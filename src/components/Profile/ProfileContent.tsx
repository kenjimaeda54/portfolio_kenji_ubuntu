export default function ProfileContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: '20px 16px' }}>
      <img src="/assets/perfil.jpeg" alt="Kenji Maeda"
        style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', alignSelf: 'center' }} />
      <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', alignSelf: 'center' }}>Kenji Maeda</h1>
      <p style={{ fontSize: '0.8rem', color: '#E95420', fontWeight: 500, letterSpacing: '0.02em', alignSelf: 'center', textAlign: 'center', maxWidth: 420 }}>
        Mobile e IA para produtos digitais | Android/Kotlin e agentes com Python, FastAPI e LangChain
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0', alignSelf: 'center' }}>
        {['Kotlin', 'Jetpack Compose', 'KMP', 'Swift', 'SwiftUI', 'Flutter', 'React Native', 'Python', 'FastAPI', 'LangChain'].map(skill => (
          <span key={skill} style={{ padding: '4px 12px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', fontSize: '0.7rem', color: '#888' }}>{skill}</span>
        ))}
      </div>
      <p style={{ maxWidth: 420, textAlign: 'left', lineHeight: 1.7, color: '#999', fontSize: '0.8rem' }}>
        Desenvolvo softwares resilientes e de alta performance unindo arquitetura mobile nativa e engenharia de IA moderna. Base iniciada em sistemas de baixo nível (C, C++, Assembly) e automação industrial, evoluí para aplicações mobile escaláveis e pipelines autônomos de IA — arquitetura, implementação e otimização de sistemas.
      </p>
      <p style={{ maxWidth: 420, textAlign: 'left', lineHeight: 1.7, color: '#999', fontSize: '0.8rem' }}>
        Elevei a cobertura de testes automatizados de 55% para 88% (JUnit, MockK) em projetos bancários e de seguros, e desenvolvi a Proteção Pix, reconhecida com o Prêmio Best Performance 2025 (Ouro). Também integro agentes de IA, pipelines RAG e automações com LLMs em produtos reais.
      </p>
    </div>
  )
}
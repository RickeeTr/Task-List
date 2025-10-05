import React from 'react'
import Tasks from './components/Tasks'

const effectTitle = 'text-3xl text-white font-bold border p-5 bg-gray-700'

const desafiosPorNivel = [
  ['Criar Card JSX', 'Botão que muda texto', 'Renderizar lista com map()'],
  ['UserCard com props', 'Função via props', 'Mostrar/ocultar componente'],
  ['Botão muda cor de fundo', 'Input onChange', 'Form simples com alerta'],
  ['Contador +1/-1', 'Botão reset', 'Alterar estilo dinamicamente'],
  ['Mostrar/esconder elemento', 'Condicional simples', 'Condicional complexa'],
  ['Renderizar lista de tarefas', 'Botão excluir item', 'Adicionar item na lista'],
  ['Form login com email e senha', 'Validar campos', 'Mostrar valores em tempo real'],
  ['Relógio digital com useEffect', 'Atualizar cada segundo', 'Formatar hora'],
  ['Props vs Estado Global', 'Exibir lista compartilhada', 'Atualizar dados globais'],
  ['Context API tema dark/light', 'Trocar cores via context', 'Salvar tema no localStorage'],
  ['Criar custom hook', 'Hook reutilizável', 'Hook com fetch interno'],
  ['React Router SPA', 'Navegação entre páginas', 'Página 404 customizada'],
  ['Consumir API GitHub', 'Exibir nome e avatar', 'Filtrar resultados'],
  ['React.memo e useCallback', 'Evitar re-render desnecessário', 'Otimizar lista grande'],
  ['Testes com Jest', 'Testes com React Testing Library', 'Testar contador'],
  ['TypeScript props e state', 'Tipar formulário', 'Validar tipos de inputs'],
  ['Redux/Zustand carrinho', 'Adicionar/remover itens', 'Exibir lista centralizada'],
  ['Next.js SSR', 'Rotas dinâmicas', 'API no backend'],
  ['HOCs, Render Props', 'Compound Components', 'Tabs reutilizáveis'],
  ['Deploy Vercel', 'Otimização bundle', 'Teste performance Lighthouse']
]

const tarefas = [
  { nivel: 1, topic: 'JSX e Componentes', learn: 'Criar componentes funcionais, usar JSX, retornar elementos.' },
  { nivel: 2, topic: 'Props', learn: 'Passar informações de um componente pai para filho.' },
  { nivel: 3, topic: 'Eventos (onClick, onChange)', learn: 'Lidar com interações do usuário.' },
  { nivel: 4, topic: 'State (useState)', learn: 'Armazenar e atualizar valores dentro de componentes.' },
  { nivel: 5, topic: 'Renderização Condicional', learn: 'Mostrar ou esconder elementos com base em condições.' },
  { nivel: 6, topic: 'Listas e keys', learn: 'Renderizar arrays com .map() e usar key.' },
  { nivel: 7, topic: 'Formulários e inputs controlados', learn: 'Capturar valores digitados pelo usuário.' },
  { nivel: 8, topic: 'useEffect (efeitos colaterais)', learn: 'Executar ações quando o componente monta ou quando valores mudam.' },
  { nivel: 9, topic: 'Props vs Estado Global', learn: 'Entender quando usar props, estado local ou global.' },
  { nivel: 10, topic: 'Context API', learn: 'Compartilhar estado entre vários componentes sem props drilling.' },
  { nivel: 11, topic: 'Custom Hooks', learn: 'Criar hooks reutilizáveis.' },
  { nivel: 12, topic: 'React Router', learn: 'Criar múltiplas páginas e navegação SPA.' },
  { nivel: 13, topic: 'Consumo de APIs (fetch/axios)', learn: 'Buscar dados externos e exibir no React.' },
  { nivel: 14, topic: 'Otimizando Performance', learn: 'Aprender React.memo, useCallback, useMemo.' },
  { nivel: 15, topic: 'Testes (Jest/React Testing Library)', learn: 'Criar testes unitários e de integração para componentes.' },
  { nivel: 16, topic: 'TypeScript com React', learn: 'Tipar props, estados e hooks.' },
  { nivel: 17, topic: 'Gerenciamento de Estado Avançado (Redux/Zustand)', learn: 'Centralizar estado da aplicação.' },
  { nivel: 18, topic: 'SSR / Next.js', learn: 'Renderização no servidor, rotas dinâmicas, APIs no backend.' },
  { nivel: 19, topic: 'Design Patterns em React', learn: 'HOCs, Render Props, Compound Components.' },
  { nivel: 20, topic: 'Deploy e Otimização', learn: 'Publicar apps (Vercel/Netlify) e melhorar bundle/performance.' }
]

const tarefasComDesafios = tarefas.map((tarefa, i) => ({
  ...tarefa,
  desafios: desafiosPorNivel[i]
}))

function App() {

  return (
    <div className='flex justify-center bg-slate-900'>
      <div className='grid grid-cols-1 justify-center p-10'>
        <div className='grid grid-cols-5 max-w-7xl min-w-7xl'>
          <div className={`rounded-tl-2xl ${effectTitle}`}>Marcar como Concluída</div>
          <div className={effectTitle}>Nivel</div>
          <div className={effectTitle}>Tópico</div>
          <div className={effectTitle}>O que aprender</div>
          <div className={`rounded-tr-2xl ${effectTitle}`}>Desafios</div>
        </div> 

        {tarefasComDesafios.map(({ nivel, topic, learn, desafios }) => (
          <Tasks
            key={nivel}
            Nivel={nivel}
            Topic={topic}
            Learn={learn}
            Desafios={desafios}
          />
        ))}
      </div>
    </div>
  )
}

export default App

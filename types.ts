
export type ViewType = 'home' | 'servicos' | 'contato' | 'quem-somos';

export interface Command {
  id: string;
  keyword: string;
  label: string;
  description: string;
  view: ViewType;
  color: string;
}

export const COMMANDS: Command[] = [
  { 
    id: 'inicio', 
    keyword: '/inicio', 
    label: 'Início', 
    description: 'Voltar para a tela inicial limpa', 
    view: 'home',
    color: 'bg-zinc-900'
  },
  { 
    id: 'servicos', 
    keyword: '/serviços', 
    label: 'Nossos Serviços', 
    description: 'Explore o que podemos oferecer', 
    view: 'servicos',
    color: 'bg-blue-600'
  },
  { 
    id: 'quem-somos', 
    keyword: '/quem-somos', 
    label: 'Sobre Nós', 
    description: 'Conheça nossa história e visão', 
    view: 'quem-somos',
    color: 'bg-emerald-600'
  },
  { 
    id: 'contato', 
    keyword: '/contato', 
    label: 'Fale Conosco', 
    description: 'Entre em contato com nosso time', 
    view: 'contato',
    color: 'bg-orange-600'
  },
];

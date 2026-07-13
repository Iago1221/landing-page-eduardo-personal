import Ex1 from '../assets/images/ex1.jpeg';
import Ex2 from '../assets/images/ex2.jpeg';
import Ex3 from '../assets/images/ex3.jpeg';
import Ex4 from '../assets/images/ex4.jpeg';

// TODO: substituir todos os dados fictícios (textos, telefone e fotos) pelas informações reais do cliente.

export const trainer = {
  name: 'Eduardo Personal',
  whatsappNumber: '5511999999999', // TODO: número real do cliente
  instagram: '@treinador.eduardo_',
  city: 'Atalanta, SC',
  email: 'contato@eduardopersonal.com.br', // TODO: e-mail real
};

export function whatsappLink(message) {
  const text = encodeURIComponent(message || `Olá ${trainer.name}, vim pelo site e quero saber mais sobre os treinos!`);
  return `https://wa.me/${trainer.whatsappNumber}?text=${text}`;
}

export const services = [
  {
    title: 'Treino Individual',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Programa 100% personalizado para seus objetivos, com acompanhamento próximo em cada sessão.',
    icon: 'Dumbbell',
  },
  {
    title: 'Treino em Dupla',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco. Treine com um amigo ou parceiro e divida o investimento sem perder a qualidade.',
    icon: 'Users',
  },
  {
    title: 'Consultoria Online',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse. Planilha de treino e acompanhamento remoto para treinar no seu tempo, onde estiver.',
    icon: 'Smartphone',
  },
  {
    title: 'Avaliação Física',
    description:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem. Diagnóstico completo para traçar o caminho mais eficiente até o seu objetivo.',
    icon: 'ClipboardList',
  },
];

export const gallerySeeds = [
  { seed: Ex1, label: 'Treino de costas' },
  { seed: Ex2, label: 'Treino de pernas' },
  { seed: Ex3, label: 'Resultado de aluno' },
  { seed: Ex4, label: 'Resultado de aluna' },
];

export const testimonials = [
  {
    name: 'Marcos Silva',
    result: '-12kg em 5 meses',
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. O acompanhamento fez toda a diferença, hoje treino com consciência do que estou fazendo.',
  },
  {
    name: 'Fernanda Costa',
    result: 'Ganho de massa magra',
    quote:
      'Nulla facilisi. Praesent euismod, nisi vel consectetur interdum. Nunca me senti tão motivada, os treinos são desafiadores e muito bem explicados.',
  },
  {
    name: 'Rodrigo Alves',
    result: 'Retorno pós-lesão',
    quote:
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Profissional extremamente atento e cuidadoso, me senti seguro em cada etapa.',
  },
];

export const aboutStats = [
  { label: 'Anos de experiência', value: '8+' },
  { label: 'Alunos atendidos', value: '300+' },
  { label: 'Avaliação média', value: '5.0' },
];

import type { Invitation } from '../types'

export const invitations: Invitation[] = [
  {
    slug: 'julia',
    theme: 'jardim-encantado',
    isDemo: true,
    person: 'Júlia',
    age: '15 anos',
    introduction: 'Uma noite, um sonho, uma história para guardar.',
    message: 'Existem momentos que merecem ser celebrados como nos contos de fadas. E essa história só fica completa com você.',
    portrait: { src: './princesa-jardim.jpg', alt: 'Ilustração de uma princesa loira em um vestido rosa' },
    date: { day: '16', month: 'outubro', weekday: 'sábado', time: '19h30', year: '2027' },
    venue: { name: 'Jardim das Estrelas', address: 'São Paulo, SP', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=S%C3%A3o+Paulo%2C+SP' },
    dressCode: { title: 'Esporte fino', description: 'Vista sua melhor versão para uma noite especial. Se quiser entrar na magia, aposte em tons suaves.' },
    gifts: { message: 'Sua presença é o presente mais especial. Se quiser me presentear, em breve você encontrará os detalhes aqui.' },
    rsvp: { deadline: 'até 30 de setembro' },
  },
  {
    slug: 'lukinhas',
    theme: 'celebracao',
    isDemo: false,
    title: 'Niver do Lukinhas',
    age: '24',
    date: { day: '10', month: 'janeiro', weekday: 'domingo', time: '13h00' },
    place: 'Aqui em casa',
    message: 'Boa família, todos bem? Espero q sim! Dia 10 de Janeiro no domingo. Vamos estar realizando uma resenha aqui em casa para comemorar meu niver, certo?! Como de costume peço para quem for vir, colaborar com um kg de carne e a sua bebida. E pfv, n esqueça seu cooler. O horário da resenha está marcado para 13:00hr. Desde já fml, quero agradecer a presença de todos. E vambora pra mais uma!',
    bring: ['1 kg de carne', 'Sua bebida', 'Seu cooler'],
    photos: [
      { src: './imagens/lukinhas/atual.jpeg', alt: 'Lukinhas sentado em uma motocicleta', caption: 'Hoje' },
      { src: './imagens/lukinhas/infancia.png', alt: 'Foto de infância do Lukinhas', caption: 'Desde sempre' },
      { src: './imagens/lukinhas/resenha.jpeg', alt: 'Lukinhas sentado em uma varanda à noite', caption: 'Mais uma pra história' },
    ],
  },
]

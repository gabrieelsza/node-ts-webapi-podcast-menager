# Podcast Menager 

### Descrição 
UM app ao estilo netflix, aonde possa centralizar diferentes episodios podcasts separados por catehpria 

### Dominio 
Podcast feitos em video

### Features
 - Listar os podcasts em sessões de categorias
    - [saude, fitness, mentalidade, humor]
 - Filtrar episodios por nome de podcasts
 
 ## Como 
  
  ### Feature:  
  - Listar os episodios podcasts em sessões de categorias; 
  
  ### Como vou implementar 
   Vou retornar em uma api rest nome podcast, nome do episodio, imagem de capa, link. categoria
  
  ```js 
  [

   {
      podcastName: "flow", 
      episode: "CBUM - Flow #319", 
      videoId: "pQSuQmUfS30"; 
      cover: "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCeNGQeHGq3EN9VBoh7CCsKQU0L4Q",
      link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
      categories: ["saude", "fitness"]; 
   },
    
   {
      podcastName: "flow", 
      episode: "ALCEU VALENÇA - Flow #579", 
      videoId: "Ww_Q3EU1rgg"; 
      cover: "https://i.ytimg.com/vi/Ww_Q3EU1rgg/hqdefault_custom_1.jpg?sqp=CKyBnc4G-oaymwEmCMQBEG5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAvITsNLfuQfTEp0V2fUDhYUxBdyA",
      link: "https://www.youtube.com/watch?v=Ww_Q3EU1rgg",
      categories: ["musica", "entreterimento"]; 
   }
  ]

  ```
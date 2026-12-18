import games from './games.json'
// Структура игры: id,title,developer,description,cover,screenshots,genre,price,platforms,version,file_size,download_url,license,release_date,featured,published
const g=(id,title,developer,genre,price,platforms,version,file_size,description,hue,o={})=>({id,title,developer,description,cover:null,screenshots:[],genre,price,platforms,version,file_size,download_url:'',license:price?'Коммерческая':'Свободная',release_date:'2026-0'+(1+id%9)+'-1'+(id%9),featured:id<4,published:true,hue,rating:+(4.3+(id%7)/10).toFixed(1),pop:100-id*5,...o})
export const GENRES=['Шутеры','Стратегии','Выживание','Гонки','Приключения','RPG','Симуляторы','Платформеры','Аркады','Головоломки']
export const PLATFORMS=['Windows','Android']
export const seedGames=games

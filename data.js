export const CONTACT = '@Egor_Farafonof_gey';
export const PROJECTS = [
 {id:'tandem',title:'Tandem',category:'Юридическая практика',image:'tandem-new.webp',width:1440,height:900,url:'https://tandem-law.hlebskiy.workers.dev/',color:'#242625',ink:'#f7f3e8',lead:'Как найти юриста по своей ситуации',task:'Представить юридическую практику через её направления и специалистов, сохранив ясную навигацию.',solution:'Посетитель выбирает тему и стадию дела. Сайт показывает специалиста и список документов к встрече.',features:['Подбор юриста', 'Примеры обращений', 'Интерактивные весы', 'Форма консультации'],note:'Демонстрационный проект юридического сайта. Не является предложением юридических услуг студии «Толк».'},
 {id:'glubina',title:'Глубина',category:'Магазин рыболовных снастей',image:'glubina-new.webp',width:1440,height:900,url:'https://glubina-shop.hlebskiy.workers.dev/',color:'#073343',ink:'#dff3ec',lead:'Как подобрать снасти для выезда',task:'Соединить атмосферу рыбалки с понятным каталогом, в котором удобно искать и сравнивать товары.',solution:'Два комплекта под разные условия ловли. Можно сравнить характеристики и сохранить подходящие товары.',features:['Подбор комплекта', 'Сравнение товаров', 'Избранное', 'Порог бесплатной доставки'],note:'Демонстрационный магазин. Оформление и оплата заказов не подключены.'},
 {id:'mono',title:'MONO',category:'Модульная архитектура',image:'mono.webp',width:1265,height:712,url:'https://chooomi.github.io/mono/',color:'#e8ece3',ink:'#263428',lead:'Дом начинается с выбора своего пространства.',task:'Показать характер архитектурного бренда и помочь сравнить три модели дома, материалы и комплектации.',solution:'Спокойная типографика, лесные визуализации и конфигуратор: изменения видны и на доме, и в расчёте.',features:['Три модели с интерактивными планировками','Выбор фасада, террасы и комплектации','Дневные и вечерние визуализации','Сохранение конфигурации в ссылке и спецификации'],note:'Концептуальный бренд. Цены демонстрационные, реальные заказы не принимаются.'},
 {id:'kern',title:'KERN 65',category:'Механические клавиатуры',image:'kern-65.webp',width:1440,height:900,url:'https://chooomi.github.io/kern-65/',color:'#f5f4f0',ink:'#191918',lead:'Клавиатура, которую можно услышать до покупки.',task:'Помочь выбрать клавиатуру ручной сборки, когда нельзя нажать на клавиши и сравнить переключатели вживую.',solution:'Собрали в Blender модель из отдельных деталей. В конфигураторе можно снять кейкапы, изучить плату и послушать, как звучат разные свитчи.',features:['Разборка 3D-модели по слоям','54 сочетания корпуса, кейкапов, свитчей и подсветки','Тест печати со звуком на компьютере и телефоне','Сравнение сборок и расчёт цены'],note:'Демонстрационная мастерская. Заказы сохраняются только в браузере.'},
 {id:'vanta',title:'VANTA R',category:'Спорткары',image:'vanta-r.webp',width:1440,height:900,url:'https://chooomi.github.io/vanta-r/',color:'#180c0e',ink:'#fff5ef',lead:'Спорткар в вашем цвете.',task:'Дать посетителю возможность рассмотреть автомобиль со всех сторон и подобрать отделку до визита в шоурум.',solution:'Вывели интерактивную модель на первый экран. Здесь можно сменить цвет кузова и повернуть автомобиль, а в 3D-шоуруме перейти к деталям комплектации.',features:['Интерактивная модель на первом экране','Выбор цвета кузова','Галерея кузова и салона','3D-шоурум с выбором дисков и обвеса'],note:'Концепт сайта автомобильного ателье VANTA Motorsport.'},
];
export function routeFromHash(hash=''){
 if(hash==='#b-work')return {page:'home',section:'work'};
 if(!hash||hash==='#'||hash==='#/')return {page:'home',section:''};
 if(/^#(?:work|services|approach|contact|about|main)$/.test(hash))return {page:'home',section:hash.slice(1)};
 const match=/^#\/project\/([a-z]+)$/.exec(hash);
 return match&&PROJECTS.some(p=>p.id===match[1])?{page:'project',id:match[1]}:{page:'404'};
}
export function createBrief(values={}){
 const task=String(values.task||'').trim();
 if(task.length<12)throw new Error('Опишите задачу чуть подробнее — хотя бы в 12 символах.');
 const line=(label,value)=>String(value||'').trim()?label+': '+String(value).trim():'';
 return ['Здравствуйте, студия «Толк»! Хочу обсудить сайт.',line('Меня зовут',values.name),line('Бизнес',values.business),line('Формат',values.service),line('Задача',task),line('Сроки',values.timing)].filter(Boolean).join('\n\n');
}
export function telegramURL(value){
 const match=/^(?:@|https:\/\/t\.me\/)?([a-zA-Z][a-zA-Z0-9_]{4,31})\/?$/.exec(String(value||'').trim());
 return match?'https://t.me/'+match[1]:null;
}

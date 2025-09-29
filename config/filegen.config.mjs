import { tableOfContents as toc1 } from './white-paper-marketing.toc.js';

export const config = {
    docsFullPath: null, // Абсолютный путь до папки с исходниками документации, если null, то ./docs
    resultFullPath: '/d11n-data/result', // Абсолютный путь до папки с временными файлами, если null, то ./tmp
    documents: [
        {
            buildPoints: ['common'], // Для каких окружений собрать документ
            description: 'Описание Private Cloud', // Заголовок документа
            key: 'white-paper', // Ключ, участвует в формировании имени документа
            htmlTemplate: null, // Какой шаблон для html использовать, не обязательное поле
            fodtTemplate: 'fodt-template', // Какой шаблон для odt использовать
            fodtParams: {
                system: 'Private Cloud',
                doctitle: 'Описание Private Cloud',
                revnumber1: 'Версия 4.2.2',
                revdate1: process.env?.date1 ?? ' от 12.09.2019', // Автоподстановка даты сборки документа. По умолчанию берется текущая системная дата. Если невозможно подхватить системную, подставляется 12.09.2019
            },
            tableOfContents: toc1, // Содержание
        }
    ]
};

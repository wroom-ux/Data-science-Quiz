/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- Типы данных ---
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
  explanation: string;
}

interface Test {
  title: string;
  description: string;
  questions: Question[];
}

interface TestResult {
  studentName: string;
  testTitle: string;
  score: number;
  totalQuestions: number;
  date: string;
}


// --- База данных китайских радикалов ---
const chineseRadicals = [
    { radical: '一', meaning: 'один' }, { radical: '丨', meaning: 'вертикальная черта' }, { radical: '丶', meaning: 'точка' },
    { radical: '丿', meaning: 'откидная влево' }, { radical: '乙', meaning: 'второй' }, { radical: '亅', meaning: 'крюк' },
    { radical: '二', meaning: 'два' }, { radical: '亠', meaning: 'верхушка' }, { radical: '人', meaning: 'человек' },
    { radical: '儿', meaning: 'ноги' }, { radical: '入', meaning: 'входить' }, { radical: '八', meaning: 'восемь' },
    { radical: '冂', meaning: 'границы' }, { radical: '冖', meaning: 'крышка' }, { radical: '冫', meaning: 'лёд' },
    { radical: '几', meaning: 'столик' }, { radical: '凵', meaning: 'открытый рот' }, { radical: '刀', meaning: 'нож' },
    { radical: '力', meaning: 'сила' }, { radical: '勹', meaning: 'обертывать' }, { radical: '匕', meaning: 'черпак' },
    { radical: '匚', meaning: 'ящик' }, { radical: '匸', meaning: 'прятать' }, { radical: '十', meaning: 'десять' },
    { radical: '卜', meaning: 'гадать' }, { radical: '卩', meaning: 'печать' }, { radical: '厂', meaning: 'обрыв' },
    { radical: '厶', meaning: 'частный' }, { radical: '又', meaning: 'снова' }, { radical: '口', meaning: 'рот' },
    { radical: '囗', meaning: 'ограда' }, { radical: '土', meaning: 'земля' }, { radical: '士', meaning: 'ученый' },
    { radical: '夂', meaning: 'идти' }, { radical: '夊', meaning: 'волочиться' }, { radical: '夕', meaning: 'вечер' },
    { radical: '大', meaning: 'большой' }, { radical: '女', meaning: 'женщина' }, { radical: '子', meaning: 'ребенок' },
    { radical: '宀', meaning: 'крыша' }, { radical: '寸', meaning: 'вершок' }, { radical: '小', meaning: 'маленький' },
    { radical: '尢', meaning: 'хромой' }, { radical: '尸', meaning: 'труп' }, { radical: '屮', meaning: 'росток' },
    { radical: '山', meaning: 'гора' }, { radical: '川', meaning: 'река' }, { radical: '工', meaning: 'работа' },
    { radical: '己', meaning: 'сам' }, { radical: '巾', meaning: 'полотенце' }, { radical: '干', meaning: 'щит' },
    { radical: '幺', meaning: 'крошечный' }, { radical: '广', meaning: 'обширный' }, { radical: '廴', meaning: 'шагать' },
    { radical: '廾', meaning: 'скрещенные руки' }, { radical: '弋', meaning: 'стрела' }, { radical: '弓', meaning: 'лук' },
    { radical: '彐', meaning: 'рыло' }, { radical: '彡', meaning: 'украшение' }, { radical: '彳', meaning: 'шаг' },
    { radical: '心', meaning: 'сердце' }, { radical: '戈', meaning: 'копье' }, { radical: '戶', meaning: 'дверь' },
    { radical: '手', meaning: 'рука' }, { radical: '支', meaning: 'ветвь' }, { radical: '攴', meaning: 'бить' },
    { radical: '文', meaning: 'письмена' }, { radical: '斗', meaning: 'ковш' }, { radical: '斤', meaning: 'топор' },
    { radical: '方', meaning: 'квадрат' }, { radical: '无', meaning: 'отсутствие' }, { radical: '日', meaning: 'солнце' },
    { radical: '曰', meaning: 'говорить' }, { radical: '月', meaning: 'луна' }, { radical: '木', meaning: 'дерево' },
    { radical: '欠', meaning: 'недостаток' }, { radical: '止', meaning: 'останавливаться' }, { radical: '歹', meaning: 'злой' },
    { radical: '殳', meaning: 'пика' }, { radical: '毋', meaning: 'не' }, { radical: '比', meaning: 'сравнивать' },
    { radical: '毛', meaning: 'шерсть' }, { radical: '氏', meaning: 'род' }, { radical: '气', meaning: 'воздух' },
    { radical: '水', meaning: 'вода' }, { radical: '火', meaning: 'огонь' }, { radical: '爪', meaning: 'когти' },
    { radical: '父', meaning: 'отец' }, { radical: '爻', meaning: 'черты триграмм' }, { radical: '爿', meaning: 'кровать' },
    { radical: '片', meaning: 'кусок' }, { radical: '牙', meaning: 'клык' }, { radical: '牛', meaning: 'корова' },
    { radical: '犬', meaning: 'собака' }, { radical: '玄', meaning: 'таинственный' }, { radical: '玉', meaning: 'нефрит' },
    { radical: '瓜', meaning: 'тыква' }, { radical: '瓦', meaning: 'черепица' }, { radical: '甘', meaning: 'сладкий' },
    { radical: '生', meaning: 'рождаться' }, { radical: '用', meaning: 'использовать' }, { radical: '田', meaning: 'поле' },
    { radical: '疋', meaning: 'штука' }, { radical: '疒', meaning: 'болезнь' }, { radical: '癶', meaning: 'ноги врозь' },
    { radical: '白', meaning: 'белый' }, { radical: '皮', meaning: 'кожа' }, { radical: '皿', meaning: 'посуда' },
    { radical: '目', meaning: 'глаз' }, { radical: '矛', meaning: 'копье' }, { radical: '矢', meaning: 'стрела' },
    { radical: '石', meaning: 'камень' }, { radical: '示', meaning: 'знак' }, { radical: '禸', meaning: 'след' },
    { radical: '禾', meaning: 'хлеб на корню' }, { radical: '穴', meaning: 'пещера' }, { radical: '立', meaning: 'стоять' },
    { radical: '竹', meaning: 'бамбук' }, { radical: '米', meaning: 'рис' }, { radical: '糸', meaning: 'шёлк' },
    { radical: '缶', meaning: 'глиняная посуда' }, { radical: '网', meaning: 'сеть' }, { radical: '羊', meaning: 'баран' },
    { radical: '羽', meaning: 'перья' }, { radical: '老', meaning: 'старый' }, { radical: '而', meaning: 'и' },
    { radical: '耒', meaning: 'соха' }, { radical: '耳', meaning: 'ухо' }, { radical: '聿', meaning: 'кисть для письма' },
    { radical: '肉', meaning: 'мясо' }, { radical: '臣', meaning: 'сановник' }, { radical: '自', meaning: 'сам' },
    { radical: '至', meaning: 'достигать' }, { radical: '臼', meaning: 'ступа' }, { radical: '舌', meaning: 'язык' },
    { radical: '舛', meaning: 'противоположный' }, { radical: '舟', meaning: 'лодка' }, { radical: '艮', meaning: 'неподвижность' },
    { radical: '色', meaning: 'цвет' }, { radical: '艸', meaning: 'трава' }, { radical: '虍', meaning: 'тигр' },
    { radical: '虫', meaning: 'насекомое' }, { radical: '血', meaning: 'кровь' }, { radical: '行', meaning: 'идти' },
    { radical: '衣', meaning: 'одежда' }, { radical: '襾', meaning: 'накрывать' }, { radical: '見', meaning: 'видеть' },
    { radical: '角', meaning: 'рог' }, { radical: '言', meaning: 'слово' }, { radical: '谷', meaning: 'долина' },
    { radical: '豆', meaning: 'боб' }, { radical: '豕', meaning: 'свинья' }, { radical: '豸', meaning: 'зверь' },
    { radical: '貝', meaning: 'раковина' }, { radical: '赤', meaning: 'красный' }, { radical: '走', meaning: 'бежать' },
    { radical: '足', meaning: 'нога' }, { radical: '身', meaning: 'тело' }, { radical: '車', meaning: 'повозка' },
    { radical: '辛', meaning: 'острый' }, { radical: '辰', meaning: 'дракон' }, { radical: '辵', meaning: 'быстро идти' },
    { radical: '邑', meaning: 'город' }, { radical: '酉', meaning: 'вино' }, { radical: '釆', meaning: 'различать' },
    { radical: '里', meaning: 'деревня' }, { radical: '金', meaning: 'металл' }, { radical: '長', meaning: 'длинный' },
    { radical: '門', meaning: 'ворота' }, { radical: '阜', meaning: 'холм' }, { radical: '隶', meaning: 'раб' },
    { radical: '隹', meaning: 'короткохвостая птица' }, { radical: '雨', meaning: 'дождь' }, { radical: '青', meaning: 'синий' },
    { radical: '非', meaning: 'не' }, { radical: '面', meaning: 'лицо' }, { radical: '革', meaning: 'выделанная кожа' },
    { radical: '韋', meaning: 'мягкая кожа' }, { radical: '韭', meaning: 'лук-порей' }, { radical: '音', meaning: 'звук' },
    { radical: '頁', meaning: 'голова' }, { radical: '風', meaning: 'ветер' }, { radical: '飛', meaning: 'летать' },
    { radical: '食', meaning: 'еда' }, { radical: '首', meaning: 'голова' }, { radical: '香', meaning: 'аромат' },
    { radical: '馬', meaning: 'лошадь' }, { radical: '骨', meaning: 'кость' }, { radical: '高', meaning: 'высокий' },
    { radical: '髟', meaning: 'волосы' }, { radical: '鬥', meaning: 'бороться' }, { radical: '鬯', meaning: 'жертвенное вино' },
    { radical: '鬲', meaning: 'треножник' }, { radical: '鬼', meaning: 'чёрт' }, { radical: '魚', meaning: 'рыба' },
    { radical: '鳥', meaning: 'птица' }, { radical: '鹵', meaning: 'соль' }, { radical: '鹿', meaning: 'олень' },
    { radical: '麥', meaning: 'пшеница' }, { radical: '麻', meaning: 'конопля' }, { radical: '黃', meaning: 'жёлтый' },
    { radical: '黍', meaning: 'просо' }, { radical: '黒', meaning: 'чёрный' }, { radical: '黹', meaning: 'шитьё' },
    { radical: '黽', meaning: 'лягушка' }, { radical: '鼎', meaning: 'треножник' }, { radical: '鼓', meaning: 'барабан' },
    { radical: '鼠', meaning: 'крыса' }, { radical: '鼻', meaning: 'нос' }, { radical: '齊', meaning: 'ровный' },
    { radical: '齒', meaning: 'зуб' }, { radical: '龍', meaning: 'дракон' }, { radical: '龜', meaning: 'черепаха' },
    { radical: '龠', meaning: 'флейта' }
];

const generateRadicalQuestions = (): Question[] => {
    return chineseRadicals.map((radicalInfo, index) => {
        const question = `Какое значение у ключа "${radicalInfo.radical}"?`;
        const correctAnswer = radicalInfo.meaning;

        const wrongOptions = new Set<string>();
        while (wrongOptions.size < 3) {
            const randomIndex = Math.floor(Math.random() * chineseRadicals.length);
            if (randomIndex !== index) {
                wrongOptions.add(chineseRadicals[randomIndex].meaning);
            }
        }
        
        const options = [...wrongOptions, correctAnswer].sort(() => 0.5 - Math.random());
        const correctIndex = options.indexOf(correctAnswer);

        return {
            question,
            options,
            correctAnswer: correctIndex,
            difficulty: 'beginner', // Условно, т.к. они делятся по-другому
            explanation: `Ключ ${radicalInfo.radical} означает "${radicalInfo.meaning}".`
        };
    });
};

// --- База данных вопросов ---
const questionBank: Record<string, Test> = {
  'sql': {
    title: 'SQL',
    description: 'Проверьте свои знания в языке структурированных запросов.',
    questions: [
      { question: 'Какой оператор используется для извлечения данных из базы данных?', options: ['GET', 'SELECT', 'EXTRACT', 'OPEN'], correctAnswer: 1, difficulty: 'beginner', explanation: 'Оператор SELECT используется для запроса данных из одного или нескольких источников в базе данных.' },
      { question: 'Какой оператор используется для фильтрации результатов?', options: ['WHERE', 'FILTER', 'HAVING', 'GROUP BY'], correctAnswer: 0, difficulty: 'beginner', explanation: 'Предложение WHERE используется для фильтрации записей, которые удовлетворяют определенному условию.' },
      { question: 'Как объединить таблицы?', options: ['COMBINE', 'MERGE', 'JOIN', 'UNION'], correctAnswer: 2, difficulty: 'intermediate', explanation: 'Оператор JOIN используется для объединения строк из двух или более таблиц на основе связанного столбца между ними.' },
      { question: 'Какой тип JOIN возвращает все записи из левой таблицы и совпадающие из правой?', options: ['INNER JOIN', 'FULL OUTER JOIN', 'RIGHT JOIN', 'LEFT JOIN'], correctAnswer: 3, difficulty: 'intermediate', explanation: 'LEFT JOIN возвращает все записи из левой таблицы (table1) и совпадающие записи из правой таблицы (table2). Результат - NULL справа, если нет совпадения.' },
      { question: 'Как отсортировать результаты по убыванию?', options: ['ORDER BY ... DESC', 'SORT BY ... DESC', 'ORDER BY ... ASC', 'GROUP BY ... DESC'], correctAnswer: 0, difficulty: 'beginner', explanation: 'Ключевое слово DESC используется с ORDER BY для сортировки данных в порядке убывания.' },
      { question: 'Какая функция используется для подсчета количества строк?', options: ['SUM()', 'TOTAL()', 'COUNT()', 'AVG()'], correctAnswer: 2, difficulty: 'beginner', explanation: 'Функция COUNT() возвращает количество строк, соответствующих указанному критерию.' },
      { question: 'Как удалить таблицу из базы данных?', options: ['DELETE TABLE', 'REMOVE TABLE', 'DROP TABLE', 'ERASE TABLE'], correctAnswer: 2, difficulty: 'advanced', explanation: 'Оператор DROP TABLE используется для полного удаления таблицы, включая ее структуру и данные.' },
      { question: 'Что делает оператор "LIKE"?', options: ['Сравнивает на точное равенство', 'Используется для поиска по шаблону', 'Объединяет строки', 'Вычисляет среднее'], correctAnswer: 1, difficulty: 'intermediate', explanation: 'Оператор LIKE используется в предложении WHERE для поиска указанного шаблона в столбце.' },
      { question: 'Как вставить новые данные в таблицу?', options: ['ADD INTO', 'INSERT INTO', 'UPDATE', 'CREATE'], correctAnswer: 1, difficulty: 'beginner', explanation: 'Оператор INSERT INTO используется для вставки новых записей в таблицу.' },
      { question: 'Какой оператор используется для обновления существующих записей?', options: ['MODIFY', 'CHANGE', 'INSERT', 'UPDATE'], correctAnswer: 3, difficulty: 'intermediate', explanation: 'Оператор UPDATE используется для изменения существующих записей в таблице.' },
      { question: 'Что делает `GROUP BY`?', options: ['Группирует строки с одинаковыми значениями в сводные строки', 'Сортирует результаты', 'Фильтрует сгруппированные данные', 'Объединяет таблицы'], correctAnswer: 0, difficulty: 'intermediate', explanation: 'Предложение GROUP BY группирует строки, имеющие одинаковые значения в указанных столбцах, в сводные строки.' },
      { question: 'В чем разница между `WHERE` и `HAVING`?', options: ['Нет разницы', '`HAVING` фильтрует до группировки, `WHERE` - после', '`WHERE` фильтрует строки, `HAVING` - группы', '`WHERE` используется только с `SELECT`'], correctAnswer: 2, difficulty: 'advanced', explanation: '`WHERE` применяется к отдельным строкам до их группировки. `HAVING` применяется к группам строк после их агрегации с помощью `GROUP BY`.' },
      { question: 'Какой оператор объединяет результаты двух и более `SELECT` запросов?', options: ['JOIN', 'COMBINE', 'UNION', 'MERGE'], correctAnswer: 2, difficulty: 'advanced', explanation: 'Оператор `UNION` используется для объединения наборов результатов двух или более операторов `SELECT`. Каждый `SELECT` в `UNION` должен иметь одинаковое количество столбцов.' },
    ],
  },
  'data-analysis': {
    title: 'Анализ данных',
    description: 'Основы и концепции анализа данных.',
    questions: [
      { question: 'Что такое среднее значение?', options: ['Наиболее частое значение', 'Центральное значение в отсортированном наборе', 'Сумма значений, деленная на их количество', 'Разница между макс. и мин. значением'], correctAnswer: 2, difficulty: 'beginner', explanation: 'Среднее арифметическое - это сумма всех чисел в наборе данных, деленная на количество этих чисел.' },
      { question: 'Что такое медиана?', options: ['Наиболее частое значение', 'Центральное значение в отсортированном наборе', 'Сумма значений', 'Среднее значение'], correctAnswer: 1, difficulty: 'beginner', explanation: 'Медиана - это значение, которое находится в середине отсортированного набора данных. Она делит набор данных на две равные половины.' },
      { question: 'Что такое мода?', options: ['Наиболее частое значение', 'Центральное значение', 'Сумма значений', 'Среднее значение'], correctAnswer: 0, difficulty: 'beginner', explanation: 'Мода - это значение, которое встречается в наборе данных чаще всего.' },
      { question: 'Что измеряет стандартное отклонение?', options: ['Центральную тенденцию', 'Разброс данных относительно среднего', 'Корреляцию', 'Выбросы'], correctAnswer: 1, difficulty: 'intermediate', explanation: 'Стандартное отклонение - это мера того, насколько значения в наборе данных разбросаны относительно их среднего значения.' },
      { question: 'Что такое выброс (outlier)?', options: ['Наиболее частое значение', 'Среднее значение', 'Значение, сильно отличающееся от других', 'Минимальное значение'], correctAnswer: 2, difficulty: 'intermediate', explanation: 'Выброс - это точка данных, которая значительно отличается от других наблюдений. Выбросы могут искажать статистические показатели.' },
      { question: 'В каком типе диаграммы лучше всего показать долю от целого?', options: ['Гистограмма', 'Линейный график', 'Круговая диаграмма', 'Диаграмма рассеяния'], correctAnswer: 2, difficulty: 'beginner', explanation: 'Круговая диаграмма (Pie Chart) идеально подходит для визуализации того, как целое делится на части или проценты.' },
      { question: 'Что показывает коэффициент корреляции Пирсона?', options: ['Причинно-следственную связь', 'Силу и направление линейной связи', 'Разброс данных', 'Центральную тенденцию'], correctAnswer: 1, difficulty: 'advanced', explanation: 'Коэффициент корреляции Пирсона измеряет линейную зависимость между двумя наборами данных. Он варьируется от -1 до +1.' },
    ],
  },
  'python': {
    title: 'Python',
    description: 'Основы языка программирования Python.',
    questions: [
        { question: 'Как создать список в Python?', options: ['list = ()', 'list = []', 'list = {}', 'list = <>'], correctAnswer: 1, difficulty: 'beginner', explanation: 'Списки в Python создаются с помощью квадратных скобок `[]`.' },
        { question: 'Какой метод добавляет элемент в конец списка?', options: ['.add()', '.push()', '.append()', '.insert()'], correctAnswer: 2, difficulty: 'beginner', explanation: 'Метод `.append()` используется для добавления одного элемента в конец списка.' },
        { question: 'Какой тип данных является неизменяемым (immutable)?', options: ['list', 'dict', 'set', 'tuple'], correctAnswer: 3, difficulty: 'intermediate', explanation: 'Кортежи (tuple) являются неизменяемыми. Это означает, что после создания их элементы нельзя изменить, добавить или удалить.' },
        { question: 'Как получить доступ к значению в словаре по ключу "name"?', options: ['dict.get("name")', 'dict["name"]', 'Оба варианта верны', 'Ни один из вариантов'], correctAnswer: 2, difficulty: 'intermediate', explanation: 'Оба способа работают. `dict["name"]` вызовет ошибку, если ключа нет, а `dict.get("name")` вернет `None`.' },
        { question: 'Что вернет `range(3)`?', options: ['[0, 1, 2, 3]', '[1, 2, 3]', '[0, 1, 2]', '(0, 1, 2)'], correctAnswer: 2, difficulty: 'beginner', explanation: '`range(3)` создает последовательность чисел от 0 до 2 (не включая 3). При преобразовании в список это будет `[0, 1, 2]`.' },
        { question: 'Как называется блок для обработки ошибок в Python?', options: ['try...except', 'try...catch', 'do...while', 'if...error'], correctAnswer: 0, difficulty: 'intermediate', explanation: 'Python использует конструкцию `try...except` для перехвата и обработки исключений (ошибок).' },
        { question: 'Что такое `lambda` функция?', options: ['Многострочная функция', 'Глобальная функция', 'Анонимная однострочная функция', 'Метод класса'], correctAnswer: 2, difficulty: 'advanced', explanation: 'Лямбда-функция - это небольшая анонимная функция, которая может иметь любое количество аргументов, но только одно выражение.' },
        { question: 'Какой оператор используется для проверки принадлежности элемента последовательности?', options: ['is', 'in', 'exists', 'contains'], correctAnswer: 1, difficulty: 'beginner', explanation: 'Оператор `in` возвращает `True`, если элемент присутствует в последовательности (списке, кортеже, строке), и `False` в противном случае.' },
        { question: 'Что такое list comprehension (списковое включение)?', options: ['Способ создания циклов', 'Встроенная функция для сортировки', 'Краткий способ создания списков', 'Метод для объединения списков'], correctAnswer: 2, difficulty: 'advanced', explanation: 'List comprehension предлагает более короткий синтаксис для создания списков на основе существующих списков или других итерируемых объектов.' },
    ],
  },
  'english': {
    title: 'Английский язык',
    description: 'Проверка словарного запаса и грамматики.',
    questions: [
      { question: 'I ___ a student.', options: ['is', 'are', 'am', 'be'], correctAnswer: 2, difficulty: 'beginner', explanation: 'С местоимением "I" в Present Simple используется глагол "am".' },
      { question: 'She ___ to school every day.', options: ['go', 'goes', 'went', 'going'], correctAnswer: 1, difficulty: 'beginner', explanation: 'В Present Simple для третьего лица единственного числа (he, she, it) к глаголу добавляется окончание -s или -es.' },
      { question: 'They ___ television at the moment.', options: ['watch', 'watches', 'is watching', 'are watching'], correctAnswer: 3, difficulty: 'intermediate', explanation: 'Для описания действия, происходящего в данный момент (at the moment), используется Present Continuous (am/is/are + verb-ing).' },
      { question: 'What is the past tense of "eat"?', options: ['eated', 'ate', 'eaten', 'eat'], correctAnswer: 1, difficulty: 'beginner', explanation: '"Eat" - это неправильный глагол. Его вторая форма (Past Simple) - "ate".' },
      { question: 'An apple a day ___ the doctor away.', options: ['keep', 'keeps', 'kept', 'keeping'], correctAnswer: 1, difficulty: 'intermediate', explanation: 'Это известная пословица. "An apple" - это третье лицо единственного числа, поэтому используется "keeps".' },
      { question: 'There ___ many books on the shelf.', options: ['is', 'are', 'was', 'be'], correctAnswer: 1, difficulty: 'beginner', explanation: 'Слово "books" - множественное число, поэтому с конструкцией "There..." используется глагол "are".' },
      { question: 'I have never ___ to Japan.', options: ['be', 'was', 'been', 'went'], correctAnswer: 2, difficulty: 'intermediate', explanation: 'В Present Perfect (have/has + V3) используется третья форма глагола. Третья форма от "be" - это "been".' },
      { question: 'If I ___ you, I would study harder.', options: ['am', 'was', 'were', 'be'], correctAnswer: 2, difficulty: 'advanced', explanation: 'В условных предложениях второго типа (Second Conditional) для всех лиц используется "were" в `if-clause` для выражения гипотетической ситуации.' },
    ],
  },
  'chinese-radicals': {
    title: 'Китайские иероглифы',
    description: 'Знание 214 основных ключей (радикалов).',
    questions: generateRadicalQuestions(),
  }
};

class QuizApp {
  private currentStudent: string = '';
  private currentTestKey: string | null = null;
  private currentQuestions: Question[] = [];
  private userAnswers: (number | null)[] = [];
  private currentQuestionIndex: number = 0;
  private questionTimer: number | null = null;
  private timeLeft: number = 0;
  
  // DOM Элементы
  private views: Record<string, HTMLElement> = {};
  private welcomeForm: HTMLFormElement;
  private studentNameInput: HTMLInputElement;
  private welcomeMessage: HTMLElement;
  private testListContainer: HTMLElement;
  
  private quizTitle: HTMLElement;
  private questionCounter: HTMLElement;
  private questionText: HTMLElement;
  private answersContainer: HTMLElement;
  private explanationText: HTMLElement;
  private progressBar: HTMLElement;
  private prevButton: HTMLButtonElement;
  private nextButton: HTMLButtonElement;
  private timerDisplay: HTMLElement;
  
  private scoreText: HTMLElement;
  private resultMessage: HTMLElement;
  
  private statsTableBody: HTMLElement;
  
  private difficultyModal: HTMLElement;
  private difficultyButtonsContainer: HTMLElement;
  private cancelDifficultyButton: HTMLButtonElement;

  constructor() {
    this.cacheDOMElements();
    this.addEventListeners();
    this.renderTestSelection();

    this.currentStudent = localStorage.getItem('currentStudent') || '';
    if (this.currentStudent) {
        this.showView('test-selection');
        this.welcomeMessage.textContent = `Добро пожаловать, ${this.currentStudent}!`;
    } else {
        this.showView('welcome');
    }
  }

  private cacheDOMElements() {
    this.views = {
      'welcome': document.getElementById('welcome-view')!,
      'test-selection': document.getElementById('test-selection-view')!,
      'quiz': document.getElementById('quiz-view')!,
      'results': document.getElementById('results-view')!,
      'stats': document.getElementById('stats-view')!,
    };
    this.welcomeForm = document.getElementById('welcome-form') as HTMLFormElement;
    this.studentNameInput = document.getElementById('student-name-input') as HTMLInputElement;
    this.welcomeMessage = document.getElementById('welcome-message')!;
    this.testListContainer = document.getElementById('test-list')!;
    
    this.quizTitle = document.getElementById('quiz-title')!;
    this.questionCounter = document.getElementById('question-counter')!;
    this.questionText = document.getElementById('question-text')!;
    this.answersContainer = document.getElementById('answers-container')!;
    this.explanationText = document.getElementById('explanation-text')!;
    this.progressBar = document.getElementById('progress-bar')!;
    this.prevButton = document.getElementById('prev-question-button') as HTMLButtonElement;
    this.nextButton = document.getElementById('next-question-button') as HTMLButtonElement;
    this.timerDisplay = document.getElementById('timer-display')!;

    this.scoreText = document.getElementById('score-text')!;
    this.resultMessage = document.getElementById('result-message')!;

    this.statsTableBody = document.getElementById('stats-table-body')!;
    
    this.difficultyModal = document.getElementById('difficulty-modal')!;
    this.difficultyButtonsContainer = document.getElementById('difficulty-selection-buttons')!;
    this.cancelDifficultyButton = document.getElementById('cancel-difficulty-selection') as HTMLButtonElement;
  }
  
  private addEventListeners() {
    this.welcomeForm.addEventListener('submit', this.handleWelcomeSubmit.bind(this));
    
    this.testListContainer.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const card = target.closest<HTMLElement>('.test-card');
        if (card && card.dataset.testKey) {
            this.promptForDifficulty(card.dataset.testKey);
        }
    });

    this.difficultyButtonsContainer.addEventListener('click', this.handleDifficultySelection.bind(this));
    this.cancelDifficultyButton.addEventListener('click', () => this.difficultyModal.classList.add('hidden'));

    this.prevButton.addEventListener('click', () => this.navigateQuestion(-1));
    this.nextButton.addEventListener('click', this.handleNextClick.bind(this));
    
    document.getElementById('show-stats-button')!.addEventListener('click', () => this.showStats());
    document.getElementById('back-to-tests-from-stats-button')!.addEventListener('click', () => this.showView('test-selection'));
    document.getElementById('clear-stats-button')!.addEventListener('click', () => this.clearStats());

    document.getElementById('return-to-selection-button')!.addEventListener('click', () => this.showView('test-selection'));
    document.getElementById('back-to-tests-button')!.addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите прервать тест? Прогресс не будет сохранен.')) {
            this.stopTimer();
            this.showView('test-selection');
        }
    });
  }

  private showView(viewName: keyof typeof this.views) {
    Object.values(this.views).forEach(view => view.classList.add('hidden'));
    this.views[viewName].classList.remove('hidden');
    this.difficultyModal.classList.add('hidden');
  }

  private handleWelcomeSubmit(e: Event) {
    e.preventDefault();
    const name = this.studentNameInput.value.trim();
    if (name) {
      this.currentStudent = name;
      localStorage.setItem('currentStudent', name);
      this.welcomeMessage.textContent = `Добро пожаловать, ${name}!`;
      this.showView('test-selection');
    }
  }

  private renderTestSelection() {
    this.testListContainer.innerHTML = '';
    for (const key in questionBank) {
      const test = questionBank[key];
      const card = document.createElement('div');
      card.className = 'test-card';
      card.dataset.testKey = key;
      card.innerHTML = `
        <h3>${test.title}</h3>
        <p>${test.description}</p>
      `;
      this.testListContainer.appendChild(card);
    }
  }

  private promptForDifficulty(testKey: string) {
    this.currentTestKey = testKey;
    this.difficultyModal.classList.remove('hidden');
  }

  private handleDifficultySelection(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const button = target.closest<HTMLButtonElement>('.difficulty-button');
      if (button && button.dataset.difficulty) {
          this.startTest(button.dataset.difficulty as Difficulty);
      }
  }

  private startTest(difficulty: Difficulty) {
    if (!this.currentTestKey) return;
    
    this.difficultyModal.classList.add('hidden');
    const test = questionBank[this.currentTestKey];
    let allQuestions = test.questions;
    let questionPool: Question[] = [];

    if (this.currentTestKey === 'chinese-radicals') {
      const total = allQuestions.length;
      switch (difficulty) {
        case 'beginner':
          questionPool = allQuestions.slice(0, Math.floor(total * 0.3));
          break;
        case 'intermediate':
          questionPool = allQuestions.slice(0, Math.floor(total * 0.6));
          break;
        case 'advanced':
          questionPool = allQuestions;
          break;
      }
    } else {
      questionPool = allQuestions.filter(q => q.difficulty === difficulty);
    }
    
    const questionCount = Math.min(20, questionPool.length);
    this.currentQuestions = [...questionPool].sort(() => 0.5 - Math.random()).slice(0, questionCount);
    
    this.userAnswers = new Array(this.currentQuestions.length).fill(null);
    this.currentQuestionIndex = 0;
    
    this.quizTitle.textContent = test.title;
    this.displayQuestion();
    this.showView('quiz');
  }

  private displayQuestion() {
    if (this.currentQuestions.length === 0) {
        alert('Недостаточно вопросов для выбранного уровня сложности.');
        this.showView('test-selection');
        return;
    }

    const questionData = this.currentQuestions[this.currentQuestionIndex];
    this.questionText.textContent = questionData.question;
    
    this.answersContainer.innerHTML = '';
    this.answersContainer.classList.remove('answered');
    this.explanationText.classList.add('hidden');
    
    questionData.options.forEach((option, index) => {
      const label = document.createElement('label');
      label.className = 'answer-label';
      label.innerHTML = `
        <input type="radio" name="answer" value="${index}">
        <span>${option}</span>
      `;
      this.answersContainer.appendChild(label);
    });

    const previouslySelectedAnswer = this.userAnswers[this.currentQuestionIndex];

    if (previouslySelectedAnswer !== null) {
      this.showFeedback(previouslySelectedAnswer, questionData.correctAnswer);
      const radioToCheck = this.answersContainer.querySelector<HTMLInputElement>(`input[value="${previouslySelectedAnswer}"]`);
      if(radioToCheck) radioToCheck.checked = true;
    } else {
      this.answersContainer.querySelectorAll('input[name="answer"]').forEach(input => {
        input.addEventListener('change', (e) => {
          const target = e.target as HTMLInputElement;
          const selectedIndex = parseInt(target.value);
          this.userAnswers[this.currentQuestionIndex] = selectedIndex;
          this.stopTimer();
          this.showFeedback(selectedIndex, questionData.correctAnswer);
        });
      });
    }

    this.updateQuizNavigation();
    this.startTimer();
  }
  
  private startTimer() {
      this.stopTimer(); // Останавливаем предыдущий таймер
      this.timeLeft = 60;
      this.updateTimerDisplay();

      this.questionTimer = window.setInterval(() => {
          this.timeLeft--;
          this.updateTimerDisplay();

          if (this.timeLeft <= 0) {
              this.handleTimeout();
          }
      }, 1000);
  }

  private stopTimer() {
      if (this.questionTimer) {
          clearInterval(this.questionTimer);
          this.questionTimer = null;
      }
  }

  private handleTimeout() {
      this.stopTimer();
      this.handleNextClick(); // Просто переходим к следующему вопросу
  }

  private updateTimerDisplay() {
      const minutes = Math.floor(this.timeLeft / 60);
      const seconds = this.timeLeft % 60;
      this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      
      if (this.timeLeft <= 10) {
          this.timerDisplay.classList.add('timer-warning');
      } else {
          this.timerDisplay.classList.remove('timer-warning');
      }
  }

  private showFeedback(selectedIndex: number, correctIndex: number) {
    this.answersContainer.classList.add('answered');
    const labels = this.answersContainer.querySelectorAll('.answer-label');
    const questionData = this.currentQuestions[this.currentQuestionIndex];

    labels.forEach((label, index) => {
      if (index === correctIndex) {
        label.classList.add('correct');
      } else if (index === selectedIndex) {
        label.classList.add('incorrect');
      }
    });

    if (questionData.explanation) {
      this.explanationText.textContent = questionData.explanation;
      this.explanationText.classList.remove('hidden');
    }
  }


  private updateQuizNavigation() {
    this.questionCounter.textContent = `Вопрос ${this.currentQuestionIndex + 1} из ${this.currentQuestions.length}`;
    this.progressBar.style.width = `${((this.currentQuestionIndex + 1) / this.currentQuestions.length) * 100}%`;
    
    this.prevButton.disabled = this.currentQuestionIndex === 0;
    
    if (this.currentQuestionIndex === this.currentQuestions.length - 1) {
      this.nextButton.textContent = 'Завершить';
      this.nextButton.classList.add('finish');
    } else {
      this.nextButton.textContent = 'Далее';
      this.nextButton.classList.remove('finish');
    }
  }
  
  private navigateQuestion(direction: 1 | -1) {
    const newIndex = this.currentQuestionIndex + direction;
    if (newIndex >= 0 && newIndex < this.currentQuestions.length) {
        this.currentQuestionIndex = newIndex;
        this.displayQuestion();
    }
  }
  
  private handleNextClick() {
    this.stopTimer();
    if (this.currentQuestionIndex < this.currentQuestions.length - 1) {
        this.navigateQuestion(1);
    } else {
        this.finishTest();
    }
  }

  private finishTest() {
    this.stopTimer();
    let score = 0;
    this.userAnswers.forEach((answer, index) => {
      if (answer !== null && answer === this.currentQuestions[index].correctAnswer) {
        score++;
      }
    });

    this.scoreText.textContent = `${score} / ${this.currentQuestions.length}`;
    this.resultMessage.textContent = this.getResultMessage(score, this.currentQuestions.length);
    
    this.saveResult(score);
    this.showView('results');
  }
  
  private getResultMessage(score: number, total: number): string {
    if (total === 0) return "Тест пройден без вопросов.";
    const percentage = (score / total) * 100;
    if (percentage >= 90) return "Отличный результат!";
    if (percentage >= 70) return "Хорошая работа!";
    if (percentage >= 50) return "Неплохо, но можно лучше.";
    return "Стоит попробовать еще раз.";
  }

  private saveResult(score: number) {
    if (!this.currentTestKey) return;
    const result: TestResult = {
      studentName: this.currentStudent,
      testTitle: questionBank[this.currentTestKey].title,
      score: score,
      totalQuestions: this.currentQuestions.length,
      date: new Date().toLocaleString('ru-RU')
    };

    const history = this.getHistory();
    history.push(result);
    localStorage.setItem('quizHistory', JSON.stringify(history));
  }
  
  private getHistory(): TestResult[] {
    const historyJson = localStorage.getItem('quizHistory');
    return historyJson ? JSON.parse(historyJson) : [];
  }

  private showStats() {
    const history = this.getHistory();
    this.statsTableBody.innerHTML = '';
    
    if (history.length === 0) {
        this.statsTableBody.innerHTML = '<tr><td colspan="4">Пока нет ни одной записи.</td></tr>';
    } else {
        history.reverse().forEach(result => {
          const row = document.createElement('tr');
          row.innerHTML = `
            <td>${result.studentName}</td>
            <td>${result.testTitle}</td>
            <td>${result.score} / ${result.totalQuestions}</td>
            <td>${result.date}</td>
          `;
          this.statsTableBody.appendChild(row);
        });
    }
    
    this.showView('stats');
  }
  
  private clearStats() {
    if (confirm('Вы уверены, что хотите удалить всю историю тестов? Это действие необратимо.')) {
        localStorage.removeItem('quizHistory');
        this.showStats();
    }
  }
}

new QuizApp();
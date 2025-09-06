/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- Типы данных ---
type Difficulty = 'junior' | 'middle' | 'senior';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: Difficulty;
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

// --- База данных вопросов ---
const questionBank: Record<string, Test> = {
  'sql': {
    title: 'SQL',
    description: 'Проверьте свои знания в языке структурированных запросов.',
    questions: [
      { question: 'Какой оператор используется для извлечения данных из базы данных?', options: ['GET', 'SELECT', 'EXTRACT', 'OPEN'], correctAnswer: 1, explanation: 'Оператор SELECT используется для запроса данных из одного или нескольких источников в базе данных.', difficulty: 'junior' },
      { question: 'Какой оператор используется для фильтрации результатов?', options: ['WHERE', 'FILTER', 'HAVING', 'GROUP BY'], correctAnswer: 0, explanation: 'Предложение WHERE используется для фильтрации записей, которые удовлетворяют определенному условию.', difficulty: 'junior' },
      { question: 'Как отсортировать результаты по убыванию?', options: ['ORDER BY ... DESC', 'SORT BY ... DESC', 'ORDER BY ... ASC', 'GROUP BY ... DESC'], correctAnswer: 0, explanation: 'Ключевое слово DESC используется с ORDER BY для сортировки данных в порядке убывания.', difficulty: 'junior' },
      { question: 'Какая функция используется для подсчета количества строк?', options: ['SUM()', 'TOTAL()', 'COUNT()', 'AVG()'], correctAnswer: 2, explanation: 'Функция COUNT() возвращает количество строк, соответствующих указанному критерию.', difficulty: 'junior' },
      { question: 'Как вставить новые данные в таблицу?', options: ['ADD INTO', 'INSERT INTO', 'UPDATE', 'CREATE'], correctAnswer: 1, explanation: 'Оператор INSERT INTO используется для вставки новых записей в таблицу.', difficulty: 'junior' },
      { question: 'Как объединить таблицы?', options: ['COMBINE', 'MERGE', 'JOIN', 'UNION'], correctAnswer: 2, explanation: 'Оператор JOIN используется для объединения строк из двух или более таблиц на основе связанного столбца между ними.', difficulty: 'junior' },
      { question: 'Какой тип JOIN возвращает все записи из левой таблицы и совпадающие из правой?', options: ['INNER JOIN', 'FULL OUTER JOIN', 'RIGHT JOIN', 'LEFT JOIN'], correctAnswer: 3, explanation: 'LEFT JOIN возвращает все записи из левой таблицы (table1) и совпадающие записи из правой таблицы (table2). Результат - NULL справа, если нет совпадения.', difficulty: 'junior' },
      { question: 'Что делает оператор "LIKE"?', options: ['Сравнивает на точное равенство', 'Используется для поиска по шаблону', 'Объединяет строки', 'Вычисляет среднее'], correctAnswer: 1, explanation: 'Оператор LIKE используется в предложении WHERE для поиска указанного шаблона в столбце.', difficulty: 'junior' },
      { question: 'Какой оператор используется для обновления существующих записей?', options: ['MODIFY', 'CHANGE', 'INSERT', 'UPDATE'], correctAnswer: 3, explanation: 'Оператор UPDATE используется для изменения существующих записей в таблице.', difficulty: 'junior' },
      { question: 'Что делает `GROUP BY`?', options: ['Группирует строки с одинаковыми значениями в сводные строки', 'Сортирует результаты', 'Фильтрует сгруппированные данные', 'Объединяет таблицы'], correctAnswer: 0, explanation: 'Предложение GROUP BY группирует строки, имеющие одинаковые значения в указанных столбцах, в сводные строки.', difficulty: 'junior' },
      { question: 'Как удалить таблицу из базы данных?', options: ['DELETE TABLE', 'REMOVE TABLE', 'DROP TABLE', 'ERASE TABLE'], correctAnswer: 2, explanation: 'Оператор DROP TABLE используется для полного удаления таблицы, включая ее структуру и данные.', difficulty: 'middle' },
      { question: 'В чем разница между `WHERE` и `HAVING`?', options: ['Нет разницы', '`HAVING` фильтрует до группировки, `WHERE` - после', '`WHERE` фильтрует строки, `HAVING` - группы', '`WHERE` используется только с `SELECT`'], correctAnswer: 2, explanation: '`WHERE` применяется к отдельным строкам до их группировки. `HAVING` применяется к группам строк после их агрегации с помощью `GROUP BY`.', difficulty: 'middle' },
      { question: 'Какой оператор объединяет результаты двух и более `SELECT` запросов, удаляя дубликаты?', options: ['JOIN', 'COMBINE', 'UNION', 'UNION ALL'], correctAnswer: 2, explanation: 'Оператор `UNION` используется для объединения наборов результатов двух или более операторов `SELECT`, при этом он удаляет дублирующиеся строки.', difficulty: 'middle' },
      { question: 'Что такое первичный ключ (PRIMARY KEY)?', options: ['Ссылка на другую таблицу', 'Уникальный идентификатор для каждой записи в таблице', 'Индекс для ускорения поиска', 'Столбец с любыми данными'], correctAnswer: 1, explanation: 'PRIMARY KEY - это ограничение, которое уникально идентифицирует каждую запись в таблице. Он не должен содержать NULL значений.', difficulty: 'middle' },
      { question: 'Что такое CTE (Common Table Expression)?', options: ['Временный именованный набор результатов', 'Тип JOIN', 'Функция агрегации', 'Ограничение целостности'], correctAnswer: 0, explanation: 'CTE, определяемый с помощью `WITH`, позволяет создать временный, именованный набор результатов, который можно использовать в последующем `SELECT`, `INSERT`, `UPDATE` или `DELETE`.', difficulty: 'senior' },
      { question: 'Какая разница между `DELETE` и `TRUNCATE`?', options: ['Нет разницы', '`DELETE` удаляет строки по одной, `TRUNCATE` - все сразу и быстрее', '`TRUNCATE` можно отменить, `DELETE` - нет', '`DELETE` сбрасывает автоинкремент, `TRUNCATE` - нет'], correctAnswer: 1, explanation: '`DELETE` - это DML-операция, которая удаляет строки по одной и записывает это в лог, её можно использовать с `WHERE`. `TRUNCATE` - это DDL-операция, которая удаляет все строки, освобождая место, и обычно работает быстрее.', difficulty: 'senior' },
      { question: 'Для чего используются оконные функции (Window Functions)?', options: ['Для создания окон в интерфейсе', 'Для выполнения вычислений на наборе строк, связанных с текущей строкой', 'Для фильтрации данных', 'Для объединения таблиц'], correctAnswer: 1, explanation: 'Оконные функции, такие как `ROW_NUMBER()`, `RANK()`, `SUM() OVER (...)`, выполняют вычисления на наборе строк ("окне"), не схлопывая их в одну, как это делает `GROUP BY`.', difficulty: 'senior' },
    ],
  },
  'data-analysis': {
    title: 'Анализ данных',
    description: 'Основы и концепции анализа данных.',
    questions: [
      { question: 'Что такое среднее значение?', options: ['Наиболее частое значение', 'Центральное значение в отсортированном наборе', 'Сумма значений, деленная на их количество', 'Разница между макс. и мин. значением'], correctAnswer: 2, explanation: 'Среднее арифметическое - это сумма всех чисел в наборе данных, деленная на количество этих чисел.', difficulty: 'junior' },
      { question: 'Что такое медиана?', options: ['Наиболее частое значение', 'Центральное значение в отсортированном наборе', 'Сумма значений', 'Среднее значение'], correctAnswer: 1, explanation: 'Медиана - это значение, которое находится в середине отсортированного набора данных. Она делит набор данных на две равные половины.', difficulty: 'junior' },
      { question: 'Что такое мода?', options: ['Наиболее частое значение', 'Центральное значение', 'Сумма значений', 'Среднее значение'], correctAnswer: 0, explanation: 'Мода - это значение, которое встречается в наборе данных чаще всего.', difficulty: 'junior' },
      { question: 'В каком типе диаграммы лучше всего показать долю от целого?', options: ['Гистограмма', 'Линейный график', 'Круговая диаграмма', 'Диаграмма рассеяния'], correctAnswer: 2, explanation: 'Круговая диаграмма (Pie Chart) идеально подходит для визуализации того, как целое делится на части или проценты.', difficulty: 'junior' },
      { question: 'Что измеряет стандартное отклонение?', options: ['Центральную тенденцию', 'Разброс данных относительно среднего', 'Корреляцию', 'Выбросы'], correctAnswer: 1, explanation: 'Стандартное отклонение - это мера того, насколько значения в наборе данных разбросаны относительно их среднего значения.', difficulty: 'middle' },
      { question: 'Что такое выброс (outlier)?', options: ['Наиболее частое значение', 'Среднее значение', 'Значение, сильно отличающееся от других', 'Минимальное значение'], correctAnswer: 2, explanation: 'Выброс - это точка данных, которая значительно отличается от других наблюдений. Выбросы могут искажать статистические показатели.', difficulty: 'middle' },
      { question: 'Что показывает коэффициент корреляции Пирсона?', options: ['Причинно-следственную связь', 'Силу и направление линейной связи', 'Разброс данных', 'Центральную тенденцию'], correctAnswer: 1, explanation: 'Коэффициент корреляции Пирсона измеряет линейную зависимость между двумя наборами данных. Он варьируется от -1 до +1.', difficulty: 'middle' },
      { question: 'Что такое p-value в статистическом тесте?', options: ['Вероятность совершить ошибку I рода', 'Сила эффекта', 'Размер выборки', 'Среднее значение'], correctAnswer: 0, explanation: 'P-value — это вероятность получить наблюдаемые или еще более экстремальные результаты, если нулевая гипотеза верна. Если p-value меньше уровня значимости (альфа), нулевая гипотеза отвергается.', difficulty: 'senior' },
      { question: 'В чем разница между ковариацией и корреляцией?', options: ['Нет разницы', 'Корреляция - это нормированная ковариация', 'Ковариация измеряет только направление связи', 'Корреляция используется для категориальных данных'], correctAnswer: 1, explanation: 'Оба показателя измеряют взаимосвязь двух переменных. Однако ковариация не нормирована, и ее значение может быть любым. Корреляция нормирует ковариацию в диапазон от -1 до 1, что позволяет сравнивать силу связи между разными парами переменных.', difficulty: 'senior' },
    ],
  },
  'python': {
    title: 'Python',
    description: 'Основы языка программирования Python.',
    questions: [
        { question: 'Как создать список в Python?', options: ['list = ()', 'list = []', 'list = {}', 'list = <>'], correctAnswer: 1, explanation: 'Списки в Python создаются с помощью квадратных скобок `[]`.', difficulty: 'junior' },
        { question: 'Какой метод добавляет элемент в конец списка?', options: ['.add()', '.push()', '.append()', '.insert()'], correctAnswer: 2, explanation: 'Метод `.append()` используется для добавления одного элемента в конец списка.', difficulty: 'junior' },
        { question: 'Что вернет `range(3)`?', options: ['[0, 1, 2, 3]', '[1, 2, 3]', '[0, 1, 2]', '(0, 1, 2)'], correctAnswer: 2, explanation: '`range(3)` создает последовательность чисел от 0 до 2 (не включая 3). При преобразовании в список это будет `[0, 1, 2]`.', difficulty: 'junior' },
        { question: 'Какой оператор используется для проверки принадлежности элемента последовательности?', options: ['is', 'in', 'exists', 'contains'], correctAnswer: 1, explanation: 'Оператор `in` возвращает `True`, если элемент присутствует в последовательности (списке, кортеже, строке), и `False` в противном случае.', difficulty: 'junior' },
        { question: 'Какой тип данных является неизменяемым (immutable)?', options: ['list', 'dict', 'set', 'tuple'], correctAnswer: 3, explanation: 'Кортежи (tuple) являются неизменяемыми. Это означает, что после создания их элементы нельзя изменить, добавить или удалить.', difficulty: 'middle' },
        { question: 'Как получить доступ к значению в словаре по ключу "name"?', options: ['dict.get("name")', 'dict["name"]', 'Оба варианта верны', 'Ни один из вариантов'], correctAnswer: 2, explanation: 'Оба способа работают. `dict["name"]` вызовет ошибку, если ключа нет, а `dict.get("name")` вернет `None`.', difficulty: 'middle' },
        { question: 'Как называется блок для обработки ошибок в Python?', options: ['try...except', 'try...catch', 'do...while', 'if...error'], correctAnswer: 0, explanation: 'Python использует конструкцию `try...except` для перехвата и обработки исключений (ошибок).', difficulty: 'middle' },
        { question: 'Что такое `lambda` функция?', options: ['Многострочная функция', 'Глобальная функция', 'Анонимная однострочная функция', 'Метод класса'], correctAnswer: 2, explanation: 'Лямбда-функция - это небольшая анонимная функция, которая может иметь любое количество аргументов, но только одно выражение.', difficulty: 'middle' },
        { question: 'Что такое list comprehension (списковое включение)?', options: ['Способ создания циклов', 'Встроенная функция для сортировки', 'Краткий способ создания списков', 'Метод для объединения списков'], correctAnswer: 2, explanation: 'List comprehension предлагает более короткий синтаксис для создания списков на основе существующих списков или других итерируемых объектов.', difficulty: 'middle' },
        { question: 'Что такое декоратор в Python?', options: ['Способ украшения текста', 'Функция, которая принимает другую функцию и расширяет её поведение', 'Тип данных для хранения цветов', 'Встроенный модуль для графики'], correctAnswer: 1, explanation: 'Декоратор — это синтаксический сахар, который позволяет обернуть одну функцию в другую для расширения её функциональности без изменения её исходного кода.', difficulty: 'senior' },
        { question: 'В чем разница между `==` и `is`?', options: ['Нет разницы', '`is` сравнивает id объектов, `==` - их значения', '`==` сравнивает id объектов, `is` - их значения', '`is` используется только для чисел'], correctAnswer: 1, explanation: 'Оператор `==` проверяет равенство значений двух объектов. Оператор `is` проверяет, ссылаются ли две переменные на один и тот же объект в памяти.', difficulty: 'senior' },
        { question: 'Что такое GIL (Global Interpreter Lock) в CPython?', options: ['Библиотека для графики', 'Механизм, который не позволяет нескольким потокам выполнять байт-код Python одновременно', 'Инструмент для отладки', 'Система управления пакетами'], correctAnswer: 1, explanation: 'GIL — это мьютекс, который защищает доступ к объектам Python, предотвращая одновременное выполнение байт-кода Python несколькими потоками в одном процессе, что влияет на параллелизм.', difficulty: 'senior' },
    ],
  },
  'pandas': {
    title: 'Pandas',
    description: 'Библиотека Python для обработки и анализа данных.',
    questions: [
        { question: 'Какой объект является основной структурой данных в Pandas?', options: ['List', 'Array', 'DataFrame', 'Dictionary'], correctAnswer: 2, explanation: 'DataFrame - это двумерная табличная структура данных с метками осей (строк и столбцов), являющаяся основным инструментом в Pandas.', difficulty: 'junior' },
        { question: 'Как прочитать CSV-файл в DataFrame?', options: ['pd.read_csv()', 'pd.open_csv()', 'pd.load_csv()', 'pd.csv_reader()'], correctAnswer: 0, explanation: 'Функция `read_csv()` является стандартным и наиболее распространенным способом для чтения данных из CSV-файлов.', difficulty: 'junior' },
        { question: 'Какой метод используется для просмотра первых N строк DataFrame?', options: ['.first(N)', '.head(N)', '.top(N)', '.show(N)'], correctAnswer: 1, explanation: 'Метод `.head(N)` (по умолчанию N=5) возвращает первые N строк для быстрой проверки данных.', difficulty: 'junior' },
        { question: 'Как выбрать один столбец "age" из DataFrame `df`?', options: ['df.age', 'df["age"]', 'Оба варианта верны', 'df.get("age")'], correctAnswer: 2, explanation: 'Оба синтаксиса, `df.age` (атрибутный доступ) и `df["age"]` (словарный доступ), используются для выбора столбца. Второй вариант предпочтительнее, если имя столбца содержит пробелы или совпадает с именем метода.', difficulty: 'junior' },
        { question: 'Что делает метод `.isnull().sum()`?', options: ['Суммирует все значения в DataFrame', 'Считает количество пропущенных значений в каждом столбце', 'Удаляет строки с пропусками', 'Заполняет пропуски нулями'], correctAnswer: 1, explanation: '`.isnull()` возвращает DataFrame с булевыми значениями (True для NaN), а `.sum()` затем суммирует эти True (считая их за 1) по каждому столбцу.', difficulty: 'middle' },
        { question: 'Как отфильтровать строки, где значение в столбце "score" больше 50?', options: ['df[df["score"] > 50]', 'df.filter("score" > 50)', 'df.where("score" > 50)', 'df.select(df.score > 50)'], correctAnswer: 0, explanation: 'Булево индексирование `df[df["column"] > 50]` является стандартным способом фильтрации строк по условию.', difficulty: 'middle' },
        { question: 'Какой метод используется для группировки данных в Pandas?', options: ['.group()', '.aggregate()', '.groupby()', '.combine()'], correctAnswer: 2, explanation: 'Метод `.groupby()` используется для разделения данных на группы на основе некоторых критериев для последующей агрегации или трансформации.', difficulty: 'middle' },
        { question: 'В чем разница между `.loc` и `.iloc`?', options: ['Нет разницы', '`.loc` - по меткам, `.iloc` - по целочисленным индексам', '`.iloc` - по меткам, `.loc` - по целочисленным индексам', '`.loc` быстрее'], correctAnswer: 1, explanation: '`.loc` используется для доступа к группе строк и столбцов по меткам или булевому массиву. `.iloc` используется для доступа к данным по их целочисленным позициям (от 0 до length-1).', difficulty: 'senior' },
        { question: 'Как объединить два DataFrame `df1` и `df2` по общему столбцу?', options: ['pd.concat([df1, df2])', 'df1.append(df2)', 'pd.merge(df1, df2)', 'df1.join(df2, on="key")'], correctAnswer: 2, explanation: '`pd.merge()` — это основная функция для объединения DataFrame в стиле баз данных (аналог JOIN в SQL). `concat` используется для простого соединения по оси, а `join` — для объединения по индексам.', difficulty: 'senior' },
    ],
  },
  'data-visualization': {
    title: 'Визуализация данных',
    description: 'Принципы и инструменты для графического представления данных.',
    questions: [
        { question: 'Какой тип графика лучше всего подходит для демонстрации тренда во времени?', options: ['Круговая диаграмма', 'Гистограмма', 'Линейный график', 'Диаграмма рассеяния'], correctAnswer: 2, explanation: 'Линейный график идеально подходит для отслеживания изменений непрерывных данных на протяжении определенного периода времени.', difficulty: 'junior' },
        { question: 'Какая диаграмма используется для изучения распределения одной числовой переменной?', options: ['Столбчатая диаграмма', 'Гистограмма', 'Диаграмма рассеяния', 'Линейный график'], correctAnswer: 1, explanation: 'Гистограмма разбивает данные на интервалы (бины) и показывает, сколько наблюдений попадает в каждый интервал, что позволяет увидеть форму распределения.', difficulty: 'junior' },
        { question: 'Для чего используется диаграмма рассеяния (scatter plot)?', options: ['Для сравнения категорий', 'Для показа долей от целого', 'Для изучения взаимосвязи между двумя числовыми переменными', 'Для отслеживания трендов'], correctAnswer: 2, explanation: 'Диаграмма рассеяния отображает значения двух переменных в виде точек на декартовой плоскости, что помогает выявить корреляцию или другие зависимости между ними.', difficulty: 'middle' },
        { question: 'Какая из этих библиотек Python НЕ является библиотекой для визуализации?', options: ['Matplotlib', 'Seaborn', 'Plotly', 'NumPy'], correctAnswer: 3, explanation: 'NumPy - это фундаментальная библиотека для научных вычислений в Python, но она не предназначена для создания графиков. Matplotlib, Seaborn и Plotly - популярные библиотеки для визуализации.', difficulty: 'middle' },
        { question: 'Что такое "ящик с усами" (box plot)?', options: ['График для временных рядов', 'График для показа долей', 'График для визуализации распределения через квартили', 'График для корреляции'], correctAnswer: 2, explanation: 'Box plot наглядно показывает медиану, квартили (25-й и 75-й перцентили), диапазон и выбросы, что делает его отличным инструментом для сравнения распределений.', difficulty: 'senior' },
        { question: 'В чем основное преимущество библиотеки Seaborn перед Matplotlib?', options: ['Она быстрее', 'У нее более привлекательные стили по умолчанию и высокоуровневые функции для сложных графиков', 'Она интерактивная', 'Она лучше работает с большими данными'], correctAnswer: 1, explanation: 'Seaborn является надстройкой над Matplotlib и предоставляет более простой интерфейс для создания сложных статистических графиков (например, violin plots, heatmaps) с лучшей эстетикой по умолчанию.', difficulty: 'senior' },
    ],
  },
  'machine-learning': {
    title: 'Основы машинного обучения',
    description: 'Базовые концепции и терминология машинного обучения.',
    questions: [
        { question: 'Какая задача МО заключается в предсказании категориальной метки (например, "спам" или "не спам")?', options: ['Регрессия', 'Кластеризация', 'Классификация', 'Понижение размерности'], correctAnswer: 2, explanation: 'Классификация - это тип обучения с учителем, где модель учится предсказывать дискретные классы или категории.', difficulty: 'junior' },
        { question: 'Что такое "обучение с учителем" (supervised learning)?', options: ['Обучение на данных без меток', 'Обучение на данных, где есть и входные данные, и правильные ответы', 'Обучение методом проб и ошибок', 'Обучение поиску скрытых структур'], correctAnswer: 1, explanation: 'В обучении с учителем алгоритм "учится" на наборе данных, где каждый пример имеет метку (правильный ответ), чтобы делать предсказания на новых данных.', difficulty: 'junior' },
        { question: 'Задача предсказания непрерывного значения (например, цены дома) называется...', options: ['Регрессия', 'Кластеризация', 'Классификация', 'Ассоциация'], correctAnswer: 0, explanation: 'Регрессия - это задача обучения с учителем, целью которой является предсказание непрерывного числового значения.', difficulty: 'junior' },
        { question: 'Разделение данных на группы без предварительных меток - это задача...', options: ['Регрессии', 'Классификации', 'Кластеризации', 'Обучения с подкреплением'], correctAnswer: 2, explanation: 'Кластеризация - это тип обучения без учителя, который группирует похожие объекты данных вместе, не имея заранее известных меток.', difficulty: 'middle' },
        { question: 'Что такое "переобучение" (overfitting)?', options: ['Модель слишком простая', 'Модель идеально работает на новых данных', 'Модель хорошо работает на обучающих данных, но плохо на новых', 'Данных для обучения слишком мало'], correctAnswer: 2, explanation: 'Переобучение происходит, когда модель слишком хорошо "заучивает" обучающие данные, включая шум, и теряет способность к обобщению на новых, невиданных ранее данных.', difficulty: 'middle' },
        { question: 'Что такое "валидационная выборка"?', options: ['Данные для обучения модели', 'Данные для финальной оценки модели', 'Часть данных для настройки гиперпараметров модели', 'Все данные'], correctAnswer: 2, explanation: 'Данные обычно делят на 3 части: обучающую (training), валидационную (validation) и тестовую (testing). Валидационная выборка используется для подбора оптимальных гиперпараметров модели, чтобы избежать переобучения под тестовую выборку.', difficulty: 'senior' },
        { question: 'Какой из этих алгоритмов не является методом обучения с учителем?', options: ['Линейная регрессия', 'k-Means', 'Метод опорных векторов (SVM)', 'Случайный лес'], correctAnswer: 1, explanation: 'k-Means (k-средних) — это популярный алгоритм кластеризации, который относится к обучению без учителя. Остальные три — это алгоритмы обучения с учителем.', difficulty: 'senior' },
    ],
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
  private speechSynthesisEnabled: boolean = true;
  private preferredVoice: SpeechSynthesisVoice | null = null;
  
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
  private toggleSpeechButton: HTMLButtonElement;
  
  private scoreText: HTMLElement;
  private resultMessage: HTMLElement;
  
  private statsTableBody: HTMLElement;
  
  private difficultyModal: HTMLElement;
  private difficultyButtonsContainer: HTMLElement;
  private cancelDifficultyButton: HTMLButtonElement;

  constructor() {
    this.cacheDOMElements();
    this.addEventListeners();
    this.initializeSpeechSynthesis();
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
    this.toggleSpeechButton = document.getElementById('toggle-speech-button') as HTMLButtonElement;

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
    this.toggleSpeechButton.addEventListener('click', this.toggleSpeech.bind(this));
    
    document.getElementById('show-stats-button')!.addEventListener('click', () => this.showStats());
    document.getElementById('back-to-tests-from-stats-button')!.addEventListener('click', () => this.showView('test-selection'));
    document.getElementById('clear-stats-button')!.addEventListener('click', () => this.clearStats());

    document.getElementById('return-to-selection-button')!.addEventListener('click', () => this.showView('test-selection'));
    document.getElementById('back-to-tests-button')!.addEventListener('click', () => {
        if (confirm('Вы уверены, что хотите прервать тест? Прогресс не будет сохранен.')) {
            this.stopSpeaking();
            this.stopTimer();
            this.showView('test-selection');
        }
    });
  }

  private initializeSpeechSynthesis() {
    const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        const russianVoices = voices.filter(v => v.lang === 'ru-RU');

        // Устанавливаем приоритеты для выбора "лучшего" голоса
        this.preferredVoice = 
            // 1. Ищем высококачественные голоса по имени
            russianVoices.find(v => v.name.includes('Milena') || v.name.includes('Yandex')) ||
            // 2. Ищем "локальные" голоса (часто более качественные)
            russianVoices.find(v => v.localService) ||
            // 3. Берем любой доступный русский голос
            russianVoices[0] ||
            null;
    };

    // `getVoices` может быть асинхронным, поэтому используем `onvoiceschanged`
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }
    loadVoices(); // Попытка загрузить сразу

    const savedPreference = localStorage.getItem('speechEnabled');
    this.speechSynthesisEnabled = savedPreference !== 'false';
    this.updateSpeechButtonUI();
  }

  private speak(text: string) {
      if (!this.speechSynthesisEnabled || !text) return;
      this.stopSpeaking();

      const utterance = new SpeechSynthesisUtterance(text);
      if (this.preferredVoice) {
          utterance.voice = this.preferredVoice;
      }
      utterance.lang = 'ru-RU';
      window.speechSynthesis.speak(utterance);
  }
  
  private stopSpeaking() {
      if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
      }
  }

  private toggleSpeech() {
      this.speechSynthesisEnabled = !this.speechSynthesisEnabled;
      localStorage.setItem('speechEnabled', String(this.speechSynthesisEnabled));
      if (!this.speechSynthesisEnabled) {
          this.stopSpeaking();
      }
      this.updateSpeechButtonUI();
  }

  private updateSpeechButtonUI() {
    if (this.speechSynthesisEnabled) {
        this.toggleSpeechButton.classList.remove('speech-off');
        this.toggleSpeechButton.title = 'Выключить озвучку';
        this.toggleSpeechButton.innerHTML = '🔊';
    } else {
        this.toggleSpeechButton.classList.add('speech-off');
        this.toggleSpeechButton.title = 'Включить озвучку';
        this.toggleSpeechButton.innerHTML = '🔇';
    }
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
    const allQuestions = questionBank[this.currentTestKey].questions;
    let questionPool: Question[] = [];

    // Фильтруем вопросы строго по грейдам
    switch (difficulty) {
      case 'junior':
        questionPool = allQuestions.filter(q => q.difficulty === 'junior');
        break;
      case 'middle':
        questionPool = allQuestions.filter(q => q.difficulty === 'junior' || q.difficulty === 'middle');
        break;
      case 'senior':
        questionPool = allQuestions; // все вопросы
        break;
    }
    
    const questionCount = Math.min(20, questionPool.length);
    // Гарантируем отсутствие повторений, перемешивая и выбирая первые N
    this.currentQuestions = [...questionPool].sort(() => 0.5 - Math.random()).slice(0, questionCount);
    
    this.userAnswers = new Array(this.currentQuestions.length).fill(null);
    this.currentQuestionIndex = 0;
    
    this.quizTitle.textContent = questionBank[this.currentTestKey].title;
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
    this.speak(questionData.question);
    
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
      this.showFeedback(previouslySelectedAnswer);
      const radioToCheck = this.answersContainer.querySelector<HTMLInputElement>(`input[value="${previouslySelectedAnswer}"]`);
      if(radioToCheck) radioToCheck.checked = true;
    } else {
      this.answersContainer.querySelectorAll('input[name="answer"]').forEach(input => {
        input.addEventListener('change', (e) => {
          const target = e.target as HTMLInputElement;
          const selectedIndex = parseInt(target.value);
          this.userAnswers[this.currentQuestionIndex] = selectedIndex;
          this.stopTimer();
          this.showFeedback(selectedIndex);
          
          const isCorrect = selectedIndex === questionData.correctAnswer;
          if (isCorrect) {
              setTimeout(() => {
                  this.handleNextClick();
              }, 1000); // 1-секундная задержка для правильного ответа
          }
        });
      });
    }

    this.updateQuizNavigation();
    this.startTimer();
  }
  
  private startTimer() {
      this.stopTimer();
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

  private showFeedback(selectedIndex: number) {
    this.answersContainer.classList.add('answered');
    const labels = this.answersContainer.querySelectorAll('.answer-label');
    const questionData = this.currentQuestions[this.currentQuestionIndex];
    const correctIndex = questionData.correctAnswer;
    const isCorrect = selectedIndex === correctIndex;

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
      if (!isCorrect) {
          this.speak(questionData.explanation); // Озвучиваем объяснение при ошибке
      }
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
    this.stopSpeaking();
    const newIndex = this.currentQuestionIndex + direction;
    if (newIndex >= 0 && newIndex < this.currentQuestions.length) {
        this.currentQuestionIndex = newIndex;
        this.displayQuestion();
    }
  }
  
  private handleNextClick() {
    this.stopSpeaking();
    this.stopTimer();
    if (this.currentQuestionIndex < this.currentQuestions.length - 1) {
        this.navigateQuestion(1);
    } else {
        this.finishTest();
    }
  }

  private finishTest() {
    this.stopSpeaking();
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
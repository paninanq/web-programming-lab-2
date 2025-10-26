// Класс для управления задачами
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.currentSort = 'date-asc';
        this.currentSearch = '';
        
        this.init();
    }
    
    // Инициализация приложения
    init() {
        this.createAppStructure();
        this.renderTasks();
        this.setupEventListeners();
    }
    
    // Создание структуры приложения
    createAppStructure() {
        const appContainer = document.getElementById('app');
        
        // Основной контейнер
        const appWrapper = document.createElement('div');
        appWrapper.className = 'app-container';
        
        // Заголовок приложения
        const header = document.createElement('header');
        header.className = 'app-header';
        
        const title = document.createElement('h1');
        title.className = 'app-title';
        title.textContent = 'To-Do List';
        
        const subtitle = document.createElement('p');
        subtitle.className = 'app-subtitle';
        subtitle.textContent = 'Планирование задач';
        
        header.appendChild(title);
        header.appendChild(subtitle);
        
        // Боковая панель
        const sidebar = document.createElement('aside');
        sidebar.className = 'sidebar';
        
        // Форма добавления задачи
        const addTaskSection = document.createElement('section');
        
        const addTaskTitle = document.createElement('h2');
        addTaskTitle.className = 'section-title';
        addTaskTitle.textContent = 'Новая задача';
        
        const taskForm = document.createElement('form');
        taskForm.className = 'task-form';
        
        // Поле для названия задачи
        const textGroup = document.createElement('div');
        textGroup.className = 'form-group';
        
        const textLabel = document.createElement('label');
        textLabel.className = 'form-label';
        textLabel.textContent = 'Название задачи';
        
        const taskInput = document.createElement('input');
        taskInput.type = 'text';
        taskInput.className = 'form-input';
        taskInput.placeholder = 'Что нужно сделать?';
        
        textGroup.appendChild(textLabel);
        textGroup.appendChild(taskInput);
        
        // Поле для даты
        const dateGroup = document.createElement('div');
        dateGroup.className = 'form-group';
        
        const dateLabel = document.createElement('label');
        dateLabel.className = 'form-label';
        dateLabel.textContent = 'Дата выполнения';
        
        const dateInput = document.createElement('input');
        dateInput.type = 'date';
        dateInput.className = 'form-input';
        
        dateGroup.appendChild(dateLabel);
        dateGroup.appendChild(dateInput);
        
        // Кнопка добавления
        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.className = 'btn btn-primary';
        
        const addIcon = document.createElement('span');
        addIcon.textContent = '➕';
        
        const addText = document.createElement('span');
        addText.textContent = 'Добавить задачу';
        
        addButton.appendChild(addIcon);
        addButton.appendChild(addText);
        
        taskForm.appendChild(textGroup);
        taskForm.appendChild(dateGroup);
        taskForm.appendChild(addButton);
        
        addTaskSection.appendChild(addTaskTitle);
        addTaskSection.appendChild(taskForm);
        
        // Панель управления
        const controlsSection = document.createElement('section');
        controlsSection.className = 'controls-section';
        
        const controlsTitle = document.createElement('h2');
        controlsTitle.className = 'section-title';
        controlsTitle.textContent = 'Фильтры';
        
        const controlGroup = document.createElement('div');
        controlGroup.className = 'control-group';
        
        // Фильтр по статусу
        const filterGroup = document.createElement('div');
        filterGroup.className = 'form-group';
        
        const filterLabel = document.createElement('label');
        filterLabel.className = 'form-label';
        filterLabel.textContent = 'Статус задач';
        
        const filterSelect = document.createElement('select');
        filterSelect.className = 'form-select';
        
        const filterOptions = [
            { value: 'all', text: 'Все задачи' },
            { value: 'active', text: 'Только активные' },
            { value: 'completed', text: 'Только выполненные' }
        ];
        
        filterOptions.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.text;
            filterSelect.appendChild(optionElement);
        });
        
        filterGroup.appendChild(filterLabel);
        filterGroup.appendChild(filterSelect);
        
        // Сортировка
        const sortGroup = document.createElement('div');
        sortGroup.className = 'form-group';
        
        const sortLabel = document.createElement('label');
        sortLabel.className = 'form-label';
        sortLabel.textContent = 'Сортировка';
        
        const sortSelect = document.createElement('select');
        sortSelect.className = 'form-select';
        
        const sortOptions = [
            { value: 'date-asc', text: 'По дате (сначала старые)' },
            { value: 'date-desc', text: 'По дате (сначала новые)' },
            { value: 'name', text: 'По названию (А-Я)' },
        ];
        
        sortOptions.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.text;
            sortSelect.appendChild(optionElement);
        });
        
        sortGroup.appendChild(sortLabel);
        sortGroup.appendChild(sortSelect);
        
        controlGroup.appendChild(filterGroup);
        controlGroup.appendChild(sortGroup);
        
        controlsSection.appendChild(controlsTitle);
        controlsSection.appendChild(controlGroup);
        
        // Статистика
        const statsSection = document.createElement('section');
        statsSection.className = 'stats-section';
        
        const statsTitle = document.createElement('h2');
        statsTitle.className = 'section-title';
        statsTitle.textContent = 'Статистика';
        
        const statsList = document.createElement('div');
        
        const totalTasks = document.createElement('div');
        totalTasks.className = 'stat-item';
        
        const totalLabel = document.createElement('span');
        totalLabel.textContent = 'Всего задач:';
        
        const totalValue = document.createElement('span');
        totalValue.className = 'stat-value';
        
        totalTasks.appendChild(totalLabel);
        totalTasks.appendChild(totalValue);
        
        const completedTasks = document.createElement('div');
        completedTasks.className = 'stat-item';
        
        const completedLabel = document.createElement('span');
        completedLabel.textContent = 'Выполнено:';
        
        const completedValue = document.createElement('span');
        completedValue.className = 'stat-value';
        
        completedTasks.appendChild(completedLabel);
        completedTasks.appendChild(completedValue);
        
        const pendingTasks = document.createElement('div');
        pendingTasks.className = 'stat-item';
        
        const pendingLabel = document.createElement('span');
        pendingLabel.textContent = 'Осталось:';
        
        const pendingValue = document.createElement('span');
        pendingValue.className = 'stat-value';
        
        pendingTasks.appendChild(pendingLabel);
        pendingTasks.appendChild(pendingValue);
        
        statsList.appendChild(totalTasks);
        statsList.appendChild(completedTasks);
        statsList.appendChild(pendingTasks);
        
        statsSection.appendChild(statsTitle);
        statsSection.appendChild(statsList);
        
        // Сборка боковой панели
        sidebar.appendChild(addTaskSection);
        sidebar.appendChild(controlsSection);
        sidebar.appendChild(statsSection);
        
        // Основное содержимое
        const mainContent = document.createElement('main');
        mainContent.className = 'main-content';
        
        // Панель инструментов
        const toolbar = document.createElement('div');
        toolbar.className = 'toolbar';
        
        const searchBox = document.createElement('div');
        searchBox.className = 'search-box';
        
        const searchIcon = document.createElement('span');
        searchIcon.className = 'search-icon';
        searchIcon.textContent = '🔍';
        
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.className = 'search-input';
        searchInput.placeholder = 'Поиск задач...';
        
        searchBox.appendChild(searchIcon);
        searchBox.appendChild(searchInput);
        
        toolbar.appendChild(searchBox);
        
        // Контейнер задач
        const tasksContainer = document.createElement('div');
        tasksContainer.className = 'tasks-container';
        
        const tasksHeader = document.createElement('div');
        tasksHeader.className = 'tasks-header';
        
        const tasksTitle = document.createElement('h2');
        tasksTitle.className = 'tasks-title';
        tasksTitle.textContent = 'Мои задачи';
        
        const tasksCount = document.createElement('span');
        tasksCount.className = 'tasks-count';
        
        tasksHeader.appendChild(tasksTitle);
        tasksHeader.appendChild(tasksCount);
        
        const tasksGrid = document.createElement('div');
        tasksGrid.className = 'tasks-grid';
        
        tasksContainer.appendChild(tasksHeader);
        tasksContainer.appendChild(tasksGrid);
        
        // Сборка основного содержимого
        mainContent.appendChild(toolbar);
        mainContent.appendChild(tasksContainer);
        
        // Сборка всего приложения
        appWrapper.appendChild(header);
        appWrapper.appendChild(sidebar);
        appWrapper.appendChild(mainContent);
        
        appContainer.appendChild(appWrapper);
        
        // Сохранение ссылок на важные элементы
        this.taskInput = taskInput;
        this.dateInput = dateInput;
        this.addButton = addButton;
        this.searchInput = searchInput;
        this.filterSelect = filterSelect;
        this.sortSelect = sortSelect;
        this.tasksGrid = tasksGrid;
        this.tasksCount = tasksCount;
        this.totalValue = totalValue;
        this.completedValue = completedValue;
        this.pendingValue = pendingValue;
    }
    
    // Настройка обработчиков событий
    setupEventListeners() {
        // Добавление задачи
        this.addButton.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        
        // Фильтрация, сортировка и поиск
        this.filterSelect.addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.renderTasks();
        });
        
        this.sortSelect.addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderTasks();
        });
        
        this.searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            this.renderTasks();
        });
    }
    
    // Добавление новой задачи
    addTask() {
        const text = this.taskInput.value.trim();
        const date = this.dateInput.value;
        
        if (!text) {
            alert('Пожалуйста, введите текст задачи');
            return;
        }
        
        const task = {
            id: Date.now(),
            text: text,
            date: date || new Date().toISOString().split('T')[0],
            completed: false
        };
        
        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        
        // Очистка полей ввода
        this.taskInput.value = '';
        this.dateInput.value = '';
        this.taskInput.focus();
    }
    
    // Удаление задачи
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
    }
    
    // Переключение статуса выполнения задачи
    toggleTask(id) {
        this.tasks = this.tasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        this.saveTasks();
        this.renderTasks();
    }
    
    // Редактирование задачи
    editTask(id, newText, newDate) {
        this.tasks = this.tasks.map(task => 
            task.id === id ? { ...task, text: newText, date: newDate } : task
        );
        this.saveTasks();
        this.renderTasks();
    }
    
    // Отображение задач
    renderTasks() {
        // Очистка списка
        while (this.tasksGrid.firstChild) {
            this.tasksGrid.removeChild(this.tasksGrid.firstChild);
        }
        
        // Фильтрация, поиск и сортировка задач
        let filteredTasks = this.tasks.filter(task => {
            // Фильтрация по статусу
            if (this.currentFilter === 'active' && task.completed) return false;
            if (this.currentFilter === 'completed' && !task.completed) return false;
            
            // Поиск по тексту
            if (this.currentSearch && !task.text.toLowerCase().includes(this.currentSearch)) {
                return false;
            }
            
            return true;
        });
        
        // Сортировка
        filteredTasks.sort((a, b) => {
            switch (this.currentSort) {
                case 'date-asc':
                    return new Date(a.date) - new Date(b.date);
                case 'date-desc':
                    return new Date(b.date) - new Date(a.date);
                case 'name':
                    return a.text.localeCompare(b.text);
                default:
                    return 0;
            }
        });
        
        // Обновление статистики
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        
        this.tasksCount.textContent = `${filteredTasks.length}`;
        this.totalValue.textContent = totalTasks;
        this.completedValue.textContent = completedTasks;
        this.pendingValue.textContent = pendingTasks;
        
        // Отображение состояния пустого списка
        if (filteredTasks.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            
            const emptyIcon = document.createElement('div');
            emptyIcon.className = 'empty-icon';
            emptyIcon.textContent = '📝';
            
            const emptyText = document.createElement('p');
            emptyText.className = 'empty-text';
            emptyText.textContent = this.tasks.length === 0 
                ? 'У вас пока нет задач. Добавьте первую задачу!' 
                : 'Задачи не найдены. Попробуйте изменить фильтры или поисковый запрос.';
            
            emptyState.appendChild(emptyIcon);
            emptyState.appendChild(emptyText);
            this.tasksGrid.appendChild(emptyState);
            return;
        }
        
        // Создание элементов задач
        filteredTasks.forEach(task => {
            const taskCard = document.createElement('div');
            taskCard.className = `task-card ${task.completed ? 'completed' : ''}`;
            taskCard.draggable = true;
            taskCard.dataset.id = task.id;
            
            // Чекбокс выполнения
            const checkbox = document.createElement('div');
            checkbox.className = `task-checkbox ${task.completed ? 'checked' : ''}`;
            if (task.completed) {
                checkbox.textContent = '✓';
            }
            checkbox.addEventListener('click', () => this.toggleTask(task.id));
            
            // Содержимое задачи
            const taskContent = document.createElement('div');
            taskContent.className = 'task-content';
            
            const taskText = document.createElement('div');
            taskText.className = 'task-text';
            taskText.textContent = task.text;
            
            const taskDate = document.createElement('div');
            taskDate.className = 'task-date';
            
            const dateIcon = document.createElement('span');
            dateIcon.textContent = '📅';
            
            const dateText = document.createElement('span');
            dateText.textContent = this.formatDate(task.date);
            
            taskDate.appendChild(dateIcon);
            taskDate.appendChild(dateText);
            
            taskContent.appendChild(taskText);
            taskContent.appendChild(taskDate);
            
            // Кнопки действий
            const taskActions = document.createElement('div');
            taskActions.className = 'task-actions';
            
            const editButton = document.createElement('button');
            editButton.className = 'btn-icon';
            editButton.textContent = '✏️';
            editButton.title = 'Редактировать';
            editButton.addEventListener('click', () => this.startEditTask(taskCard, task));
            
            const deleteButton = document.createElement('button');
            deleteButton.className = 'btn-icon';
            deleteButton.textContent = '🗑️';
            deleteButton.title = 'Удалить';
            deleteButton.addEventListener('click', () => this.deleteTask(task.id));
            
            taskActions.appendChild(editButton);
            taskActions.appendChild(deleteButton);
            
            // Сборка карточки задачи
            taskCard.appendChild(checkbox);
            taskCard.appendChild(taskContent);
            taskCard.appendChild(taskActions);
            
            // Добавление в сетку
            this.tasksGrid.appendChild(taskCard);
        });
        
        // Настройка drag-and-drop
        this.setupDragAndDrop();
    }
    
    // Начало редактирования задачи
    startEditTask(taskCard, task) {
        // Создание полей для редактирования
        const taskContent = taskCard.querySelector('.task-content');
        
        // Очистка содержимого
        while (taskContent.firstChild) {
            taskContent.removeChild(taskContent.firstChild);
        }
        
        const editTextInput = document.createElement('input');
        editTextInput.type = 'text';
        editTextInput.value = task.text;
        editTextInput.className = 'form-input';
        
        const editDateInput = document.createElement('input');
        editDateInput.type = 'date';
        editDateInput.value = task.date;
        editDateInput.className = 'form-input';
        
        taskContent.appendChild(editTextInput);
        taskContent.appendChild(editDateInput);
        
        // Обновление кнопок действий
        const taskActions = taskCard.querySelector('.task-actions');
        while (taskActions.firstChild) {
            taskActions.removeChild(taskActions.firstChild);
        }
        
        const saveButton = document.createElement('button');
        saveButton.className = 'btn-icon';
        saveButton.textContent = '💾';
        saveButton.title = 'Сохранить';
        saveButton.addEventListener('click', () => {
            this.editTask(task.id, editTextInput.value, editDateInput.value);
        });
        
        const cancelButton = document.createElement('button');
        cancelButton.className = 'btn-icon';
        cancelButton.textContent = '❌';
        cancelButton.title = 'Отмена';
        cancelButton.addEventListener('click', () => this.renderTasks());
        
        taskActions.appendChild(saveButton);
        taskActions.appendChild(cancelButton);
        
        // Фокус на поле ввода текста
        editTextInput.focus();
    }
    
    // Настройка drag-and-drop
    setupDragAndDrop() {
        const taskCards = this.tasksGrid.querySelectorAll('.task-card');
        
        taskCards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', card.dataset.id);
                setTimeout(() => {
                    card.classList.add('dragging');
                }, 0);
            });
            
            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
            });
        });
        
        this.tasksGrid.addEventListener('dragover', (e) => {
            e.preventDefault();
            const afterElement = this.getDragAfterElement(this.tasksGrid, e.clientY);
            const draggable = document.querySelector('.task-card.dragging');
            
            if (afterElement == null) {
                this.tasksGrid.appendChild(draggable);
            } else {
                this.tasksGrid.insertBefore(draggable, afterElement);
            }
        });
        
        this.tasksGrid.addEventListener('drop', (e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData('text/plain');
            const draggedItem = document.querySelector(`[data-id="${id}"]`);
            const items = [...this.tasksGrid.querySelectorAll('.task-card:not(.dragging)')];
            const newIndex = items.indexOf(draggedItem);
            
            // Обновление порядка в массиве задач
            const task = this.tasks.find(t => t.id == id);
            this.tasks = this.tasks.filter(t => t.id != id);
            this.tasks.splice(newIndex, 0, task);
            
            this.saveTasks();
        });
    }
    
    // Вспомогательная функция для определения позиции при drag-and-drop
    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.task-card:not(.dragging)')];
        
        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }
    
    // Форматирование даты
    formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('ru-RU', options);
    }
    
    // Сохранение задач в localStorage
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    
    // Загрузка задач из localStorage
    loadTasks() {
        const tasks = localStorage.getItem('tasks');
        return tasks ? JSON.parse(tasks) : [];
    }
}

// Инициализация приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});
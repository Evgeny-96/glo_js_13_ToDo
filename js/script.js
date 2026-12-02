const todoControl = document.querySelector('.todo-control');
const headerInput = document.querySelector('.header-input');
const todoList = document.querySelector('.todo-list');
const todoCompleted = document.querySelector('.todo-completed');

// Проверка на доступность возможностей localStorage
function storageAvailable(type) {
   let storage;
   try {
      storage = window[type];
      const x = "__storage_test__";
      storage.setItem(x, x);
      storage.removeItem(x);
      return true;
   } catch (e) {
      return (
         e instanceof DOMException &&
         e.name === "QuotaExceededError" &&
         storage &&
         storage.length !== 0
      );
   }
}

let toDoData = [];

const render = function () {
   todoList.innerHTML = '';
   todoCompleted.innerHTML = '';

   toDoData.forEach(function(item, index) {
      const li = document.createElement('li');
      li.classList.add('todo-item');
      li.innerHTML = '<span class="text-todo">' + item.text + '</span>' + '<div class="todo-buttons"><button class="todo-remove"></button><button class="todo-complete"></button></div>';

      if (item.completed) {
         todoCompleted.append(li);
      } else {
         todoList.append(li);
      }

      // 1. Отмечать выполненные дела, выполненные дела должны перемещаться в блок с выполненными делами
      li.querySelector('.todo-complete').addEventListener('click', function() {
         item.completed = !item.completed;
         render();
      });
      
      // 4. Удаление дел на кнопку КОРЗИНА
      li.querySelector('.todo-remove').addEventListener('click', function () {
         toDoData.splice(index,1);
         render();
      });

   });
   
   // 5. Сохранять данные о делах в localStorage
   if (storageAvailable("localStorage")) {
      localStorage.setItem("toDoData", JSON.stringify(toDoData));
   }
}

// 6. Первая загрузка
if (storageAvailable("localStorage")) {
   const jsonToDoData = JSON.parse(localStorage.getItem("toDoData"));

   if (localStorage.getItem("toDoData") && jsonToDoData.length > 0) {
      toDoData = jsonToDoData;
      render();
   }
}

todoControl.addEventListener('submit', function(event) {
   event.preventDefault();

   // 3. Пустые дела добавляться не должны
   if (headerInput.value.trim() === '') return;

   const newToDo = {
      text: headerInput.value.trim(),
      completed: false
   };

   toDoData.push(newToDo);

   // 2. Поле ввода после добавления дела должно очищаться
   headerInput.value = '';

   render();
   
});
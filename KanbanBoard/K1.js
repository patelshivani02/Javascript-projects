const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
let columns = [todo,progress,done];
let dragElement = null;
let tasksData = {};



//Creating Task

function addTask(title,desc,column){
  const div = document.createElement("div")
  div.classList.add("task")
  div.setAttribute("draggable","true")

      div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
    <button>Delete</button>
  `;
  column.appendChild(div)

  div.addEventListener("drag",(e)=>{
    dragElement = div;
  })
  
  //delete a task

  const deleteBtn = div.querySelector("button");
  deleteBtn.addEventListener("click",()=>{
    div.remove();
      columns.forEach(col =>{
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    tasksData[col.id] = Array.from(tasks).map(t=>{
      return{
        title:t.querySelector("h2").innerText,
        desc:t.querySelector("p").innerText
      };
    });
    count.innerText = tasks.length;
  });
  
     localStorage.setItem("tasks", JSON.stringify(tasksData));
});
return div;

}



//Loading task from LocalStorage

if(localStorage.getItem("tasks")){
  const data = JSON.parse(localStorage.getItem("tasks"));

 

    for(const col in data){
      const column = document.querySelector(`#${col}`);
      data[col].forEach(task =>{
        addTask(task.title,task.desc,column);
      });
      const tasks = column.querySelectorAll(".task");
      const count = column.querySelector(".right");
      count.innerText = tasks.length;
    }
}


//Adding Drag Event to Existimg Tasks
const tasks = document.querySelectorAll('.task');
tasks.forEach(task =>{
  task.addEventListener("drag",(e) =>{
    dragElement = task;

  });
    
});

//Handling Drag and Drop on Columns

//DragEnter
function addDragEventsOnColumn(column){
  column.addEventListener("dragenter" , (e)=>{
    e.preventDefault();
    column.classList.add("hover-over");
  });

  //Dragleave

  column.addEventListener("dragleave" , (e)=>{
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  //Dragover
  column.addEventListener("dragover",(e) =>{
    e.preventDefault();
  });

  //Drop Event
  column.addEventListener("drop",(e)=>{
  e.preventDefault();

  column.appendChild(dragElement);
  column.classList.remove("hover-over");

 

  //Update task counts

  [todo,progress,done].forEach(col => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    count.innerText = tasks.length;
  });


  //Save new position to local storage
  taskData ={};
  columns.forEach(col =>{
    const tasks = col.querySelectorAll(".task");
    tasksData[col.id] = Array.from(tasks).map(t=>{
      return{
        title:t.querySelector("h2").innerText,
        desc:t.querySelector("p").innerText
      };
    });
  
   });

   //Store Data
   localStorage.setItem("tasks",JSON.stringify(tasksData));
  });
}




addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

 //Modal related topic
 const toggleModalButton = document.querySelector("#toggle-modal")
 const modalbg = document.querySelector(".modal .bg")
 const modal = document.querySelector(".modal")
 const addTaskButton = document.querySelector("#add-new-task");

 toggleModalButton.addEventListener("click",()=>{
  modal.classList.toggle("active")

 });
   modalbg.addEventListener("click",()=>{
    modal.classList.remove("active")
   });


   //Add new task button
  addTaskButton.addEventListener("click",()=>{
    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-desc-input").value;
    //Create new task in todo modal
    addTask(taskTitle,taskDesc,todo);   
    columns.forEach(col =>{
     const tasks = col.querySelectorAll(".task");
     const count = col.querySelector(".right");
 
      //save new task
     tasksData[col.id] = Array.from(tasks).map(t =>{
      return {
        title:t.querySelector("h2").innerText,
        desc:t.querySelector("p").innerText

      };

      });
 
    count.innerText = tasks.length;
  });

     localStorage.setItem("tasks", JSON.stringify(tasksData));

   //close modal after adding task 
    modal.classList.remove("active");
});
 


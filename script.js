 const inputText = document.getElementById("input");
 

        function updateCounter(){
            document.getElementById("taskCount").textContent = tasks.length;
       
            const completed = tasks.filter(task => task.completed).length;

            const pending = tasks.length - completed;

            document.getElementById("completedCount").textContent = completed;
            document.getElementById("pendingCount").textContent = pending;


       
        }

        document.addEventListener("keydown",function(event){
            console.log(event.key);

            if(event.key === "Enter") {
                addtask();
            }
        })

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
       render();
       updateCounter();

        function saveTasks(){
            localStorage.setItem("tasks",JSON.stringify(tasks));
        }

        function addtask(){
          
         const priority = document.getElementById("priority").value;
          
         
         const dueDate = document.getElementById("dueDate").value;

           if(inputText.value.trim() === "")
           return;
        
           tasks.push({
           text: inputText.value,
           completed: false,
           dueDate: dueDate,
           priority: priority
           });

            inputText.value = "";
            document.getElementById("dueDate").value = "";

           saveTasks();
           render();
           updateCounter();
        }
        function render(){
            const list = document.getElementById("list");

            list.innerHTML = "";

            const searchText = 
                 document.getElementById("search").value.toLowerCase();

            tasks.forEach((task,index) => {

                if(!task.text.toLowerCase().includes(searchText)){
                    return;
                }
                const li = document.createElement("li");


        

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox" ;
        checkbox.checked = !!task.completed;
        
         checkbox.addEventListener('change',() => {
            task.completed = checkbox.checked ;

            if(task.completed){
                textSpan.classList.add('completed');
            } else {
                textSpan.classList.remove('completed');
            }

            saveTasks();
            updateCounter();
        });
        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;
        textSpan.style.margin = '0.8px';

        if(task.completed){
            textSpan.style.textDecoration = 'line-through' ;
        }

        const dateSpan = document.createElement('span');
        dateSpan.textContent =
           task.dueDate ? "📅 " + task.dueDate : "📅 No Date";
        dateSpan.classList.add("date");

        const prioritySpan = document.createElement('span');
        prioritySpan.textContent = task.priority;

        if(task.priority === 'High'){
            prioritySpan.classList.add("high");
        }
         if(task.priority === 'Medium'){
            prioritySpan.classList.add("medium");
        }
         if(task.priority === 'Low'){
            prioritySpan.classList.add("low");
        }

        textSpan.addEventListener('dblclick',() =>{
            const newtext = prompt("Edit task",task.text)

            if(newtext !== null && newtext.trim() !== ""){
                task.text = newtext.trim()

                textSpan.textContent = task.text;
            saveTasks();
            }
        })
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.onclick = function(){
            tasks.splice(index,1)
            saveTasks();
            render();
            updateCounter();
    
        };

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(dateSpan);
        li.appendChild(prioritySpan);
        li.appendChild(deleteBtn);
        list.appendChild(li);
        
     
    });
}
  document.getElementById("search")
           .addEventListener("input",render);
           render();
           updateCounter();

function clearTasks(){
    tasks = [];
    saveTasks();
    render();
    updateCounter();
}
const themeBtn = document.getElementById("themeBtn");

if(localStorage.getItem("theme") ==="dark"){
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀ Light Mode";
}

themeBtn.addEventListener("click",() => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
        themeBtn.textContent = "☀ Light Mode";
    } else {
        localStorage.setItem("theme","light");
        themeBtn.textContent = "🌙 Dark mode";
    }
});

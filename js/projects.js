// Study planner: browser-local storage
const taskInput = document.getElementById("taskInput");
const taskSubject = document.getElementById("taskSubject");
const taskList = document.getElementById("taskList");
const taskStatus = document.getElementById("taskStatus");
let tasks = JSON.parse(localStorage.getItem("edumindTasks") || "[]");
function saveTasks(){ localStorage.setItem("edumindTasks", JSON.stringify(tasks)); }
function renderTasks(){
  taskList.replaceChildren();
  if(!tasks.length){ taskList.innerHTML='<p class="muted">No tasks yet. Add your first task above.</p>'; return; }
  tasks.forEach((task,index)=>{
    const row=document.createElement("div"); row.className="task-row"+(task.done?" done":"");
    const check=document.createElement("input"); check.type="checkbox"; check.checked=task.done;
    check.addEventListener("change",()=>{tasks[index].done=check.checked;saveTasks();renderTasks();});
    const label=document.createElement("label"); label.textContent=`${task.text} · ${task.subject}`;
    const del=document.createElement("button"); del.className="btn secondary small"; del.textContent="Delete";
    del.addEventListener("click",()=>{tasks.splice(index,1);saveTasks();renderTasks();});
    row.append(check,label,del); taskList.append(row);
  });
  const done=tasks.filter(t=>t.done).length;
  taskStatus.textContent=`${done} of ${tasks.length} task(s) completed.`;
}
document.getElementById("addTask").addEventListener("click",()=>{
  const text=taskInput.value.trim();
  if(!text){taskStatus.textContent="Please enter a task.";return;}
  tasks.push({text,subject:taskSubject.value,done:false});
  saveTasks();taskInput.value="";renderTasks();
});
renderTasks();

// Quiz bank by selected subject
const questionBank={
 programming:[
  {q:"Which data type stores whole numbers in C++?",o:["int","float","char","string"],a:0,e:"int is commonly used for whole-number values."},
  {q:"Which loop checks its condition before each iteration?",o:["do-while","while","Both never check","None"],a:1,e:"A while loop checks the condition before running its body."},
  {q:"Which symbol ends most C++ statements?",o:[":",";","!",","],a:1,e:"A semicolon marks the end of many C++ statements."}
 ],
 ai:[
  {q:"What does AI stand for?",o:["Automated Internet","Artificial Intelligence","Advanced Input","Applied Interface"],a:1,e:"AI means Artificial Intelligence."},
  {q:"Which is a machine learning approach?",o:["Supervised learning","Screen cleaning","File compression only","Web styling"],a:0,e:"Supervised learning uses examples with known labels."},
  {q:"What is training data used for?",o:["Decorating a page","Teaching a model patterns","Charging a computer","Creating folders"],a:1,e:"A model learns patterns from training data."}
 ],
 web:[
  {q:"What does HTML mainly define?",o:["Webpage structure","Database passwords","Image editing","Network cables"],a:0,e:"HTML provides the structure and content of a webpage."},
  {q:"Which language styles a webpage?",o:["SQL","CSS","C++","Python only"],a:1,e:"CSS controls visual presentation."},
  {q:"Which JavaScript method selects an element by ID?",o:["getElementById","selectClass","findTagOnly","openID"],a:0,e:"document.getElementById() selects an element by its ID."}
 ]
};
let activeQuestions=[];
document.getElementById("startQuiz").addEventListener("click",()=>{
  activeQuestions=questionBank[document.getElementById("quizSubject").value];
  const area=document.getElementById("quizArea");area.replaceChildren();
  activeQuestions.forEach((q,i)=>{
    const block=document.createElement("div");block.className="quiz-question";
    const title=document.createElement("h4");title.textContent=`${i+1}. ${q.q}`;block.append(title);
    q.o.forEach((option,j)=>{
      const label=document.createElement("label");label.className="quiz-option";
      const radio=document.createElement("input");radio.type="radio";radio.name=`question-${i}`;radio.value=j;
      label.append(radio,document.createTextNode(option));block.append(label);
    });
    area.append(block);
  });
  const submit=document.createElement("button");submit.className="btn";submit.textContent="Submit quiz";
  submit.addEventListener("click",()=>{
    let score=0;const explanations=[];
    activeQuestions.forEach((q,i)=>{
      const selected=document.querySelector(`input[name="question-${i}"]:checked`);
      if(selected && Number(selected.value)===q.a)score++;
      explanations.push(`${i+1}. Correct answer: ${q.o[q.a]}. ${q.e}`);
    });
    const result=document.createElement("div");result.className="notice";
    result.textContent=`Your score: ${score}/${activeQuestions.length}. `+explanations.join(" ");
    area.append(result);
    const old=document.getElementById("addScore");
    document.getElementById("scoreInput").value=Math.round(score/activeQuestions.length*100);
  });
  area.append(submit);
});

// Performance analysis
let scores=JSON.parse(localStorage.getItem("edumindScores")||"[]");
const scoreAnalysis=document.getElementById("scoreAnalysis");
function renderScores(){
  if(!scores.length){scoreAnalysis.innerHTML='<p class="muted">No scores added yet.</p>';return;}
  const avg=scores.reduce((a,b)=>a+b,0)/scores.length;
  const highest=Math.max(...scores),lowest=Math.min(...scores);
  scoreAnalysis.innerHTML=`<div class="stat-grid"><div class="stat"><span>Average</span><strong>${avg.toFixed(1)}%</strong></div><div class="stat"><span>Highest</span><strong>${highest}%</strong></div><div class="stat"><span>Lowest</span><strong>${lowest}%</strong></div></div><h4>Score history</h4>`+
  scores.map((s,i)=>`<div class="bar-row"><span>Quiz ${i+1}</span><div class="bar"><span style="width:${s}%"></span></div><b>${s}%</b></div>`).join("");
}
document.getElementById("addScore").addEventListener("click",()=>{
  const input=document.getElementById("scoreInput");const value=Number(input.value);
  if(input.value===""||!Number.isFinite(value)||value<0||value>100){scoreAnalysis.innerHTML='<p class="status error">Enter a score from 0 to 100.</p>';return;}
  scores.push(value);localStorage.setItem("edumindScores",JSON.stringify(scores));input.value="";renderScores();
});
renderScores();

// Prepared learning notes (not a generative AI assistant)
const guides={
 loops:"A loop repeats a block of code while a condition is true or for a fixed number of iterations. Common C++ loops are for, while and do-while.",
 functions:"A function is a named block of code designed to perform a task. Functions help divide a program into smaller reusable parts.",
 ml:"Machine learning is a branch of AI in which systems learn patterns from data. Common types include supervised, unsupervised and reinforcement learning.",
 html:"HTML (HyperText Markup Language) describes the structure of a webpage using elements such as headings, paragraphs, links and forms.",
 css:"CSS (Cascading Style Sheets) controls how HTML content looks, including colors, spacing, layout, typography and responsive design."
};
document.getElementById("showGuide").addEventListener("click",()=>{
  const topic=document.getElementById("guideTopic").value;
  document.getElementById("guideResult").textContent=guides[topic]||"Choose a topic from the list.";
});

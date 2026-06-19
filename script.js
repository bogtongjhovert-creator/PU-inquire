let knowledgeBase=JSON.parse(localStorage.getItem('knowledgeBase'))||[
{question:'admission requirements',answer:'Please prepare your Form 138, Good Moral Certificate, PSA Birth Certificate and entrance examination requirements.'},
{question:'enrollment process',answer:'Submit all admission requirements, pass the evaluation process, and proceed to enrollment.'},
{question:'bsit tuition fee',answer:'The tuition fee depends on the semester and year level. Please contact the registrar for the latest schedule.'},
{question:'scholarship',answer:'The university offers academic and financial assistance scholarships.'}
];
function saveKnowledge(){localStorage.setItem('knowledgeBase',JSON.stringify(knowledgeBase));}
function addMessage(text,type){const c=document.getElementById('chatBox');const d=document.createElement('div');d.className=type+'-message';d.innerText=text;c.appendChild(d);c.scrollTop=c.scrollHeight;}
function findAnswer(q){q=q.toLowerCase();for(let i of knowledgeBase){if(q.includes(i.question)) return i.answer;}return 'Sorry, I could not find that information.';}
function sendMessage(){const i=document.getElementById('userInput');const t=i.value.trim();if(!t)return;addMessage(t,'user');setTimeout(()=>addMessage(findAnswer(t),'bot'),500);i.value='';}
function quickQuestion(t){document.getElementById('userInput').value=t;sendMessage();}
function addKnowledge(){const q=document.getElementById('newQuestion').value;const a=document.getElementById('newAnswer').value;if(!q||!a)return;knowledgeBase.push({question:q.toLowerCase(),answer:a});saveKnowledge();alert('Knowledge Added');}
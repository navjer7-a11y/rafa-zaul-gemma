
const quizData = [
 {q:"¿Qué es una adicción?",a:["Una enfermedad o trastorno que puede generar dependencia y afectar la vida","Una moda que siempre se puede controlar"],correct:0,why:"Puede afectar la salud, las emociones, las relaciones y las actividades diarias."},
 {q:"¿Cuál es una forma saludable de enfrentar la presión de otras personas?",a:["Aceptar para que no se burlen","Decir que no y buscar apoyo si hace falta"],correct:1,why:"Poner límites y pedir ayuda son decisiones responsables."},
 {q:"¿Qué puedes hacer si alguien cercano tiene problemas con una adicción?",a:["Escucharlo sin juzgar y animarlo a buscar ayuda profesional","Burlarte o dejarlo completamente solo"],correct:0,why:"El apoyo respetuoso y la orientación profesional pueden ayudar."},
 {q:"¿Cuál es un hábito que protege tu bienestar?",a:["Dormir bien, hacer actividad física y convivir sanamente","Aislarte y descuidar tus actividades"],correct:0,why:"Los hábitos saludables fortalecen el bienestar físico y emocional."}
];
function renderQuiz(){
 const host=document.getElementById("quizQuestions");
 host.innerHTML=quizData.map((item,i)=>`<div class="question"><h3>${i+1}. ${item.q}</h3>${item.a.map((a,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"> ${a}</label>`).join("")}</div>`).join("");
}
function gradeQuiz(){
 let score=0,answered=0,details=[];
 quizData.forEach((q,i)=>{const chosen=document.querySelector(`input[name="q${i}"]:checked`);if(chosen){answered++;if(Number(chosen.value)===q.correct)score++;details.push(`${i+1}. ${Number(chosen.value)===q.correct?"Correcto":"Para recordar"}: ${q.why}`)}});
 const result=document.getElementById("quizResult");
 if(answered<quizData.length){result.textContent=`Te faltan ${quizData.length-answered} pregunta(s). Contesta todas para ver tu resultado.`;return;}
 result.innerHTML=`Obtuviste ${score} de ${quizData.length} respuestas correctas.<br><span style="font-weight:500">${details.join("<br>")}</span>`;
}
renderQuiz();

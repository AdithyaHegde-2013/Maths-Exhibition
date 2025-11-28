function checkEgg(){
  const code=document.getElementById('eggInput').value.trim();
  const out=document.getElementById('eggOutput');
  const quizContainer=document.getElementById('eggQuizContainer');
  const matrixContainer=document.getElementById('matrixContainer');
  const sound=document.getElementById('correctSound');
  
  document.body.className='';
  quizContainer.innerHTML='';
  matrixContainer.innerHTML='';
  out.innerHTML='';

  switch(code){
    case '0': location.reload(); break;
    case '101': // Neon Swirl + question
      sound.play(); 
      out.innerHTML='✨ Neon Swirl Activated! Solve this while it spins:';
      document.body.classList.add('neon-swirl');
      setTimeout(() => document.body.classList.remove('neon-swirl'), 6000);
      quizContainer.innerHTML=`<p>Question: What is 7 × 8?</p>
      <input id="neonAns" type="number" placeholder="Answer">
      <button onclick="checkNeon()">Submit</button>
      <p id="neonResult"></p>`;
      break;
    case '202': // Hack Mode + question
      sound.play(); 
      out.innerHTML='💀 Hack Mode Enabled! Solve this while in hack mode:';
      document.body.classList.add('hacked-mode');
      setTimeout(() => document.body.classList.remove('hacked-mode'), 6000);
      quizContainer.innerHTML=`<p>Question: Solve -12 + 20 = ?</p>
      <input id="hackAns" type="number" placeholder="Answer">
      <button onclick="checkHack()">Submit</button>
      <p id="hackResult"></p>`;
      break;
    case '303': // Matrix Rain + question
      sound.play(); 
      out.innerHTML='💻 Matrix Rain! Answer this while numbers fall:';
      for(let i=0;i<50;i++){
        let span=document.createElement('span');
        span.style.left=Math.random()*100+'%';
        span.textContent=Math.random()<0.5?'0':'1';
        span.style.animationDuration=(2+Math.random()*3)+'s';
        matrixContainer.appendChild(span);
      }
      setTimeout(() => matrixContainer.innerHTML='', 6000);
      quizContainer.innerHTML=`<p>Question: What is -5 × -4?</p>
      <input id="matrixAns" type="number" placeholder="Answer">
      <button onclick="checkMatrix()">Submit</button>
      <p id="matrixResult"></p>`;
      break;
    case '404': // Glitch + question
      sound.play(); 
      out.innerHTML='🌀 Glitch Effect! Solve this while glitching:';
      document.body.classList.add('glitch');
      setTimeout(() => document.body.classList.remove('glitch'), 6000);
      quizContainer.innerHTML=`<p>Question: 15 - 27 = ?</p>
      <input id="glitchAns" type="number" placeholder="Answer">
      <button onclick="checkGlitch()">Submit</button>
      <p id="glitchResult"></p>`;
      break;
    default: out.innerHTML='❌ Invalid code';
  }
}

(function(){
  const startBtn = document.getElementById('startBtn');
  const startMenu = document.getElementById('startMenu');
  const desktop = document.getElementById('desktop');
  const tiles = Array.from(document.querySelectorAll('.tile'));

  function openStart(){
    startMenu.setAttribute('aria-hidden','false');
    startBtn.setAttribute('aria-expanded','true');
    // focus first tile for keyboard users
    setTimeout(()=>{ if(tiles[0]) tiles[0].focus(); },50);
  }
  function closeStart(){
    startMenu.setAttribute('aria-hidden','true');
    startBtn.setAttribute('aria-expanded','false');
    startBtn.focus();
  }
  function toggleStart(){
    if(startMenu.getAttribute('aria-hidden')==='false') closeStart(); else openStart();
  }

  startBtn.addEventListener('click', (e)=>{ e.stopPropagation(); toggleStart(); });

  // keyboard support
  startBtn.addEventListener('keydown', (e)=>{
    if(e.key==='Enter' || e.key===' ') { e.preventDefault(); toggleStart(); }
    if(e.key==='ArrowDown') { e.preventDefault(); openStart(); }
  });

  // close on Escape
  document.addEventListener('keydown', (e)=>{
    if(e.key==='Escape') closeStart();
  });

  // close when clicking outside start menu
  document.addEventListener('click', (e)=>{
    if(!startMenu.contains(e.target) && e.target !== startBtn) closeStart();
  });

  // make tiles interactive (demo)
  tiles.forEach(t=>{
    t.addEventListener('click', ()=>{
      alert(t.innerText + ' opened (demo)');
      closeStart();
    });
    t.addEventListener('keydown', (e)=>{
      if(e.key==='Enter' || e.key===' ') { e.preventDefault(); t.click(); }
    });
  });

  // allow desktop click to close start
  desktop.addEventListener('click', (e)=>{
    if(e.target === desktop) closeStart();
  });
})();

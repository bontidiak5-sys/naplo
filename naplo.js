let jegyek = [];
let selectedJegy = null;


const tantargy = document.getElementById('tantargy');
const jegyBtns = document.querySelectorAll('.jegy-btn');
const btn = document.getElementById('hozzaadas-btn');
const lista = document.getElementById('jegyek-lista');
const osszesen = document.getElementById('osszesen');
const atlag = document.getElementById('atlag');


function init() {
  const stored = localStorage.getItem('naplo_jegyek');
  if (stored) {
    jegyek = JSON.parse(stored);
  }
  megjelenites();
}


jegyBtns.forEach(button => {
  button.addEventListener('click', function() {
    
    jegyBtns.forEach(b => b.classList.remove('selected'));
    
    
    this.classList.add('selected');
    selectedJegy = parseInt(this.dataset.jegy);
  });
});


btn.addEventListener('click', function() {
  if (!tantargy.value) {
    alert('Válassz egy tantárgyat!');
    return;
  }
  
  
  if (!selectedJegy) {
    alert('Válassz egy jegyet!');
    return;
  }
  
  
  const ujJegy = {
    tantargy: tantargy.value,
    jegy: selectedJegy,
    datum: new Date().toISOString().split('T')[0]
  };
  
  
  jegyek.push(ujJegy);
  
  
  localStorage.setItem('naplo_jegyek', JSON.stringify(jegyek));
  
  
  tantargy.value = '';
  selectedJegy = null;
  jegyBtns.forEach(b => b.classList.remove('selected'));
  
 
  megjelenites();
});


function torles(index) {
  jegyek.splice(index, 1);
  localStorage.setItem('naplo_jegyek', JSON.stringify(jegyek));
  megjelenites();
}


function szamitAtlag() {
  if (jegyek.length === 0) {
    return 0;
  }
  const osszeg = jegyek.reduce((sum, item) => sum + item.jegy, 0);
  return (osszeg / jegyek.length).toFixed(2);
}


function megjelenites() {
  lista.innerHTML = '';
  

  if (jegyek.length === 0) {
    lista.innerHTML = '<div class="empty-message">Még nincsenek felvett jegyek</div>';
  } else {

    jegyek.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'jegy-item';
      

      const datum = new Date(item.datum + 'T00:00:00');
      const dátumStr = datum.toLocaleDateString('hu-HU');

      li.innerHTML = `
        <div class="jegy-info">
          <div class="jegy-tantargy">${item.tantargy}</div>
          <div class="jegy-datum">${dátumStr}</div>
        </div>
        <div class="jegy-szam">${item.jegy}</div>
        <button class="torles-btn" onclick="torles(${index})">Törlés</button>
      `;
      
      lista.appendChild(li);
    });
  }
  
  osszesen.textContent = jegyek.length;
  atlag.textContent = szamitAtlag();
}

document.addEventListener('DOMContentLoaded', init);
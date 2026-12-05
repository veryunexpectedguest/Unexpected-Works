(function(){const grid=document.getElementById('blgt-grid');if(!grid)return;grid.innerHTML=CREATIONS.filter(x=>x.blgt).sort((a,b)=>b.dateOrder-a.dateOrder).map(x=>creationCard(x,true)).join('')})();

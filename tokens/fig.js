/* Draws the strands that become one line. Labels come from the page. */
(function(){var s=document.getElementById('fig');if(!s)return;
var L=s.dataset.in.split('|'),N=s.dataset.node,O=s.dataset.out;
function wrap(t,n){var o=[],c='';t.split(' ').forEach(function(w){if((c+' '+w).trim().length>n&&c){o.push(c);c=w}else c=(c+' '+w).trim()});o.push(c);return o}
function txt(x,y,f,t,n,a,w){var r=wrap(t,n);return '<text text-anchor="'+a+'" style="font-size:'+f+'px;font-weight:'+w+'">'+r.map(function(l,i){return '<tspan x="'+x+'" y="'+(y+i*f*1.18)+'">'+l+'</tspan>'}).join('')+'</text>'}
function d(first){var b=s.parentNode.getBoundingClientRect(),W=b.width,H=b.height,m=innerWidth<=820,X=W*.5,t=m?46:104,k=t+(H-t)*.4,B=H-(m?72:112),n=L.length,fs=m||W<500?14.5:17.5,h='';
L.forEach(function(l,i){var x=W*(.085+.83*(n>1?i/(n-1):.5));
h+='<path class="strand" pathLength="1" style="animation-delay:'+i*.09+'s" d="M'+x+' '+B+' C'+x+' '+(B-(B-k)*.62)+' '+X+' '+(k+(B-k)*.62)+' '+X+' '+k+'"/>'+txt(x,B+28,fs,l,Math.max(8,Math.floor(W/n/(fs*.56))),'middle',700)});
h+='<path class="one" pathLength="1" d="M'+X+' '+k+' V'+(t+20)+'"/><circle cx="'+X+'" cy="'+k+'" r="19" fill="#fff" stroke="#F08019" stroke-width="11"/><path d="M'+(X-20)+' '+(t+26)+' L'+X+' '+(t+2)+' L'+(X+20)+' '+(t+26)+' Z" fill="#F08019"/>'
+txt(X,t-14,m?20:25,O,40,'middle',800)+txt(X+38,k+(m?7:10),m?20:27,N,m?13:15,'start',800);
s.setAttribute('viewBox','0 0 '+W+' '+H);s.innerHTML=h;if(!first)s.querySelectorAll('path').forEach(function(p){p.style.animation='none'})}
d(1);var w=innerWidth;addEventListener('resize',function(){if(innerWidth!==w){w=innerWidth;d()}});if(document.fonts)document.fonts.ready.then(function(){d(1)})})();

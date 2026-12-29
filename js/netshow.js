// The neural network on the front page: 4 inputs, 3 hidden layers, 5 outputs. All numbers are calculated from the weights below.
// The weights were trained on the 16 possible combinations of the four inputs, with made-up labels.
const NETSHOW=(()=>{
 const NW={"W":[[[-2.33,0.81,1.19,-1.57],[2.27,-0.21,1.56,0.45],[2.18,-1.32,-0.49,1.57],[-2.99,1.58,-0.12,2.43],[-2.15,-3.34,-0.22,-0.02],[0.84,1.6,-2.78,-2.01]],[[-1.89,0.3,1.35,1.4,-2.11,1.12],[-0.4,0.79,0.33,-3.59,0.38,1.23],[1.44,-2.27,-1.77,0.75,0.61,1.9],[2.08,1.34,-1.82,-1.79,-2,-1.08],[1.38,-0.8,-1.57,1.95,-1.82,0.01],[0.3,-0.86,0.15,0.24,3.35,-0.64],[0.37,1,0.36,1.28,0.97,-3.08]],[[0.61,-1.95,-0.97,-2.16,-0.7,1.73,1.88],[-1.96,0.3,2.95,1.84,1.77,0.08,-1.11],[-2.06,0,0.78,-1.01,-1.42,3.03,0.8],[-0.22,-2.97,-0.78,2.1,2.5,-0.95,2.79],[1.36,1.5,-1.99,0.43,-0.91,-1.72,-0.49],[2.38,-2.18,2.1,-2.8,1.76,-0.56,-1.67]],[[1.49,2.07,2.64,1.39,-3.8,1.53],[1.46,-2.3,2.87,-2.95,0.92,-2.91],[-2.67,1.69,-1.47,-3.94,0.7,2.95],[-2.51,1.97,-1.4,3.05,0.84,-4.04],[2.23,-3.43,-2.65,2.45,1.34,2.46]]],"B":[[1.19,-2.42,-1.33,0.2,4.06,-1.38],[-0.39,0.88,0.13,-0.05,1.26,-1.39,0.03],[0.64,-1.41,-0.46,-1.47,2.09,0.66],[-2.11,1.92,1.38,1.07,-1.65]]};
 const IN_=['Cloudy','Humid','Windy','Cold'],OUT=['Sunny','Grey sky','Rain','Storm','Snow'],HEAD=['Inputs','Hidden layer 1','Hidden layer 2','Hidden layer 3','Outputs'];
 const SHOW=[[1,1,0,0],[0,0,1,0],[1,1,1,0],[1,0,0,1],[1,1,0,1]];                      // combinations that play one after another
 const STEP=[1500,2300,2300,2300,2300,3600];                                          // inputs, four times one layer to the next, answer
 const pass=v=>{const a=[v];NW.W.forEach((M,l)=>{const z=M.map((r,j)=>r.reduce((s,w,i)=>s+w*a[l][i],NW.B[l][j]));if(l<NW.W.length-1)a.push(z.map(q=>1/(1+Math.exp(-q))));else{const e=z.map(q=>Math.exp(q-Math.max(...z))),t=e.reduce((p,q)=>p+q);a.push(e.map(q=>q/t))}});return a};
 const best=o=>o.indexOf(Math.max(...o));
 const tint=(v,c)=>{const g=[228,233,237],n=c===CO?[242,96,60]:c===S?[255,192,46]:[0,169,157];return`rgb(${g.map((q,i)=>Math.round(q+(n[i]-q)*v))})`};
 const say=(a,st)=>{const on=IN_.filter((_,i)=>a[0][i]),k=best(a[4]);return[
  `Today it is: ${on.length?on.join(', ').toLowerCase():'none of the four'}. Yes is 1, no is 0.`,
  'Every input goes to every neuron of the first hidden layer. Each line has its own weight.',
  'Each neuron adds what arrives and passes its own number on. A bright neuron has a number near 1.',
  'The next layer combines the combinations. This is why we call it deep.',
  'The last layer gives one number for each possible answer.',
  `The largest number wins: ${OUT[k]}, ${Math.round(a[4][k]*100)}%.`][st]};
 return box=>{
  box.append(h('<h2 style="margin-top:0">A neural network at work</h2>'),h('<p class="note">Four inputs pass through three hidden layers and become one answer: the weather. Switch the inputs on and off, and see how the answer changes. This is a small example network with 162 numbers (weights and biases), trained on made-up weather.</p>'),speedbar(false));
  let n=0,v=[...SHOW[0]],a=pass(v),st=0,u=0,t0,go=!calm,auto=true,vis=false,k,x,wide,P,R0;
  const stage=h('<div class="nns"></div>'),cap=h('<p class="nnc"></p>'),pl=btn('Pause',()=>{if(!go&&st===5&&u>=1){st=0;u=0}go=!go;t0=undefined;ui()});
  const ib=IN_.map((t,i)=>btn(t,()=>flip(i))),nx=btn('Next example',()=>{auto=true;next();go=true;ui()});
  const start=()=>{a=pass(v);st=0;u=0;t0=undefined};
  const next=()=>{n=(n+1)%SHOW.length;v=[...SHOW[n]];start()};
  const flip=i=>{v[i]=1-v[i];auto=false;go=true;start();ui()};
  const ui=()=>{ib.forEach((b,i)=>{b.classList.toggle('on',!!v[i]);b.setAttribute('aria-pressed',!!v[i])});pl.textContent=go?'Pause':'Play';cap.textContent=say(a,st);draw()};
  const build=()=>{wide=stage.clientWidth>=700;const W=wide?1040:540,H=wide?470:600;R0=wide?23:25;[k,x]=cv(W,H,'Animated neural network with four inputs, three hidden layers and five outputs. Signals move from left to right and the strongest output wins.');k.style.touchAction='auto';
   const X=wide?[130,325,510,695,860]:[52,161,270,379,480],gap=wide?56:72,mid=wide?258:318;P=NW.W.reduce((q,M)=>[...q,M.length],[4]).map((c,l)=>{const g=l===0||l===4?(wide?76:104):gap;return Array.from({length:c},(_,j)=>[X[l],mid+(j-(c-1)/2)*g])});
   k.onclick=e=>{const[p,q]=k.at(e),i=P[0].findIndex(c=>Math.hypot(c[0]-p,c[1]-q)<R0+16);if(i>=0)flip(i)};k.onpointermove=e=>{const[p,q]=k.at(e);k.style.cursor=P[0].some(c=>Math.hypot(c[0]-p,c[1]-q)<R0+16)?'pointer':''};stage.replaceChildren(k)};
  // st: step, u: 0 to 1 inside the step. Layer l is lit when the signals have reached it.
  const lab=(t,p,b)=>{x.font=FONT(22,b);x.textAlign='center';x.textBaseline='middle';x.strokeStyle='#fff';x.lineWidth=7;x.strokeText(t,p[0],p[1]+R0+18);txt(x,t,p[0],p[1]+R0+18,22,N,'center',b)};  // white edge, so that the lines do not cross the word
  const draw=()=>{if(!x)return;x.clearRect(0,0,wide?1040:540,600);const lit=l=>l===0?(st?1:clamp(u*2.5,0,1)):st>l?1:st===l?clamp((u-.72)/.2,0,1):0,win=best(a[4]);
   for(let l=0;l<4;l++){const m=st-1===l&&u<.78?ez(clamp(u/.75,0,1)):-1,done=st-1>l||st-1===l&&u>=.78;
    P[l].forEach((p,i)=>P[l+1].forEach((q,j)=>{const s=NW.W[l][j][i]*a[l][i],f=clamp(Math.abs(s)/3,0,1),c=s<0?CO:T;ln(x,...p,...q,LG,1.2);
     const to=done?1:m;if(to>0&&f>.04){x.globalAlpha=.15+.6*f;ln(x,...p,mix(p[0],q[0],to),mix(p[1],q[1],to),c,.8+2.6*f);x.globalAlpha=1}}));
    if(m>=0)P[l].forEach((p,i)=>P[l+1].forEach((q,j)=>{const s=NW.W[l][j][i]*a[l][i],f=clamp(Math.abs(s)/3,0,1);if(f>.04)disc(x,mix(p[0],q[0],m),mix(p[1],q[1],m),2.5+3.5*f,s<0?CO:TD)}))}
   P.forEach((L,l)=>L.forEach((p,j)=>{const g=lit(l),q=a[l][j]*g,w=l===4&&j===win&&st===5,r=R0+(w?4+2*Math.sin(u*25):0);
    disc(x,...p,r,tint(q,l===0?S:l===4?CO:T),w?N:l===0&&v[j]?N:'#aab5c0');
    if(g>.5&&(wide||l===0))txt(x,l===0?v[j]:l===4?'':a[l][j].toFixed(1),...p,17,l&&a[l][j]>.75?'#0b2b2a':N,'center',true);
    if(l===0){if(wide)txt(x,IN_[j],p[0]-R0-12,p[1],20,N,'right',!!v[j]);else lab(IN_[j],p,!!v[j])}
    if(l===4){const pc=Math.round(a[4][j]*100*g)+'%';if(wide){txt(x,OUT[j],p[0]+R0+16,p[1]-(g?9:0),20,N,'left',w);if(g){txt(x,pc,p[0]+R0+16,p[1]+14,17,w?'#b93a17':G,'left',w)}}else{lab(OUT[j],p,w);if(g)txt(x,pc,...p,18,N,'center',true)}}}));
   if(wide)HEAD.forEach((t,l)=>txt(x,t,P[l][0][0],22,18,st===l||st===5&&l===4?TD:G,'center',true));
   else[['Inputs',52],['Hidden layers',270],['Outputs',480]].forEach(([t,p])=>txt(x,t,p,24,22,G,'center',true))};
  const lead=h('<span class="note">Inputs</span>'),r1=row(lead,...ib),r2=row(pl,nx);
  box.append(stage,cap,r1,r2,h('<p class="note nnk"><i style="background:#00a99d"></i>pushes the next neuron up <i style="background:#f2603c"></i>pulls it down. A thicker line is a stronger signal.</p>'));
  build();if(calm){st=5;u=1}ui();
  const ro=new ResizeObserver(()=>{if(stage.clientWidth&&stage.clientWidth>=700!==wide){build();draw()}});ro.observe(stage);RUN.push(()=>ro.disconnect());
  const io=new IntersectionObserver(q=>{vis=q.at(-1).isIntersecting;t0=undefined},{threshold:.2});io.observe(stage);RUN.push(()=>io.disconnect());
  // CLK.rate is .6 at normal speed
  loop(t=>{if(!box.isConnected)return false;const d=t0===undefined?0:Math.min(100,t-t0)*CLK.rate/.6;t0=t;if(!go||!vis)return true;u+=d/STEP[st];
   if(u>=1){if(st<5){st++;u=0;cap.textContent=say(a,st)}else if(auto){next();ui()}else{u=1;go=false;ui()}}draw();return true},true)}})();

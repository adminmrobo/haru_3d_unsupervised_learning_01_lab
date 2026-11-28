/* ---------- EP.09 장면: 가격표가 사라진 하숙집 — 비지도학습 (파트 1~10) ----------
   모든 점·무리·나무·구름·상자는 실험 기록 D(tools/experiment.py, 시드 11)에서 온 값으로 그린다.
   화면 좌표(= 모델이 거리를 잰 좌표): x1 면적 40~160 → 0~12, x2 역까지 걷는 시간 0~30분 → 0~10, x3 연식 0~40년 → 0~12 */
const ROWS=D.rows, N=ROWS.length, HOOD=ROWS.map(r=>r[3]);
const posOf=r=>[(r[0]-40)/10,r[1]/3,r[2]*.3];
const PS=ROWS.map(posOf);
const FACES={};["f_x1","f_x2","f_x3","f_haru","f_fly","f_jup"].forEach(k=>{const im=new Image();im.src=HARU[k];FACES[k]=im});
const f3=v=>v.toFixed(3);
const NARROW=()=>W<560;
/* 동네 색: 0 원룸촌 · 1 휜 골목 · 2 언덕 단지 (외딴 집·잡음은 회색) */
const GCOL=()=>[C.plain,C.sum,C.drop];
const HNAME=["역 앞 원룸촌","강변 휜 골목","언덕 위 단지"];
/* 모델이 붙인 번호를 동네 색에 맞춤: 무리마다 가장 많이 겹치는 동네 색 (색만 맞추고 묶음은 그대로) */
function colorMap(lab){const ids=[...new Set(lab)].filter(v=>v>=0),cnt={};ids.forEach(v=>{cnt[v]=[0,0,0];lab.forEach((l,i)=>{if(l===v&&HOOD[i]>=0)cnt[v][HOOD[i]]++})});
  const m={},used=new Set();ids.map(v=>[v,Math.max(...cnt[v])]).sort((a,b)=>b[1]-a[1]).forEach(([v])=>{let o=[0,1,2].sort((a,b)=>cnt[v][b]-cnt[v][a]).find(h=>!used.has(h));if(o===undefined)o=3;used.add(o);m[v]=o});return m}
const MAP={km:colorMap(D.kmeans.lab),ward:colorMap(D.ward.lab),db:colorMap(D.dbscan.lab),gm:colorMap(D.gmm.lab)};
const colOf=(meth,i)=>{const l=D[{km:"kmeans",ward:"ward",db:"dbscan",gm:"gmm"}[meth]].lab[i];if(l<0)return C.off;const k=MAP[meth][l];return k<3?GCOL()[k]:C.vio};
const hoodCol=i=>HOOD[i]<0?C.off:GCOL()[HOOD[i]];

/* 카메라 */
function cam(o={}){const s=Math.min(W*(o.wk||1),H)/(o.k||(W<560?24.5:21));return cam3((o.cx??W/2),(o.cy??H*.56),s,o.T||0,{yaw:o.yaw??.78,pit:o.pit??.42,center:o.center||[6,4.6,6],dist:o.dist||70})}
/* 축 세 개 */
function axesN(pr,ax,o={}){const L=[12,ax[1].len||10.5,12];c.lineWidth=1;
  for(let i=0;i<=12;i++){const maj=i%2===0;c.strokeStyle=C.grid;c.globalAlpha=(maj?.9:.45)*(o.al??1);let a=pr(i,0,0),b=pr(i,0,12);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();a=pr(0,0,i);b=pr(12,0,i);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.globalAlpha=1;
  const k=o.grow??1;
  ax.forEach((A,j)=>{if(A.hide)return;const e=[0,0,0];e[j]=(L[j]+1.6)*k;const o0=pr(0,0,0),p=pr(...e),col=A.col||[C.X,C.Y,C.Z][j];c.globalAlpha=A.al??1;c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();c.moveTo(o0[0],o0[1]);c.lineTo(p[0],p[1]);c.stroke();
    const e2=e.slice();e2[j]-=.8;const q=pr(...e2),ang=Math.atan2(p[1]-q[1],p[0]-q[0]);c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-9*Math.cos(ang-.4),p[1]-9*Math.sin(ang-.4));c.lineTo(p[0]-9*Math.cos(ang+.4),p[1]-9*Math.sin(ang+.4));c.fill();
    if(k>=.98){const lx=p[0]+16*Math.cos(ang),ly=p[1]+16*Math.sin(ang);
      if(A.face){const fi=FACES[A.face],r=NARROW()?13:17;c.save();c.beginPath();c.arc(lx,ly-r-4,r,0,7);c.fillStyle="#fff";c.fill();if(fi.complete&&fi.naturalWidth){c.clip();c.drawImage(fi,lx-r,ly-2*r-4,2*r,2*r)}c.restore();c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.arc(lx,ly-r-4,r,0,7);c.stroke()}
      txt(A.name,lx,ly+10,{a:"center",s:NARROW()?11:13,w:800,col})}
    (A.ticks||[]).forEach(([v,s])=>{const t=[0,0,0];t[j]=v;const P=pr(...t);txt(s,P[0]+(j===1?-8:0),P[1]+(j===1?4:15),{a:j===1?"right":"center",s:9,mono:1,w:600,col,al:.9})});c.globalAlpha=1});
  const o0=pr(0,0,0);txt("(0, 0, 0)",o0[0]-6,o0[1]+16,{a:"right",s:10,mono:1,w:600,col:C.mute,al:o.al??1})}
const TK1=[[2,"60"],[6,"100"],[12,"160 m²"]],TK2=[[5,"15"],[10,"30분"]],TK3=[[6,"20"],[12,"40년"]];
const AX=[{name:"x1 면적",face:"f_x1",ticks:TK1},{name:"x2 걷는 시간",face:"f_x2",ticks:TK2,len:10.5},{name:"x3 연식",face:"f_x3",ticks:TK3}];
function dots(pts){pts.map(p=>({p,s:p.pr})).sort((a,b)=>a.s[2]-b.s[2]).forEach(({p,s})=>{c.globalAlpha=p.al??1;c.beginPath();c.arc(s[0],s[1],p.r||3.2,0,7);c.fillStyle=p.col;c.fill();if(p.ring){c.strokeStyle=p.ring;c.lineWidth=p.rw||2;c.stroke()}c.globalAlpha=1})}
function poly(pr,P,fill,stroke,al=1,lw=1){const q=P.map(v=>pr(...v));c.beginPath();q.forEach((s,i)=>i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.closePath();c.globalAlpha=al;if(fill){c.fillStyle=fill;c.fill()}c.globalAlpha=Math.min(1,al*1.6);if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}c.globalAlpha=1}
function line3(pr,a,b,col,lw=1.5,dash,al=1){const A=pr(...a),B=pr(...b);c.save();c.globalAlpha=al;if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.restore()}
function box3(pr,lo,hi,col,lw=1,al=1,dash){const v=[[lo[0],lo[1],lo[2]],[hi[0],lo[1],lo[2]],[hi[0],lo[1],hi[2]],[lo[0],lo[1],hi[2]],[lo[0],hi[1],lo[2]],[hi[0],hi[1],lo[2]],[hi[0],hi[1],hi[2]],[lo[0],hi[1],hi[2]]];
  [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a,b])=>line3(pr,v[a],v[b],col,lw,dash,al))}
function chips(list,y){const NW=NARROW();let x=12;list.forEach(([a,b,col])=>{c.font=`800 ${NW?11:13}px ui-monospace,Menlo,monospace`;const w1=c.measureText(a).width;c.font=`600 ${NW?9:11}px system-ui`;const w2=c.measureText(b).width,w=w1+w2+22;
  if(x+w>W-8){x=12;y+=NW?26:30}rr(x,y,w,NW?22:26,6);c.fillStyle=C.panel;c.fill();c.strokeStyle=col;c.lineWidth=1.4;c.stroke();txt(a,x+8,y+(NW?15:18),{s:NW?11:13,w:800,mono:1,col});txt(b,x+14+w1,y+(NW?15:17),{s:NW?9:11,w:600,col:C.mute});x+=w+8})}
const KEY=[[`${f3(D.kmeans.ari)} → ${f3(D.dbscan.ari)}`,"K-means → DBSCAN · 숨은 동네와 맞은 정도",C.sum],[`${D.iso.hit} / ${D.iso.flagged}`,"고립 숲 · 진짜 외딴 집",C.drop],[f3(D.pca.two),"PCA 축 2개가 남긴 몫",C.vio]];
function legend(items,x,y){const NW=NARROW();items.forEach(([n,col,ring],i)=>{const yy=y+i*(NW?15:17);c.beginPath();c.arc(x+5,yy-4,4,0,7);c.fillStyle=col;c.fill();if(ring){c.strokeStyle=ring;c.lineWidth=1.5;c.stroke()}txt(n,x+14,yy,{s:NW?10:11,w:700,col:C.mute})})}
const HLEG=()=>[[HNAME[0],GCOL()[0]],[HNAME[1],GCOL()[1]],[HNAME[2],GCOL()[2]],["무리 없음",C.off,C.ink]];
const xface=(k,x,y,r,col,label)=>{const fi=FACES[k];c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle="#fff";c.fill();c.clip();if(fi.complete&&fi.naturalWidth)c.drawImage(fi,x-r,y-r,2*r,2*r);c.restore();c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,7);c.stroke();if(label)txt(label,x-r-6,y+4,{a:"right",s:11,w:700,col})};

/* ---------- 1 인트로: 가격표가 사라졌어요 ---------- */
function s1(si,f,T){const NW=NARROW();const pr=cam({T});axesN(pr,AX);
  const k=si<2?0:si===2?ease(f*1.2-.2):1;
  dots(ROWS.map((r,i)=>({pr:pr(...PS[i]),col:k>0&&D.dbscan.lab[i]>=0?mix(C.off,colOf("db",i),k):C.off,r:NW?2.3:3,al:.9,ring:k>.9&&D.dbscan.lab[i]<0?C.ink:null,rw:1.2})));
  if(si<2)badge("가격표 없음 · 회색 점 400개",W/2,H-16,{s:NW?11:13,col:C.mute});else badge("데이터가 스스로 찾은 무리 셋",W/2,H-16,{s:NW?11:13,col:C.sum,al:k});
  if(si>=3)chips(KEY,10)}

/* ---------- 2 가격표 없는 점 ---------- */
const PICK=D.pick, TAB=[0,1,PICK,3,5].map(i=>ROWS[i]);
function s2(si,f,T){const NW=NARROW(),side=W>=680;const tw=side?Math.min(340,W*.42):W-24,tx=12,ty=12,rh=NW?20:24,th=rh*(TAB.length+1)+16;
  const hideTab=!side&&si>=3;/* 좁은 화면: 눈금 맞추기 상자가 표 자리를 씀 */
  if(!hideTab){panel(tx,ty,tw,th);const cols=[[si>=1?"x1 면적":"면적",C.X],[si>=1?"x2 걷는 시간":"방 수",C.Y],[si>=1?"x3 연식":"연식",C.Z],["가격",C.mute]],cw=(tw-16)/4;
  cols.forEach(([n,col],j)=>txt(n,tx+8+cw*j+cw/2,ty+rh-2,{a:"center",s:NW?10:12,w:800,col:j===3?C.mute:col}));
  if(si>=1){const hx=tx+8+cw*1;c.globalAlpha=.12+.08*Math.sin(T*3);c.fillStyle=C.Y;c.fillRect(hx,ty+4,cw,th-8);c.globalAlpha=1}
  TAB.forEach((r,i)=>{const y=ty+rh*(i+2)-4,hl=si>=2&&r===ROWS[PICK],al=Math.min(1,f*4-i*.5+(si>0?9:0));if(al<=0)return;
    if(hl){c.globalAlpha=.25;c.fillStyle=C.sum;c.fillRect(tx+4,y-rh+7,tw-8,rh-2);c.globalAlpha=1}
    [r[0],si>=1?r[1]:"·",r[2],"?"].forEach((v,j)=>txt(String(v),tx+8+cw*j+cw/2,y,{a:"center",s:NW?11:13,mono:1,w:hl||j===3?800:500,col:j===3?C.mute:C.ink,al}))});
  /* 가격 열에 X 표시: 날아간 가격표 */{const gx=tx+8+cw*3;c.strokeStyle=C.plain;c.lineWidth=2;c.globalAlpha=.7;c.beginPath();c.moveTo(gx+6,ty+rh+4);c.lineTo(gx+cw-6,ty+th-8);c.stroke();c.globalAlpha=1}}
  const cx=side?tw+24+(W-tw-24)/2:W/2,cy=side?H*.56:th+(H-th)*.55;const pr=cam({T,cx,cy,wk:side?.46:1,k:side?20:24});
  axesN(pr,AX,{al:.9});
  dots(ROWS.map((r,i)=>({pr:pr(...PS[i]),col:C.off,r:NW?2:2.6,al:i===PICK&&si>=2?0:.7})));
  if(si>=2){const p=PS[PICK],k=si===2?ease(f*1.5):1;line3(pr,[p[0],0,p[2]],p,C.Y,1.2,[4,3]);line3(pr,[p[0],0,0],[p[0],0,p[2]],C.X,1,[3,3]);line3(pr,[0,0,p[2]],[p[0],0,p[2]],C.Z,1,[3,3]);
    const P=pr(...p);c.beginPath();c.arc(P[0],P[1],6+2*k,0,7);c.fillStyle=C.sum;c.fill();c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();
    const r0=ROWS[PICK];badge(`(${r0[0]}, ${r0[1]}, ${r0[2]})`,P[0],P[1]-22,{s:NW?11:13,col:C.sum,al:k})}
  if(si>=3){const w=NW?W-24:Math.min(tw,W*.42),h=NW?66:78,x=12,y=side?ty+th+62:ty;panel(x,y,w,h);txt("눈금 맞추기 (모델이 거리를 재는 좌표)",x+10,y+17,{s:NW?10:11,w:800});
    [["면적 40 ~ 160 m²","→ 0 ~ 12",C.X],["걷는 시간 0 ~ 30분","→ 0 ~ 10",C.Y],["연식 0 ~ 40년","→ 0 ~ 12",C.Z]].forEach(([a,b,col],i)=>{txt(a,x+10,y+34+i*(NW?13:15),{s:NW?9:11,w:700,col});txt(b,x+w-10,y+34+i*(NW?13:15),{a:"right",s:NW?9:11,mono:1,w:800,col:C.ink})})}
  if(si>=1&&!side)return;if(si>=1){const r=NW?14:18;xface("f_x2",tx+tw-r-6,ty+th+r+10,r,C.Y,"새 열: 역까지 걷는 시간")}}

/* ---------- 3 몇 무리가 맞나 (K-means) ---------- */
const KS=["2","3","4","5","6","7","8"];
function s3(si,f,T){const NW=NARROW(),side=W>=700;const showChart=si>=2&&si<=3;const pr=cam({T,cx:showChart&&side?W*.38:W/2,wk:showChart&&side?.7:1,k:showChart&&side?19:undefined});axesN(pr,AX,{al:.85});
  const KM=D.kmeans,colored=si===0||si>=3,ck=si===0?ease(f*1.4):1;
  if(si===0||si>=4){/* 점 → 중심 실 */ROWS.forEach((r,i)=>{if(i%3)return;const m=MAP.km[KM.lab[i]];line3(pr,PS[i],KM.centers[KM.lab[i]],m<3?GCOL()[m]:C.vio,.6,null,.25*ck)})}
  const cres=si>=4;
  dots(ROWS.map((r,i)=>({pr:pr(...PS[i]),col:colored?mix(C.off,colOf("km",i),ck):C.off,r:cres&&HOOD[i]===1?(NW?3:3.8):(NW?2.2:2.9),al:cres&&HOOD[i]!==1?.35:.9,ring:cres&&HOOD[i]===1?C.ink:null,rw:1})));
  if(si===0||si>=3)KM.centers.forEach((m,j)=>{const P=pr(...m),col=GCOL()[MAP.km[j]]||C.vio,s=9;c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.moveTo(P[0]-s,P[1]-s);c.lineTo(P[0]+s,P[1]+s);c.moveTo(P[0]+s,P[1]-s);c.lineTo(P[0]-s,P[1]+s);c.stroke();c.strokeStyle=col;c.lineWidth=3;c.stroke()});
  if(si===1){const k=KS[Math.floor(T*2.5)%KS.length];badge(`무리 수 k = ${k} ?`,W/2,H*.18,{s:NW?16:22,col:C.sum})}
  if(showChart){const w=side?W*.32:Math.min(260,W-24),h=side?H*.52:(NW?104:124),x=side?W-w-12:12,y=side?H*.22:H-h-12,show=si===2?Math.min(7,ease(f*1.3)*7):7;
    const m=chart(x,y,w,h,{xr:[2,8],yr:[.4,.65],xt:[2,3,4,5,6,7,8],yt:[.4,.5,.6],yf:v=>v.toFixed(1),title:"무리 수 k → 실루엣 점수",pl:30});
    const xs=[],ys=[];KS.forEach((k,i)=>{if(i<show){xs.push(+k);ys.push(KM.sil[k])}});pline(m,xs,ys,C.sum,2.2,{dots:1});
    if(si===3){const b=KM.best_k,v=KM.sil[String(b)];c.beginPath();c.arc(m.X(b),m.Y(v),7,0,7);c.strokeStyle=C.plain;c.lineWidth=2.5;c.stroke();txt(`k = ${b} · ${f3(v)}`,m.X(b)+10,m.Y(v)-8,{s:12,mono:1,w:800,col:C.plain})}}
  if(si===2&&!showChart)return;
  if(cres){const sp=Object.values(KM.crescent_split).filter(v=>v>0).sort((a,b)=>b-a);badge(`휜 골목 130채 → ${sp.join(" + ")}채로 갈림`,W/2,20,{s:NW?11:13,col:C.sum})}
  if(si===0)badge("K-means · 중심 셋",W/2,20,{s:NW?11:13,col:C.sum});
  if(si>=3&&!(si===3&&!side))legend(HLEG().slice(0,3),12,H-50)}

/* ---------- 4 묶음 나무 (와드 계층 군집) ---------- */
const WM=D.ward.merges, HMAX=WM[WM.length-1][2], TREEH=9.5;
const TY=h=>TREEH*Math.sqrt(h/HMAX);
/* 합친 마디의 바닥 위치 = 묶인 집들의 (x1, x3) 평균 */
const NODE=(()=>{const P=PS.map(p=>[p[0],p[2],1,0]);WM.forEach(([a,b,h])=>{const A=P[a],B=P[b],n=A[2]+B[2];P.push([(A[0]*A[2]+B[0]*B[2])/n,(A[1]*A[2]+B[1]*B[2])/n,n,h])});return P})();
function cutLabels(h){const par=Array.from({length:N+WM.length},(_,i)=>i);const find=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x};
  WM.forEach(([a,b,hh],i)=>{if(hh<h){par[find(a)]=N+i;par[find(b)]=N+i}});const lab=Array.from({length:N},(_,i)=>find(i));return lab}
function wardColors(lab){const cnt={};lab.forEach(v=>cnt[v]=(cnt[v]||0)+1);const big=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);const pal=[C.plain,C.sum,C.drop,C.vio,C.cyan,C.Y];
  const m={};big.forEach((v,i)=>m[v]=i<pal.length?pal[i]:C.off);return {col:lab.map(v=>m[v]),k:big.length}}
const CUTS=[2,3,4,5,6].map(k=>D.ward.cut[String(k)]);
function s4(si,f,T){const NW=NARROW();const flat=si===0?0:si===1?ease(f*1.4):1;const pr=cam({T,center:[6,4.2,6]});
  axesN(pr,flat<.5?AX.map((a,j)=>j===1?{...a,al:1-flat*2}:a):AX.map((a,j)=>j===1?{name:"합친 높이",ticks:[],len:10.5,col:C.sum,al:(flat-.5)*2}:a));
  const nShow=si===0?Math.floor(ease(f*1.1)*160):si===1?Math.floor(160+ease(f*1.3)*(WM.length-160)):WM.length;
  let cut=null,cols=null;if(si===2){const t=ease(f*1.2),j=Math.min(4,Math.floor(t*5));cut=CUTS[j]}else if(si>=3)cut=D.ward.cut["3"];
  if(cut!==null)cols=wardColors(cutLabels(cut));
  if(si>=3)cols={col:ROWS.map((_,i)=>colOf("ward",i)),k:3};   /* 셋으로 자른 결과는 동네 색에 맞춰 칠함 */
  /* 가지 */for(let i=0;i<nShow;i++){const [a,b,h]=WM[i],P=NODE[N+i],y=flat*TY(h)+(1-flat)*0;
    if(flat<.05){/* 3D에서: 가장 가까운 무리끼리 잇는 짧은 실 */const pa=a<N?PS[a]:null,pb=b<N?PS[b]:null;if(pa&&pb)line3(pr,pa,pb,C.sum,1.4,null,.8);continue}
    [a,b].forEach(ch=>{const Q=NODE[ch],yc=ch<N?0:TY(NODE[ch][3])*flat;line3(pr,[Q[0],yc,Q[1]],[Q[0],y,Q[1]],C.sum,.7,null,.45);line3(pr,[Q[0],y,Q[1]],[P[0],y,P[1]],C.sum,.7,null,.45)})}
  dots(ROWS.map((r,i)=>({pr:pr(PS[i][0],PS[i][1]*(1-flat),PS[i][2]),col:cols?cols.col[i]:C.off,r:NW?2.1:2.7,al:.9,ring:si>=3&&HOOD[i]===1?C.ink:null,rw:1})));
  if(cut!==null){const y=TY(cut);poly(pr,[[0,y,0],[12,y,0],[12,y,12],[0,y,12]],C.sum,C.sum,.1,1.2);badge(`여기서 자르면 무리 ${cols.k}개`,W/2,20,{s:NW?11:13,col:C.sum})}
  else if(si===0)badge("가장 가까운 둘부터 하나씩 합침",W/2,20,{s:NW?11:13,col:C.sum});
  else badge(`합친 횟수 ${nShow} / ${WM.length}`,W/2,20,{s:NW?11:13,col:C.sum});
  if(flat>.3){const r=NW?14:18;c.globalAlpha=Math.min(1,(flat-.3)*2);xface("f_x2",W-r-16,H-r-22,r,C.Y,"X2 잠깐 휴식");c.globalAlpha=1}
  if(si>=3){const lab=cutLabels(cut),ids=[...new Set(lab.filter((_,i)=>HOOD[i]===1))];badge(`휜 골목 → 무리 ${ids.length}개로 갈림`,W/2,H-16,{s:NW?11:13,col:C.plain})}}

/* ---------- 5 촘촘함으로 묶기 (DBSCAN) ---------- */
const EPS=D.dbscan.eps;
const NB=(()=>PS.map((p,i)=>{const o=[];PS.forEach((q,j)=>{if(i!==j&&Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<=EPS)o.push(j)});return o}))();
/* 퍼져 나가는 순서: 무리마다 가장 이웃이 많은 집에서 시작해 이웃을 따라 번호를 매김 */
const SPREAD=(()=>{const lab=D.dbscan.lab,ord=new Array(N).fill(-1);const ids=[...new Set(lab)].filter(v=>v>=0);let maxd=0;
  ids.forEach(v=>{let s=-1,best=-1;lab.forEach((l,i)=>{if(l===v&&NB[i].length>best){best=NB[i].length;s=i}});const q=[s];ord[s]=0;while(q.length){const x=q.shift();if(!D.dbscan.core[x])continue;NB[x].forEach(y=>{if(ord[y]<0&&lab[y]===v){ord[y]=ord[x]+1;maxd=Math.max(maxd,ord[y]);q.push(y)}})}});return {ord,maxd}})();
/* 공 하나를 보여 줄 집: 휜 골목 한쪽 끝, 이웃이 8채 안팎인 촘촘한 집 */
const DEMO_I=(()=>{let b=1e9,s=0;ROWS.forEach((r,i)=>{if(HOOD[i]===1&&D.dbscan.core[i]&&PS[i][0]<4.5){const d=Math.abs(NB[i].length-8);if(d<b){b=d;s=i}}});return s})();
function ball(pr,p,col,al){const P=pr(...p),Q=pr(p[0]+EPS,p[1],p[2]),R=Math.hypot(P[0]-Q[0],P[1]-Q[1]);c.globalAlpha=al*.18;c.beginPath();c.arc(P[0],P[1],R,0,7);c.fillStyle=col;c.fill();c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=1.2;c.stroke();c.globalAlpha=1}
function s5(si,f,T){const NW=NARROW();const pr=cam({T});axesN(pr,AX,{al:.85});const DB=D.dbscan;
  if(si===0){ROWS.forEach((r,i)=>{if(i%7===Math.floor(T*2)%7)ball(pr,PS[i],C.cyan,.5)})}
  if(si===1){ball(pr,PS[DEMO_I],C.sum,1);NB[DEMO_I].forEach(j=>line3(pr,PS[DEMO_I],PS[j],C.sum,1.2,null,.8))}
  const lim=si<2?-1:si===2?ease(f*1.2)*SPREAD.maxd:1e9;
  dots(ROWS.map((r,i)=>{const on=DB.lab[i]>=0&&SPREAD.ord[i]>=0&&SPREAD.ord[i]<=lim,noise=si>=3&&DB.lab[i]<0;
    const nb=si===1&&(i===DEMO_I||NB[DEMO_I].includes(i));return{pr:pr(...PS[i]),col:on?colOf("db",i):nb?C.sum:C.off,r:noise?(NW?3.2:4):(si===1&&(i===DEMO_I||NB[DEMO_I].includes(i)))?(NW?3.2:4):(NW?2.2:2.9),al:si===1&&!(i===DEMO_I||NB[DEMO_I].includes(i))?.4:.92,ring:noise?C.ink:null,rw:1.6}}));
  if(si===0)badge("집마다 반지름 공",W/2,20,{s:NW?11:13,col:C.cyan});
  if(si===1)badge(`반지름 ${EPS} · 공 안 ${NB[DEMO_I].length+1}채 (자기 포함) ≥ ${DB.min_samples} → 촘촘한 집`,W/2,20,{s:NW?10:13,col:C.sum});
  if(si===2)badge("촘촘한 집에서 이웃으로 번져 나감",W/2,20,{s:NW?11:13,col:C.sum});
  if(si>=3){badge(`무리 ${DB.k}개 · 회색 ${DB.noise}채 (외딴 집 ${DB.noise_planted}채 모두 포함)`,W/2,20,{s:NW?10:13,col:C.sum});legend(HLEG(),12,H-64)}}

/* ---------- 6 확률 구름 (가우시안 혼합) ---------- */
function blend(p){const cols=[0,1,2].map(j=>{const lab=Object.keys(MAP.gm).find(k=>MAP.gm[k]===j);return lab===undefined?null:[+lab,hex(GCOL()[j])]});let r=0,g=0,b=0;
  cols.forEach(cc=>{if(!cc)return;const w=p[cc[0]];r+=w*cc[1][0];g+=w*cc[1][1];b+=w*cc[1][2]});return`rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`}
const UNS=ROWS.map((_,i)=>D.gmm.pmax[i]<.9);
const UNS_I=(()=>{let b=1,s=0;D.gmm.pmax.forEach((v,i)=>{if(v<b){b=v;s=i}});return s})();
function ellipsoid(pr,E,col,al){const m=E.mean,a=E.axes;[[0,1],[0,2],[1,2]].forEach(([i,j])=>{const pts=[];for(let k=0;k<=40;k++){const u=k/40*Math.PI*2;pts.push(pr(m[0]+Math.cos(u)*a[i][0]+Math.sin(u)*a[j][0],m[1]+Math.cos(u)*a[i][1]+Math.sin(u)*a[j][1],m[2]+Math.cos(u)*a[i][2]+Math.sin(u)*a[j][2]))}
  c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=1.6;c.beginPath();pts.forEach((s,q)=>q?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.stroke();c.globalAlpha=al*.08;c.fillStyle=col;c.fill();c.globalAlpha=1})}
function s6(si,f,T){const NW=NARROW();const pr=cam({T});axesN(pr,AX,{al:.85});const GM=D.gmm,k=si===0?ease(f*1.3):1;
  GM.ell.forEach((E,j)=>ellipsoid(pr,E,GCOL()[MAP.gm[j]]||C.vio,k));
  const cres=si>=3;
  dots(ROWS.map((r,i)=>({pr:pr(...PS[i]),col:si===0?mix(C.off,colOf("gm",i),k):blend(GM.p[i]),r:(si===2&&UNS[i])||(cres&&HOOD[i]===1)?(NW?3.2:4):(NW?2.2:2.8),al:si===2&&!UNS[i]?.35:cres&&HOOD[i]!==1?.35:.92,ring:(si===2&&UNS[i])?C.ink:cres&&HOOD[i]===1?C.ink:null,rw:1.4})));
  if(si===0)badge("무리마다 타원 구름 (2 표준편차)",W/2,20,{s:NW?11:13,col:C.sum});
  if(si===1){/* 한 집의 확률 막대 */const p=GM.p[UNS_I],P=pr(...PS[UNS_I]);c.beginPath();c.arc(P[0],P[1],7,0,7);c.strokeStyle=C.ink;c.lineWidth=2.5;c.stroke();
    const w=NW?150:200,h=NW?78:92,x=W-w-12,y=H-h-12;panel(x,y,w,h);txt("이 집이 각 구름일 확률",x+10,y+17,{s:NW?10:11,w:800});
    [0,1,2].forEach(j=>{const lab=+Object.keys(MAP.gm).find(q=>MAP.gm[q]===j),v=p[lab],yy=y+28+j*(NW?15:19),bw=(w-90)*v;c.fillStyle=GCOL()[j];c.fillRect(x+10,yy,Math.max(2,bw),NW?9:11);txt(f3(v),x+16+Math.max(2,bw),yy+(NW?8:10),{s:10,mono:1,w:800})})}
  if(si===2)badge(`가장 큰 확률 < 0.9 · 애매한 집 ${GM.unsure}채`,W/2,20,{s:NW?11:13,col:C.sum});
  if(si>=3){const n=new Set(GM.lab.filter((_,i)=>HOOD[i]===1)).size;badge(`휜 골목 → 구름 ${n}개로 갈림`,W/2,20,{s:NW?11:13,col:C.plain})}}

/* ---------- 7 홀로 남는 집 (고립 숲) ---------- */
const IS=D.iso, DM=IS.demo;
function s7(si,f,T){const NW=NARROW();const pr=cam({T});axesN(pr,AX,{al:.85});
  const flag=si>=2,odd=DM.odd,home=DM.home;
  if(si<=1){box3(pr,[0,0,0],[12,10,12],C.mute,1,.5,[4,3])}
  if(si===1){const first=f<.5,cuts=first?DM.odd_cuts:DM.home_cuts,t=first?f/.5:(f-.5)/.5,n=Math.min(cuts.length,Math.floor(ease(t*1.15)*cuts.length+.001)),col=first?C.plain:C.drop;
    for(let k=0;k<n;k++){const [ax,v,lo,hi]=cuts[k];const L=k===n-1;box3(pr,lo,hi,col,L?2.2:1,L?1:.35)}
    badge(`${first?"외딴 집":"동네 집"} · 칼질 ${n}번`,W/2,20,{s:NW?12:14,col})}
  dots(ROWS.map((r,i)=>{const isF=flag&&IS.flag[i],real=HOOD[i]<0,fal=si>=3&&isF&&!real,dem=si<=1&&(i===odd||i===home);
    return{pr:pr(...PS[i]),col:dem?(i===odd?C.plain:C.drop):isF?(real?C.sum:C.vio):C.off,r:dem||isF?(NW?3.6:4.6):(NW?2:2.6),al:isF||dem?1:.45,ring:isF?C.ink:null,rw:fal?3:1.4}}));
  if(si===0)badge("아무 축이나 골라 아무 데나 칼질",W/2,20,{s:NW?11:13,col:C.mute});
  if(si>=2){badge(`짚은 ${IS.flagged}채 중 진짜 외딴 집 ${IS.hit}채`,W/2,20,{s:NW?11:13,col:C.sum});
    const w=NW?160:210,h=NW?70:82,x=12,y=H-h-12;panel(x,y,w,h);txt("나무 200그루 평균 칼질",x+10,y+17,{s:NW?10:11,w:800});
    [["외딴 집",IS.cuts_out,C.sum],["동네 집",IS.cuts_in,C.off]].forEach(([n,v,col],i)=>{const yy=y+28+i*(NW?18:22),bw=(w-110)*v/9;txt(n,x+10,yy+9,{s:10,w:700,col:C.mute});c.fillStyle=col;c.fillRect(x+60,yy,bw,NW?9:11);txt(v.toFixed(1)+"번",x+64+bw,yy+9,{s:10,mono:1,w:800})})}
  if(si>=3)legend([["진짜 외딴 집",C.sum,C.ink],["동네 끝자락",C.vio,C.ink]],W-130,H-34)}

/* ---------- 8 동네 지도 (PCA) ---------- */
const PCA_=D.pca,MU=PCA_.mean,C1=PCA_.comp[0],C2=PCA_.comp[1];
const proj=p=>{const d=[p[0]-MU[0],p[1]-MU[1],p[2]-MU[2]],a=d[0]*C1[0]+d[1]*C1[1]+d[2]*C1[2],b=d[0]*C2[0]+d[1]*C2[1]+d[2]*C2[2];return[MU[0]+a*C1[0]+b*C2[0],MU[1]+a*C1[1]+b*C2[1],MU[2]+a*C1[2]+b*C2[2]]};
function s8(si,f,T){const NW=NARROW(),side=W>=700,map=si>=2;const pr=cam({T,cx:map&&side?W*.33:W/2,cy:map&&!side?H*.36:H*.56,wk:map&&side?.62:1,k:map?(side?24:30):undefined});axesN(pr,AX,{al:.8});
  const flat=si<2?0:si===2?ease(f*1.3):1;
  if(si>=1){const s1=Math.sqrt(PCA_.evr[0])*9,s2=Math.sqrt(PCA_.evr[1])*9,cn=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[MU[0]+a*s1*C1[0]+b*s2*C2[0],MU[1]+a*s1*C1[1]+b*s2*C2[1],MU[2]+a*s1*C1[2]+b*s2*C2[2]]);poly(pr,cn,C.vio,C.vio,.12,1)}
  dots(ROWS.map((r,i)=>{const p=PS[i],q=proj(p),t=flat;return{pr:pr(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t),col:colOf("db",i),r:NW?2.1:2.7,al:.85}}));
  const k=si===0?ease(f*1.4):1;[[C1,C.sum,"첫 축",PCA_.evr[0]],[C2,C.vio,"둘째 축",PCA_.evr[1]]].forEach(([v,col,n,e])=>{const L=Math.sqrt(e)*9*k,a=MU,b=[MU[0]+v[0]*L,MU[1]+v[1]*L,MU[2]+v[2]*L];line3(pr,a,b,col,4);const B=pr(...b);if(k>.9)badge(`${n} ${f3(e)}`,B[0],B[1]-14,{s:NW?10:12,col})});
  if(map){const w=side?W*.34:Math.min(300,W-24),h=side?H*.62:H*.3,x=side?W-w-12:12,y=side?H*.2:H-h-12,al=si===2?ease(f*1.3-.3):1;if(al>0){c.globalAlpha=al;
    const xs=PCA_.xy.map(p=>p[0]),ys=PCA_.xy.map(p=>p[1]),xr=[Math.min(...xs)-.5,Math.max(...xs)+.5],yr=[Math.min(...ys)-.5,Math.max(...ys)+.5];
    const m=chart(x,y,w,h,{xr,yr,xt:[],yt:[],title:`동네 지도 · 축 2개 ${f3(PCA_.two)}`,pl:12,pb:12});
    PCA_.xy.forEach((p,i)=>{c.beginPath();c.arc(m.X(p[0]),m.Y(p[1]),NW?1.8:2.4,0,7);c.fillStyle=colOf("db",i);c.globalAlpha=al*.9;c.fill()});c.globalAlpha=al;
    txt("첫 축 →",x+w-10,y+h-4,{a:"right",s:10,w:800,col:C.sum,al});txt("↑ 둘째 축",x+14,y+40,{s:10,w:800,col:C.vio,al});c.globalAlpha=1}}
  if(si>=3)badge("묶기(색) + 줄이기(지도)",side?W*.33:W/2,20,{s:NW?11:13,col:C.sum})}

/* ---------- 9 연표 · 코드 · 결과 ---------- */
const HIST=[[1901,"PCA","피어슨",C.vio],[1963,"와드 계층 군집","와드",C.sum],[1967,"K-means","매퀸",C.plain],[1977,"EM (가우시안 혼합)","뎀프스터 외",C.drop],[1987,"실루엣 점수","루소",C.Y],[1996,"DBSCAN","에스터 외",C.cyan],[2008,"고립 숲","리우·팅·저우",C.sum]];
function s9(si,f,T){const NW=NARROW();
  if(si<2){/* 2D 연표: 같은 간격, 이름표는 위아래로 번갈아 */const x0=W*.08,x1=W*.92,y=H*.55,n=HIST.length;c.strokeStyle=C.X;c.lineWidth=2.4;c.beginPath();c.moveTo(x0-10,y);c.lineTo(x1+14,y);c.stroke();txt("시간 →",x1+14,y-10,{a:"right",s:NW?10:12,w:800,col:C.X});
    HIST.forEach(([yr,nm,who,col],i)=>{const k=si===0?(i<3?ease(f*2.4-i*.5):0):i<3?1:ease(f*2.4-(i-3)*.5);if(k<=0)return;const x=x0+(x1-x0)*i/(n-1),up=i%2===0,L=(NW?46:70)*k,ty=up?y-L:y+L;
      c.globalAlpha=k;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,ty);c.stroke();c.beginPath();c.arc(x,y,NW?4:6,0,7);c.fillStyle=col;c.fill();c.globalAlpha=1;
      txt(String(yr),x,up?y+18:y-10,{a:"center",s:NW?9:12,mono:1,w:800,col:C.X,al:k});badge(nm,x,up?ty-12:ty+12,{s:NW?8:12,col,al:k});txt(who,x,up?ty-32:ty+36,{a:"center",s:NW?8:11,w:600,col:C.mute,al:k})});return}
  const rows=[["장면","모델","결과 (400채)"],["몇 무리가 맞나","K-means · 실루엣",`k = ${D.kmeans.best_k} · ${f3(D.kmeans.sil[String(D.kmeans.best_k)])}`],["묶음 나무","와드 계층 군집",`${D.ward.merges.length}번 합침`],["촘촘함으로",`DBSCAN · ${EPS} · ${D.dbscan.min_samples}`,`무리 ${D.dbscan.k} · 회색 ${D.dbscan.noise}`],
    ["확률 구름","가우시안 혼합 · 3",`애매한 집 ${D.gmm.unsure}`],["홀로 남는 집","고립 숲 · 200그루",`${D.iso.hit} / ${D.iso.flagged}`],["동네 지도","PCA · 축 2개",f3(D.pca.two)]];
  const x=14,w=W-28,rh=Math.min(44,(H-40)/rows.length),y0=(H-rh*rows.length)/2;panel(x,y0-8,w,rh*rows.length+12);
  rows.forEach((r,i)=>{const y=y0+rh*i+rh*.62,al=i===0?1:Math.min(1,f*8-i+1);if(al<=0)return;r.forEach((v,j)=>txt(v,x+(NW?8:12)+(NW?[0,w*.3,w*.64]:[0,w*.3,w*.64])[j],y,{s:NW?(j===2?10:9):13,w:i===0?700:j===2?800:600,mono:j===2&&i>0,col:i===0?C.mute:j===2?C.sum:C.ink,al}));
    if(i>0){c.strokeStyle=C.grid;c.lineWidth=1;c.beginPath();c.moveTo(x+8,y0+rh*i);c.lineTo(x+w-8,y0+rh*i);c.stroke()}});
  txt("랩타운 하숙집 400채 · 가격표 없음 · 예시 데이터 (시드 11)",W/2,H-10,{a:"center",s:11,col:C.mute})}

/* ---------- 10 정리와 대가: 숨은 이름표 공개 ---------- */
function s10(si,f,T){const NW=NARROW(),side=W>=700,bars=si>=1&&si<=2;const pr=cam({T,cx:bars&&side?W*.36:W/2,cy:bars&&!side?H*.36:H*.56,wk:bars&&side?.7:1,k:bars&&!side?30:undefined});axesN(pr,AX,{al:.85});
  const k=si===0?ease(f*1.3):1;dots(ROWS.map((r,i)=>({pr:pr(...PS[i]),col:mix(C.off,hoodCol(i),k),r:NW?2.2:2.9,al:.9,ring:HOOD[i]<0&&k>.9?C.ink:null,rw:1.4})));
  if(!bars)legend([[HNAME[0],GCOL()[0]],[HNAME[1],GCOL()[1]],[HNAME[2],GCOL()[2]],["외딴 집",C.off,C.ink]],12,H-(si>=4?110:64));
  if(si===0)badge("숨겨 둔 동네 이름표 공개",W/2,20,{s:NW?12:14,col:C.sum});
  if(bars){const items=[["K-means",D.kmeans.ari,C.plain],["와드 나무",D.ward.ari,C.plain],["가우시안 혼합",D.gmm.ari,C.plain],["DBSCAN",D.dbscan.ari,C.sum]],w=side?W*.34:Math.min(300,W-24),h=side?H*.5:H*.3,x=side?W-w-12:12,y=side?H*.25:H-h-12;
    panel(x,y,w,h);txt("숨은 동네와 맞은 정도 (ARI)",x+10,y+18,{s:NW?10:12,w:800});const bh=(h-46)/items.length;
    items.forEach(([n,v,col],i)=>{const yy=y+30+i*bh,lw=NW?72:90,bw=(w-lw-56)*(si===1?ease(f*1.3):1)*v;txt(n,x+10,yy+bh*.55,{s:NW?9:11,w:700,col:C.mute});rr(x+lw,yy+bh*.2,w-lw-56,bh*.45,4);c.fillStyle=C.grid;c.fill();c.fillStyle=col;c.fillRect(x+lw,yy+bh*.2,Math.max(2,bw),bh*.45);
      if(si===2)txt(f3(v),x+w-10,yy+bh*.55,{a:"right",s:NW?10:12,mono:1,w:800,col})});
    txt("0 = 아무렇게나 · 1 = 이름표와 똑같이",x+w/2,y+h-8,{a:"center",s:NW?9:10,col:C.mute})}
  if(si===3)badge("사람 몫: 눈금 맞추기 · 무리 모양 고르기 · 이름 붙이기",W/2,H-16,{s:NW?10:13,col:C.plain});
  if(si>=4)chips(KEY,10)}

const S=[s1,s2,s3,s4,s5,s6,s7,s8,s9,s10];

function replay(){
const A=(v,m)=>{if(!v)throw Error(m)},D=20000,L=D/100,j=L/2,key=p=>p.join(','),ds=(a,b)=>{let x=Array.isArray(a)?a:p[a],y=Array.isArray(b)?b:p[b];return (x[0]-y[0])**2+(x[1]-y[1])**2},ek=(a,b)=>a<b?a+','+b:b+','+a;
let P=new Map;function add(x){P.set(key(x),x)}function del(x){A(P.has(key(x)),'actual template removal');P.delete(key(x))}
for(let x=-1600;x<=D+1600;x+=100)for(let y=-1600;y<=1600;y+=100)if(y!=0)add([x,y]);
for(let x=-1550;x<D+1600;x+=100)add([x,x<0?65:-65]);
del([50,-65]);add([25,65]);add([75,-65]);del([D,100]);add([D-50,140]);add([D+50,140]);
let p=[...P.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),n=p.length,at=new Map(p.map((a,i)=>[key(a),i])),cells=new Map,near=new Map;
for(let i=0;i<n;i++){let[x,y]=p[i],k=Math.floor(x/100)+','+Math.floor(y/100);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)}
function square(s,r){let[x,y]=p[s],a=[];for(let i=Math.floor((x-r)/100);i<=Math.floor((x+r)/100);i++)for(let k=Math.floor((y-r)/100);k<=Math.floor((y+r)/100);k++)for(let u of cells.get(i+','+k)??[])if(Math.abs(p[u][0]-x)<=r&&Math.abs(p[u][1]-y)<=r)a.push(u);return a}
const C={sites:n,nearestTargets:0,baselineDirect:0,baselineColumns:0,actualCoreRows:0,actualOrdinaryRows:0,strictTieSigns:0,extraTies:0,unresolvedTies:0,jointColumns:0,baselineZeroOrdinaryCandidates:0,portChecks:0};
function N(t){if(!near.has(t)){let a=square(t,150).filter(s=>s!=t),md=Math.min(...a.map(s=>ds(p[s],p[t])));A(md<=12200,'original physical nearest radius');near.set(t,a.filter(s=>ds(p[s],p[t])==md));C.nearestTargets++}return near.get(t)}
const am={'0,-100':[-4,-1],'100,100':[4,1]},bm={'-100,-200':[-1,-1],'100,-200':[1,-1],'-50,-140':[1,1]};
function v1(i){let[x,y]=p[i],a=am[key(p[i])];if(a)return a;let b=bm[key([x-D,-y])];return b?[b[0],-b[1]]:[0,0]}
function v2(i){let[x,y]=p[i];if(x<0){if(y==-100&&x%100==0)return[0,x/100];if(y==65&&(x+50)%100==0)return[0,(-x-50)/100]}
 if(x>=200&&x<=D-100&&y==100&&x%100==0){let i=x/100;return[0,Math.min(i,L-i)]}
 if(x>=150&&x<=D-50&&y==-65&&(x-50)%100==0){let i=(x-50)/100;return[0,-Math.min(i,L-i-1)-(i==j?1:0)]}
 if(x>=D+100&&y==100&&x%100==0)return[0,(x-D)/100];
 if(x>=D+50&&y==-65&&(x-50)%100==0)return[0,-(x-D-50)/100];
 return[0,0]}
function v3(i){return key(p[i])==key([D,-100])?[1,0]:[0,0]}
function polys(i,j){let z=Array(7).fill(0n),a=[p[i],v1(i),v2(i),v3(i)],b=[p[j],v1(j),v2(j),v3(j)],d=a.map((v,k)=>[BigInt(v[0]-b[k][0]),BigInt(v[1]-b[k][1])]);for(let r=0;r<4;r++)for(let s=0;s<4;s++)z[r+s]+=d[r][0]*d[s][0]+d[r][1]*d[s][1];return z}
function diff(u,s,t){let a=polys(u,t),b=polys(s,t);return a.map((x,i)=>x-b[i])}const sign=a=>a.find(x=>x!==0n)??0n;
let X=at.get(key([D-50,140])),T=at.get(key([D,200])),U=at.get(key([D-100,100])),V=at.get(key([D-100,200])),mid=at.get(key([100*j,-100])),leftTooth=at.get(key([100*(j-1)+50,-65])),rightTooth=at.get(key([100*j+50,-65])),zero=new Set;
A(sign(diff(leftTooth,rightTooth,mid))>0n,'seam farther tooth');zero.add(leftTooth+'>'+mid);
for(let t=0;t<n;t++)if(p[t][1]==-100&&Math.abs(p[t][0]-D)<=1400){let a=N(t);if(a.length==2&&a.every(s=>p[s][1]==-65&&N(s).includes(t))){let[s,u]=a,sg=sign(diff(s,u,t));A(sg!==0n,'B upper chain clearing');zero.add((sg>0n?s:u)+'>'+t)}}
for(let r of zero){let[s,t]=r.split('>').map(Number);A(!zero.has(t+'>'+s),'joint cleared marks no contradiction')}
function w(s,t){return s==X&&t==T?0:zero.has(s+'>'+t)?0:zero.has(t+'>'+s)?2:N(s).includes(t)?1:2}
function basecap(s,u){let c=(N(u).includes(s)?w(s,u):0)+(N(s).includes(u)?w(u,s):0);if(ek(s,u)==ek(T,X)||ek(s,u)==ek(T,U))c+=2;for(let t of square(s,150).filter(t=>t!=s&&t!=u&&N(t).includes(s)&&N(t).includes(u))){let sg=sign(diff(s,u,t));c+=sg>0n?w(s,t):sg<0n?w(u,t):Math.max(w(s,t),w(u,t))}return c}
A(sign(diff(V,T,X))>0n,'reflected B reverse tie');A(sign(diff(X,at.get(key([D+50,140])),T))>0n,'reflected B special mark tie');let rev=square(X,150).filter(u=>u!=T&&ds(u,X)<ds(T,X));A(rev.length==2&&rev.includes(X)&&rev.includes(U),'actual B reverse row in assembled patch');
let f=new Map,co=new Map;for(let t=0;t<n;t++)if(p[t][0]>=-1200&&p[t][0]<=D+1200&&Math.abs(p[t][1])<=1000){let a=N(t);for(let s of a)f.set(ek(s,t),[s,t]);for(let i=0;i<a.length;i++)for(let k=i+1;k<a.length;k++)co.set(ek(a[i],a[k]),[a[i],a[k]])}
for(let [k,e] of f){let[s,u]=e,d=(N(s).includes(u)?w(u,s):0)+(N(u).includes(s)?w(s,u):0)+(k==ek(T,X)?2:0);A(d==2,'assembled old forced direct weight');C.baselineDirect++}
co.set(ek(T,U),[T,U]);co.set(ek(T,X),[T,X]);for(let [k,e] of co){A(basecap(...e)<=2,'assembled baseline capacity');C.baselineColumns++}
function row(sp,tp,ordinary){let s=at.get(key(sp)),t=at.get(key(tp));A(s!==undefined&&t!==undefined,'source and target actual assembled');let r=ds(s,t),us=[];for(let u of square(t,Math.floor(Math.sqrt(r))))if(u!=s){let d=ds(u,t);if(d<r)us.push(u);else if(d==r){let v=sign(diff(u,s,t));if(v<=0n){us.push(u);C.extraTies++;if(v==0n)C.unresolvedTies++}else C.strictTieSigns++}}
 if(ordinary){C.actualOrdinaryRows++;for(let u of us){A(basecap(s,u)==0,'ordinary selected row zero baseline in assembly');C.baselineZeroOrdinaryCandidates++}}else C.actualCoreRows++;
 return{s,us}}
let ca=[[[-800,-100],[-850,65]],[[-750,65],[-800,-100]],[[-700,-100],[-750,65]],[[-650,65],[-700,-100]],[[-600,-100],[-650,65]],[[-550,65],[-600,-100]],[[-500,-100],[-550,65]],[[-450,65],[-500,-100]],[[-400,-100],[-450,65]],[[-350,65],[-400,-100]],[[-300,-100],[-350,65]],[[-250,65],[-300,-100]],[[-200,-100],[-250,65]],[[-150,65],[-200,-100]],[[-100,-100],[-150,65]],[[-50,65],[-100,-100]],[[0,-100],[-50,65]],[[25,65],[75,-65]],[[75,-65],[100,100]],[[100,100],[150,-65]],[[150,-65],[200,100]],[[200,100],[250,-65]],[[250,-65],[300,100]],[[300,100],[350,-65]],[[350,-65],[400,100]],[[400,100],[450,-65]],[[450,-65],[500,100]],[[500,100],[550,-65]],[[550,-65],[600,100]],[[600,100],[650,-65]],[[650,-65],[700,100]],[[700,100],[750,-65]],[[750,-65],[800,100]],[[800,100],[850,-65]]].map(([s,t])=>row(s,t,false)),cb=[[[[-800,-100],[-850,65]],[[-700,-100],[-750,65]],[[-600,-100],[-650,65]],[[-500,-100],[-550,65]],[[-400,-100],[-450,65]],[[-300,-100],[-350,65]],[[-200,-100],[-250,65]],[[-100,-100],[-150,65]],[[-50,-140],[150,65]],[[50,65],[200,-100]],[[150,65],[200,-100]],[[250,65],[200,-100]],[[350,65],[200,-100]],[[450,65],[300,-100]],[[550,65],[400,-100]],[[650,65],[500,-100]],[[750,65],[600,-100]]],[[[-750,65],[-900,-100]],[[-650,65],[-800,-100]],[[-550,65],[-700,-100]],[[-450,65],[-600,-100]],[[-350,65],[-500,-100]],[[-250,65],[-400,-100]],[[-150,65],[-300,-100]],[[-50,65],[-200,-100]],[[50,-140],[-250,65]],[[100,-100],[100,100]],[[200,-100],[200,100]],[[300,-100],[300,100]],[[400,-100],[400,100]],[[500,-100],[500,100]],[[600,-100],[600,100]],[[700,-100],[700,100]],[[800,-100],[800,100]]]].map(list=>list.map(([s,t])=>row([D+s[0],-s[1]],[D+t[0],-t[1]],false))),ordinary=[];
for(let i=0;i<=L;i++){let x=100*i;if(x>800&&x<D-800){let tp=i<j?[x+50,-65]:i>j?[x-50,-65]:[x,-100];ordinary.push(row([x,100],tp,true))}let z=x+50;if(z>800&&z<D-800){let tp=i<j?[x+100,100]:i>j?[x,100]:[x-100,100];ordinary.push(row([z,-65],tp,true))}}
A(ordinary.length==367,'real segment ordinary positions');let ports=[ek(at.get(key([800,100])),at.get(key([850,-65]))),ek(at.get(key([D-800,100])),at.get(key([D-850,-65])))];
let cases=[];for(let parity=0;parity<2;parity++){// if ordinary first/last marked choose core opposite-to-run port; otherwise core towards-run
 let Aport=parity==0?0:1,Bport=parity==0?1:0,rows=ca.filter((_,i)=>i%2==Aport).concat(cb[Bport],ordinary.filter((_,i)=>i%2==parity)),charge=new Map;
 for(let r of rows)for(let u of r.us){let k=ek(r.s,u);charge.set(k,(charge.get(k)??0)+2)}
 for(let[k,w]of charge){A(w+basecap(...k.split(',').map(Number))<=2,'real concatenated core+ordinary+baseline column capacity');C.jointColumns++}
 let ps=ports.map(k=>charge.get(k)??0);A(ps.every(x=>x==2),'real run ports each exactly once across core/ordinary parity');C.portChecks+=2;cases.push({parity,Aport,Bport,rows:rows.length,columns:charge.size,portCharges:ps});
}
return{counts:C,cases};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));

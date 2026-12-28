function synchronizedSupportAudit(){
 const mod=(x,p)=>(x%p+p)%p;function reduce(B,v,p){let a=v.slice();for(let r of B){let j=r.findIndex(x=>x!==0),c=a[j];if(c)a=a.map((x,k)=>mod(x-c*r[k],p));}return a}
 function add(B,v,p){let a=reduce(B,v,p),j=a.findIndex(x=>x!==0);if(j<0)return null;if(a[j]!==1)a=a.map(x=>mod(2*x,p));let C=B.map(r=>{let c=r[j];return c?r.map((x,k)=>mod(x-c*a[k],p)):r.slice()});C.push(a);C.sort((u,v)=>u.findIndex(x=>x!==0)-v.findIndex(x=>x!==0));return C}
 const digits=(v,n,p)=>Array.from({length:n},()=>{let x=v%p;v=Math.floor(v/p);return x}),out=[];
 for(let t of [5,6]){let D=[];for(let i=0;i<2**t;i++)for(let j=0;j<3**t;j++){let p=digits(i,t,2),q=digits(j,t,3);D.push({v:[1,...p],w:[1,...q],good:i!==0&&j!==0,p,q})}
 let E=[[],[]],saved=[];for(;;){let x=D.find(z=>add(E[0],z.v,2)&&add(E[1],z.w,3));if(!x)break;E[0]=add(E[0],x.v,2);E[1]=add(E[1],x.w,3);saved.push(x)}
 let H=[[],[]],rounds=0,alive=x=>!!add(H[0],x.v,2)&&!!add(H[1],x.w,3);for(;;){let x=D.find(z=>!z.good&&alive(z));if(!x)break;H=[add(H[0],x.v,2),add(H[1],x.w,3)];rounds++;if(rounds>2)throw Error("hidden codim bound")}
 let surv=D.filter(alive),stored=saved.filter(alive);if(surv.some(x=>!x.good)||stored.length===0||saved.length<=4)throw Error("synchronized verifier");
 let nodes=0;function search(H,b){nodes++;let x=D.find(z=>!z.good&&add(H[0],z.v,2)&&add(H[1],z.w,3));if(!x)return D.find(z=>add(H[0],z.v,2)&&add(H[1],z.w,3));if(!b)return null;return search([add(H[0],x.v,2),H[1]],b-1)||search([H[0],add(H[1],x.w,3)],b-1)}
 let witness=search([[],[]],2);if(!witness?.good)throw Error("exact branch");let Hf=[[],[]];for(let [i,j] of [[0,1],[1,0]]){let z=D[i*(3**t)+j];if(z.good||!add(Hf[0],z.v,2)||!add(Hf[1],z.w,3))throw Error("forced bad");Hf=[add(Hf[0],z.v,2),add(Hf[1],z.w,3)]}let af=z=>!!add(Hf[0],z.v,2)&&!!add(Hf[1],z.w,3),sf=D.filter(af),ss=saved.filter(af);if(sf.some(z=>!z.good)||!ss.length)throw Error("forced over-shrink");out.push({t,featureDomain:D.length,good:D.filter(z=>z.good).length,synchronized:saved.length,rounds,codims:H.map(x=>x.length),survivors:surv.length,stored:stored.length,nodes,witness:[witness.p,witness.q],forcedOvershrink:{ranks:Hf.map(x=>x.length),survivors:sf.length,stored:ss.length}})
 }
 let mons=[];function make(i,a){if(i===8){mons.push(a);return}make(i+1,a);if(a.length<3)for(let c=1;c<(i<4?2:3);c++)make(i+1,a.concat([[i,c]]))}make(0,[]);
 let B2=[],B3=[],bad=0,bad2=0,bad3=0,good=0;
 for(let i=0;i<16;i++)for(let j=0;j<81;j++){let a=digits(i,4,2),b=digits(j,4,3),x=a.concat(b),q2=((a[0]&a[1])^(a[2]&a[3])),q3=(b[0]*b[1]+b[2]*b[3])%3;bad2+=Number(q2===0);bad3+=Number(q3===0);if(q2===1&&q3!==0){good++;continue}bad++;let r=mons.map(m=>Number(m.every(([j,c])=>x[j]===c)));B2=add(B2,r,2)||B2;B3=add(B3,r,3)||B3;}
 if(B2.length!==mons.length||B3.length!==mons.length)throw Error("unexpected degree<=3 support");
 return {out,strictProfile:{policies:1296,bad,good,bad2,bad3,monomials:mons.length,rank2:B2.length,rank3:B3.length}};
}
if(typeof require!=="undefined")console.log(JSON.stringify(synchronizedSupportAudit(),null,2));
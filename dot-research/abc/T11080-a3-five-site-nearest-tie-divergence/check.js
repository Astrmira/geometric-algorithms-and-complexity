const A=q=>{if(!q)throw Error("assertion")};
let data=[];
for(let K of [10n,20n,100n,1000n,10000n,1000000n]){
 let S=20n*K*K*(K*K+1n),P=[[0n,0n],[0n,S],[2n*K*S/(K*K+1n),2n*S/(K*K+1n)],[-S/K,S/(4n*K*K)],[S/(10n*K),3n*S]],n=5;
 const d=(i,j)=>(P[i][0]-P[j][0])**2n+(P[i][1]-P[j][1])**2n,o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]),key=(a,b)=>[a,b].sort((a,b)=>a-b).join("");
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)A(o(a,b,c)!==0n);
 let F=new Set();for(let a=0;a<n;a++){let v=P.map((_,i)=>i).filter(i=>i!==a),z=v.reduce((q,i)=>d(a,i)<q?d(a,i):q,d(a,v[0]));for(let b of v)if(d(a,b)===z)F.add(key(a,b));}
 A([...F].sort().join(",")==="01,02,03,12,14");
 A(d(1,0)===S*S&&d(1,2)===S*S);
 let U=new Set([...F,"23"]),C=new Set([...F,"13"]),rows=[],edges=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)edges.push(key(a,b));
 const pay=(s,t,e)=>e.includes(String(s))&&d(Number(e[0])===s?Number(e[1]):Number(e[0]),t)<d(s,t),valid=g=>rows.every(([s,t])=>[...g].some(e=>pay(s,t,e))),cross=(e,f)=>{let[a,b]=[...e].map(Number),[u,v]=[...f].map(Number);return o(a,b,u)*o(a,b,v)<0n&&o(u,v,a)*o(u,v,b)<0n;},plane=g=>[...g].every((e,i)=>[...g].slice(0,i).every(f=>!cross(e,f)));
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t)rows.push([s,t]);A(valid(U)&&valid(C)&&plane(F)&&!plane(U)&&plane(C));
 let uncovered=rows.filter(([s,t])=>![...F].some(e=>pay(s,t,e)));A(uncovered.length===1&&uncovered[0].join("")==="34");
 let choices=edges.filter(e=>pay(3,4,e));A(choices.join(",")==="13,23,34"&&d(2,3)<d(1,3)&&d(1,3)<d(3,4));
 A(cross("23","01"));
 let hull=[3,0,2,4];for(let j=0;j<hull.length;j++){let a=hull[j],b=hull[(j+1)%hull.length];for(let c of P.map((_,i)=>i).filter(i=>i!==a&&i!==b))A(o(a,b,c)>0n);}
 function comp(g){let p=Array.from({length:n},(_,i)=>i);function r(i){while(p[i]!==i)i=p[i];return i;}for(let e of g){let[a,b]=[...e].map(Number);p[r(a)]=r(b);}return new Set(p.map(r)).size;}
 let br=[...U].filter(e=>comp([...U].filter(x=>x!==e))>1);A(br.join("")==="14");
 let raw=P.map(p=>p.map(String));let r=d(1,3),u=d(2,3);
 data.push({K:String(K),S:String(S),P:raw,forced:[...F].sort(),U:[...U].sort(),C:[...C].sort(),bridge:br,beta:U.size-n+1,uncovered,choices,uSquared:String(u),cSquared:String(r),ratioApprox:Math.sqrt(Number(r)/Number(u))});
}
console.log(JSON.stringify(data,null,2));
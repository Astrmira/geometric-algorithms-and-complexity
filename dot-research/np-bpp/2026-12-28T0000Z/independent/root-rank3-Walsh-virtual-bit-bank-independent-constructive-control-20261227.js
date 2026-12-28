// Independent rank-3 virtual Boolean readout generation on the fixed Walsh code.
const res=[];for(const r of [2,3,4]){const q=1<<r,full=(1<<q)-1,bank=new Set([0,full]);let initial=0,steps=0,profiles=0;
 for(let a=1;a<q;a++){let f=0;for(let m=0;m<q;m++){let b=a&m,v=0;while(b){v^=1;b&=b-1;}if(v)f|=1<<m;}bank.add(f);bank.add(full^f);}initial=bank.size;
 const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
 const levels=new Map();for(let i=0;i<=r;i++)levels.set(1<<(r-i),new Set());levels.get(q).add(full);
 for(let f of bank)if(f&&f!==full)levels.get(q/2).add(f);
 const generate=(f,g,h,out)=>{if(!bank.has(f)||!bank.has(g)||!bank.has(h))throw Error("parents");let S=new Set();for(let m=0;m<q;m++)S.add(((f>>m)&1)*4+((g>>m)&1)*2+((h>>m)&1));if(S.size!==4||[0,3,5,6].some(s=>!S.has(s)))throw Error("parity");if((f&g)!==out||h!==(f^g))throw Error("formula");profiles+=q;if(!bank.has(out)){bank.add(out);steps++;}};
 for(let size=q/2;size>=2;size>>=1){const prev=[...levels.get(size)],s2=levels.get(size/2);for(let i=0;i<prev.length;i++)for(let j=i+1;j<prev.length;j++){let f=prev[i],g=prev[j],h=f^g;if(pc(f&g)!==size/2||!levels.get(size).has(h))continue;generate(f,g,h,f&g);s2.add(f&g);}}
 if(levels.get(1).size!==q)throw Error("missing points");for(let f=1;f<=full;f++)if(pc(f)===2&&!bank.has(f))throw Error("missing affine line");
 let unionSteps=0;for(let size=3;size<q;size++)for(let S=1;S<full;S++)if(pc(S)===size&&!bank.has(S)){const A=S&-S,T=S^A,B=T&-T,D=T^B;const f=A|B,g=A|D,h=B|D;if(!bank.has(f)||!bank.has(g)||!bank.has(h))throw Error("union parents");let st=new Set(),out=0;for(let m=0;m<q;m++){let t=((f>>m)&1)*4+((g>>m)&1)*2+((h>>m)&1);st.add(t);if(t!==0)out|=1<<m;}if(st.size!==4||[0,3,5,6].some(t=>!st.has(t))||out!==S)throw Error("union");bank.add(S);unionSteps++;profiles+=q;}
 if(bank.size!==1<<q)throw Error("bank size");res.push({r,q,initial,pointAndSubspaceSteps:steps,unionSteps,final:bank.size,profiles});
}
console.log(JSON.stringify(res));

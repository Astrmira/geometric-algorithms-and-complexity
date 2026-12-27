'use strict';
// Actual local guarded parity region s OR (x1 XOR x2 XOR x3=b), physical exact5 private padding.
function test(b){
 let n=4,rows=[],clone=Array.from({length:4},()=>[]),sem=[],links=[],guards=[];
 for(let r=0;r<4;r++)for(let i=0;i<4;i++)clone[r].push(n++);
 const forbidden=[];for(let z=0;z<16;z++)if(!(z&1)&&((((z>>1)&1)^((z>>2)&1)^((z>>3)&1))!==b))forbidden.push(z);
 for(let j=0;j<4;j++){const z=forbidden[j],l=Array.from({length:4},(_,r)=>[clone[r][j],1-((z>>r)&1)]),t=n++;rows.push([l[0],l[1],[t,1]],[[t,0],l[2],l[3]]);sem.push({l,t})}
 for(let r=0;r<4;r++)for(let j=0;j<4;j++){const u=j?clone[r][j-1]:r,v=clone[r][j],f=n++,fp=n++;rows.push([[u,0],[v,1],[f,1]],[[u,1],[v,0],[fp,1]]);links.push([u,v]);guards.push(f,fp)}
 const packets=[];for(const f of guards){const a=n++,b=n++,c=n++;rows.push([[f,0],[a,1],[b,1]],[[f,0],[a,0],[b,0]],[[f,0],[a,1],[b,0]],[[a,0],[b,1],[c,1]],[[a,0],[b,1],[c,0]]);packets.push([f,a,b,c])}
 const dummy=n++;if(n-4!==149||rows.length!==200)throw Error("prepadding count");const deg=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,s]of r)deg[v][s]++;
 const fresh=[];for(let v=4;v<deg.length;v++){const [neg,pos]=deg[v];let target=neg<=3&&pos<=2?[3,2]:[2,3];if(neg>target[0]||pos>target[1])throw Error("bad signs");for(let s=0;s<2;s++)for(let k=deg[v][s];k<target[s];k++){const g=n++,h=n++;fresh.push(g,h);rows.push([[v,s],[g,0],[h,0]])}}
 if(fresh.length!==306)throw Error("pad count");for(let j=0;j<fresh.length;j+=3){const [u,v,w]=fresh.slice(j,j+3);rows.push([[u,1],[v,1],[w,0]],[[u,0],[v,1],[w,1]],[[u,1],[v,0],[w,0]],[[u,0],[v,0],[w,1]])}
 const fd=Array.from({length:n},()=>[0,0]);for(const r of rows)for(const[v,s]of r)fd[v][s]++;if(rows.length!==761||n-4!==455||fd.slice(0,4).some(([a,b])=>a!==1||b!==1)||fd.slice(4).some(([a,b])=>a+b!==5||Math.min(a,b)!==2)||rows.some(r=>new Set(r.map(a=>a[0])).size!==3))throw Error("physical count");
 let valid=0,checks=0;for(let p=0;p<16;p++){const desired=Boolean((p&1)||(((p>>1)&1)^((p>>2)&1)^((p>>3)&1))===b),semOK=!forbidden.includes(p);if(desired!==semOK)throw Error("semantic");if(!desired)continue;const x=Array(n).fill(0);for(let r=0;r<4;r++){x[r]=(p>>r)&1;for(const v of clone[r])x[v]=x[r]}for(const {l,t}of sem)x[t]=l.slice(0,2).some(([v,s])=>x[v]===s)?0:1;if(rows.some(r=>!r.some(([v,s])=>x[v]===s)))throw Error("backfill");valid++;checks+=rows.length}
 // Direct forced-false truth table.
 let guardTrueProfiles=0,guardFalseProfiles=0;for(let f=0;f<2;f++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++){if((!f||a||b)&&(!f||!a||!b)&&(!f||a||!b)&&(!a||b||c)&&(!a||b||!c))f?guardTrueProfiles++:guardFalseProfiles++}if(guardTrueProfiles!==0||valid!==12)throw Error("projection");
 return {parity:b,privateVariables:n-4,physicalRows:rows.length,validPortProfiles:valid,forbiddenPortProfiles:forbidden.length,guardTrueProfiles,guardFalseProfiles,rawClauseChecks:checks,allPass:true}
}
const o=[test(0),test(1)];if(typeof console!=="undefined")console.log(JSON.stringify(o,null,2));o;

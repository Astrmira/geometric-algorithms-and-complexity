# Exact local phase reconstruction, off odd constraint. All actual defect patterns with D=0 or
# the least positive possible D=gcd owner multiplicities (here 72) are optimized simultaneously.
import json,struct,sys,hashlib,collections,math
import numpy as np
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
al=json.load(open(sys.argv[2]))['read'];b=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',b);w*=8;D=[int.from_bytes(b[8+i*w:8+(i+1)*w],'little') for i in range(k)]
a=[D[j] if j>=0 else 0 for j,z in al];off=[z for j,z in al]
S=sorted(set(a)-{0});idx={v:i for i,v in enumerate(S)};s=len(S)
fs0=collections.Counter()
for row in R:
 assert sum(off[i] for i in row)%2==1
 c=collections.Counter(a[i] for i in row)
 z=tuple(sorted(idx[v] for v,n in c.items() if v and n%2))
 if z:fs0[z]+=1
assert len(fs0)==368 and all(len(z)==3 for z in fs0)
g=math.gcd(*fs0.values());assert g==72 and min(fs0.values())==72
# Defect 0, plus ALL distinct ways to get a single positive owner-group of weight g.
f=sorted(fs0);singles=[p for p in f if fs0[p]==g];patterns=[None]+singles;m=len(patterns);assert m==321
const=0;un=np.zeros((s,2),dtype=np.int64)
for v,z in zip(a,off):
 if v:un[idx[v],0]+=z;un[idx[v],1]+=1-z
 else:const+=z
INF=10*N;fixed=np.full(m,const,dtype=np.int64)
fs={}
for p in f:
 row=np.array([0 if x.bit_count()%2==0 else INF for x in range(8)],dtype=np.int64)
 A=np.broadcast_to(row,(m,8)).copy()
 if p in singles:
  j=patterns.index(p);A[j]=INF-row
 fs[p]=A
for l in range(s):fs[(l,)]=np.broadcast_to(un[l],(m,2)).copy()
remaining=set(range(s));width=0;hist=[]
while remaining:
 inc=collections.defaultdict(list)
 for p in fs:
  for l in p:inc[l].append(p)
 v=min(remaining,key=lambda i:(len(set(j for sc in inc[i] for j in sc)-{i}),len(inc[i]),i));touch=inc[v];nb=tuple(sorted(set(j for sc in touch for j in sc)-{v}));width=max(width,len(nb));assert len(nb)<=8
 pos={j:k for k,j in enumerate(nb)};scores=[]
 for z in (0,1):
  c=np.zeros((m,1<<len(nb)),dtype=np.int64)
  for p in touch:
   inds=[sum((z if j==v else a>>pos[j]&1)<<i for i,j in enumerate(p)) for a in range(1<<len(nb))]
   c+=fs[p][:,inds]
  scores.append(c)
 t=np.minimum(*scores);choice=(scores[1]<scores[0]);hist.append((v,nb,choice))
 for p in touch:del fs[p]
 if nb:fs[nb]=fs.get(nb,0)+t
 else:fixed+=t[:,0]
 remaining.remove(v)
assert not fs and int(fixed[0])==13488
best=int(np.argmin(fixed[1:]))+1;W=int(fixed[best]);print('gcd',g,'patterns',m,'width',width,'min odd W',int(fixed[0]),'min one-defect W',W,'legal',W<=N//3,flush=True)
y={}
for v,nb,choice in reversed(hist):
 z=sum(y[j]<<i for i,j in enumerate(nb));y[v]=int(choice[best,z])
x=[(y[idx[v]] if v else 0)^z for v,z in zip(a,off)]
actual_D=sum(sum(x[i] for i in row)%2==0 for row in R);assert sum(x)==W and actual_D==g
out={'scope':'exact physical legal min D in verified full raw alias reconstruction only: all parity defects multiples gcd of grouped actual rows and D0 impossible by independent full odd certificate. Every D=g group optimized exactly, no claim arbitrary full unconstrained physical min','raw_sha256':hashlib.sha256(raw).hexdigest(),'factor_gcd':g,'single_defect_patterns':len(singles),'width':width,'odd_min_W':int(fixed[0]),'min_single_defect_W':W,'legal':W<=N//3,'D':actual_D,'exact_represented_min_D':g if W<=N//3 else None,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'defect_scope':[hex(S[i]) for i in patterns[best]],'pattern_weights':[int(v) for v in fixed],'word':x}
open(sys.argv[4],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k not in ('word','pattern_weights')},flush=True)

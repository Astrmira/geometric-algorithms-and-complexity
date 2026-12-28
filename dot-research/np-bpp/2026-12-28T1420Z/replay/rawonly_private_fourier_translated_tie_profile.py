# Fixed no-tuning exact character-translated proportional private field contraction.
import json,sys,collections,hashlib,math,itertools
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);P={}
for r in R:
 v=sum(1<<i for i in r)
 while v:
  j=v.bit_length()-1
  if j in P:v^=P[j]
  else:P[j]=v;break
A=[];d=0
for i in range(N):
 if i not in P:A.append(1<<d);d+=1;continue
 v=P[i]^(1<<i);q=0
 while v:
  b=v&-v;q^=A[b.bit_length()-1];v^=b
 A.append(q)
assert d+len(P)==N and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
if d>2000:raise RuntimeError('test cap')
off=[1]*N;trace=[];active=set(range(d))
def coeffs():
 C=collections.Counter()
 for v,z in zip(A,off):C[v]+=1 if z else -1
 return {v:c for v,c in C.items() if c}
def choose(C):
 Fs={i:{} for i in active};has={i:set() for i in active}
 for v,c in C.items():
  a=v
  while a:
   b=a&-a;i=b.bit_length()-1;Fs[i][v^b]=c;has[i].add(v);a^=b
 # invariant integer normalized weight multiset up to sign
 H=collections.defaultdict(list);norm={}
 for i,F in Fs.items():
  if not F:continue
  g=math.gcd(*(abs(x) for x in F.values()));T={v:c//g for v,c in F.items()};k=tuple(sorted(T.values()));k=min(k,tuple(sorted(-c for c in T.values())));H[k].append(i);norm[i]=T
 for k,L in sorted(H.items()):
  for i,j in itertools.combinations(sorted(L),2):
   if has[i]&has[j]:continue
   F,G=norm[i],norm[j];a=min(F);p=F[a]
   for b,q in sorted(G.items()):
    if abs(p)!=abs(q):continue
    sign=1 if p==q else -1;t=a^b
    if all(G.get(v^t)==sign*c for v,c in F.items()):
     assert not (t>>i&1 or t>>j&1)
     return i,j,t,int(sign<0),len(F)
 return None
C=coeffs();initial={'d':d,'active_terms':len(C),'active_bit_count':len(set(i for v in C for i in range(d) if v>>i&1))}
while True:
 c=choose(C)
 if c is None:break
 i,j,t,e,bank=c
 for m,v in enumerate(A):
  if v>>j&1:A[m]^=(1<<j)|(1<<i)|t;off[m]^=e
 active.remove(j);Cnew=coeffs();assert len(Cnew)<=len(C)
 C=Cnew
 trace.append({'i':i,'j':j,'outside_translation':hex(t),'constant_flip':e,'bank_terms':bank,'active_coordinates':len(active),'coefficient_terms':len(C)})
 if len(trace)%20==0:print('ties',len(trace),'remaining',len(active),'terms',len(C),flush=True)
 assert len(trace)<=d
assert all(A[i]^A[j]^A[k]==0 and off[i]^off[j]^off[k]==1 for i,j,k in R)
r={'scope':'fixed raw all-one free-coordinate basis, greedy exact character-times-scalar translated field ties, aggregated true W, optimum-safe not necessary; no rechart/tuning or optimizer','raw_sha256':hashlib.sha256(raw).hexdigest(),'initial':initial,'ties':len(trace),'remaining_coordinates':len(active),'coefficient_terms':len(C),'active_coordinates':sorted(active),'trace':trace}
open(sys.argv[2],'w').write(json.dumps(r,indent=2)+'\n');print({k:v for k,v in r.items() if k not in ('active_coordinates','trace')},flush=True)

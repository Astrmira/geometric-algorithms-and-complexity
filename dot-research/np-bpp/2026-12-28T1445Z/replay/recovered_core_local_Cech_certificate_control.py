# Independent GF2 local-Cech certificate acquisition for measured latent residual core.
# Only connected balanced generator subsets up to fixed k; failure UNKNOWN, never SAT.
import json,sys,collections,itertools,time
D=json.load(open(sys.argv[1]));C=[tuple(c) for c in D['core_clauses']];m=len(C);K=int(sys.argv[3]);vars=sorted(set(abs(l) for c in C for l in c));vi={v:i for i,v in enumerate(vars)}
neg=[];pos=[];adj=[]
for c in C:
 p=sum(1<<vi[abs(l)] for l in c if l>0);q=sum(1<<vi[abs(l)] for l in c if l<0);pos.append(p);neg.append(q)
for j in range(m):adj.append(sum(1<<i for i in range(m) if i!=j and (pos[i]|neg[i])&(pos[j]|neg[j])))
def iterbits(x):
 while x:
  b=x&-x;x^=b;yield b.bit_length()-1
def masks(S):
 p=q=0
 for j in iterbits(S):p|=pos[j];q|=neg[j]
 return p,q
layers={1<<i for i in range(m)};gens=[];counts=[]
for k in range(1,K+1):
 g=[]
 for S in sorted(layers):
  p,q=masks(S)
  if p==q and k-p.bit_count()==1:g.append(S)
 gens.extend(g);counts.append({'size':k,'connected_subsets':len(layers),'balanced_deficiency1':len(g)});print(counts[-1],flush=True)
 if k==K:break
 if len(layers)>2_000_000:break
 nxt=set()
 for S in layers:
  n=0
  for j in iterbits(S):n|=adj[j]
  for j in iterbits(n&~S):nxt.add(S|(1<<j))
 layers=nxt
# For fixed S, compute the finite lifted chain I and all deficiency0 coefficients.
def add(A,B):A.symmetric_difference_update(B)
def coeff(S):
 vv=list(iterbits(masks(S)[0]));d=len(vv);M={j:(pos[j],neg[j]) for j in iterbits(S)}
 def status(Q):
  a=b=0
  for j in iterbits(Q):a|=M[j][0];b|=M[j][1]
  return [(bool(a>>v&1),bool(b>>v&1)) for v in vv]
 def h(st,vs):
  # 0=e,1=v0,2=v1; positive clause falsifies value0, negative falsifies value1.
  out=set();pre=[()]
  for i,(p,q) in enumerate(vs):
   x=st[i]
   if x==0 and not(p and q):
    val=2 if q else 1
    for z in pre:
     w=z+(val,)+st[i+1:]
     if w in out:out.remove(w)
     else:out.add(w)
   if p and q:
    if x!=0:pre=[];break
    pre=[v+(0,) for v in pre]
   elif not p and not q:
    if x!=2:pre=[];break
    pre=[v+(j,) for v in pre for j in (1,2)]
   else:pre=[];break
  return out
 states={S:{(0,)*d}};D=set();f=0
 for k in range(S.bit_count(),0,-1):
  for Q in sorted(s for s in states if s.bit_count()==k):
   a=states[Q]
   if k==1:
    f^=int((1,)*d in a);continue
   for j in iterbits(Q):
    T=Q^(1<<j);vs=status(T);mp,mq=masks(T)
    if mp==mq and T.bit_count()-mp.bit_count()==0:
     target=tuple(0 if p and q else 2 for p,q in vs)
     if target in a:
      if T in D:D.remove(T)
      else:D.add(T)
    H=set()
    for x in a:add(H,h(x,vs))
    if H:add(states.setdefault(T,set()),H)
 return D,f
cols=[];targets=set()
for g in gens:
 d,f=coeff(g);targets.update(d);cols.append((g,d,f))
targets=sorted(targets);idx={v:i+1 for i,v in enumerate(targets)};B={};target=1
for j,(g,d,f) in enumerate(cols):
 x=f|sum(1<<idx[v] for v in d);b=1<<j
 while x:
  i=x.bit_length()-1
  if i in B:y,c=B[i];x^=y;b^=c
  else:B[i]=(x,b);break
x=1;b=0
while x:
 i=x.bit_length()-1
 if i not in B:break
 y,c=B[i];x^=y;b^=c
res={'raw_sha256':D['raw_sha256'],'scope':'conditional one-sided GF2 local Cech source-only cert using connected measured subsets, no generic','source_core_vars':len(vars),'clauses':m,'layers':counts,'generators':len(gens),'targets':len(targets),'rank':len(B),'status':'exact_UNSAT_topological_cycle' if not x else 'UNKNOWN'}
if not x:
 chosen=[cols[j] for j in iterbits(b)];q=set();f=0
 for g,a,v in chosen:add(q,a);f^=v
 assert not q and f==1;res['cycle']=[{'clauses':list(iterbits(g)),'boundary':[list(iterbits(t)) for t in sorted(a)],'facet_zero_eval':f} for g,a,f in chosen]
open(sys.argv[2],'w').write(json.dumps(res,indent=2)+'\n');print({k:v for k,v in res.items() if k!='cycle'},flush=True)

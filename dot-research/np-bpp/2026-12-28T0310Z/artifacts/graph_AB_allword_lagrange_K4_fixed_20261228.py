# Fixed analytic K3,3 native stock, exact port enumeration and explicit gadget matching.
import itertools,json,sys
from fractions import Fraction as F
from collections import Counter
Ae=[(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)]
Be=[(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)]
types={
'A':(Ae,[0,0,1,2,1,2],[0,1,2],[]),
'Bg':(Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]),
'Bf':(Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1])}
spec=['A']*3+['Bf']*2+['Bg']
N=45;K=N//3
tables={};localrows={};portmasks={}
for name,(edges,cols,act,priv) in types.items():
 rows=[sum(1<<i for i,e in enumerate(edges) if v in e) for v in range(max(max(e) for e in edges)+1)]
 rows += [sum(1<<i for i,c in enumerate(cols) if c==a) for a in priv]
 P=[sum(1<<i for i,c in enumerate(cols) if c==a) for a in act]
 T=[{} for _ in range(8)]
 for x in range(1<<len(edges)):
  l=sum(((x&p).bit_count()%2)<<j for j,p in enumerate(P));w=x.bit_count();d=sum((x&r).bit_count()%2==0 for r in rows)
  if (d,x)<T[l].get(w,(100,0)):T[l][w]=(d,x)
 tables[name]=T;localrows[name]=rows;portmasks[name]=P
offset=[];o=0;rows=[]
for name in spec:
 offset.append(o);rows += [r<<o for r in localrows[name]];o+=len(types[name][0])
assert o==N
for i,j in itertools.product(range(3),repeat=2):
 rows.append((portmasks['A'][j]<<offset[i])|(portmasks[spec[3+j]][i]<<offset[3+j]))
assert len(rows)==N and len(set(rows))==N and all(r.bit_count()==3 for r in rows)
assert all(sum((r>>i)&1 for r in rows)==3 for i in range(N))
# Connected physical graph check.
seen={0};todo=[0]
while todo:
 i=todo.pop()
 for r in rows:
  if r>>i&1:
   for j in range(N):
    if r>>j&1 and j not in seen:seen.add(j);todo.append(j)
assert len(seen)==N
profiles=list(itertools.product(range(8),repeat=3))
def shared(A,B):return sum((A[i]>>j&1)==(B[j]>>i&1) for i,j in itertools.product(range(3),repeat=2))
# true exact weight-capped optimum via finite side-local DP.
def side(specs,ls):
 D={0:(0,())}
 for name,l in zip(specs,ls):
  nxt={}
  for w,(d,xs) in D.items():
   for a,(b,x) in tables[name][l].items():
    if w+a>K:continue
    v=(d+b,xs+(x,))
    if v<nxt.get(w+a,(100,())):nxt[w+a]=v
  D=nxt
 return D
SA=[side(spec[:3],ls) for ls in profiles];SB=[side(spec[3:],ls) for ls in profiles]
SBprefix=[]
for T in SB:
 P=[];best=(100,(),0)
 for w in range(K+1):
  if w in T:
   d,x=T[w];best=min(best,(d,x,w))
  P.append(best)
 SBprefix.append(P)
best=(100,None)
for i,a in enumerate(profiles):
 for j,b in enumerate(profiles):
  sh=shared(a,b)
  for w,(d,x) in SA[i].items():
   db,xb,wb=SBprefix[j][K-w]
   if d+db+sh<best[0]:best=(d+db+sh,(x+xb,w+wb,a+b))
dlegal,(xlegal,wlegal,llegal)=best
def verify(xs):
 word=sum(x<<off for x,off in zip(xs,offset))
 w=word.bit_count();counts=[(word&r).bit_count() for r in rows];d=sum(c%2==0 for c in counts);z=sum(c>=2 for c in counts)
 assert d+3*w==N+2*z
 return word,w,d,z
assert verify(xlegal)[1:3]==(wlegal,dlegal)
EVEN=[s for s in range(16) if s.bit_count()%2==0]
def ext3(l):return l|((l.bit_count()%2)<<3)
def pairings(v):
 if not v:yield ();return
 a=v[0]
 for i in range(1,len(v)):
  for p in pairings(v[1:i]+v[i+1:]):yield ((a,v[i]),)+p
def factor(full,known_s,fix={}):
 # full maps permitted even actual external masks; extend missing complementary states.
 F=dict(full)
 if len(F)!=8:
  assert len(F)==4 and all(s^15 not in F for s in F)
  for s in list(F):F[s^15]=-F[s]
 sums={s:F[s]+F[s^15] for s in (0,3,5,6)}
 assert sum(v==min(sums.values()) for v in sums.values())>=2
 X=min(s for s,v in sums.items() if v==min(sums.values()))
 G={s:F[s^X] for s in EVEN};c=G[15]
 edge={(i,j):G[15^(1<<i)^(1<<j)]-c for i,j in itertools.combinations(range(4),2)}
 for s in EVEN:
  q=min(sum(edge[p] for p in P) for P in pairings([i for i in range(4) if not s>>i&1]))
  assert q+c==G[s]
 ext=known_s^X
 P=min(pairings([i for i in range(4) if not ext>>i&1]),key=lambda P:sum(edge[p] for p in P))
 assert sum(edge[p] for p in P)+c==F[known_s]
 assert all((known_s>>i&1)==v for i,v in fix.items())
 return dict(X=X,ext=ext,edges=edge,c=c,pairs=P,fix=fix)
results=[]
for lam in [F(0),F(1,4),F(1,2),F(1),F(2),F(3),F(4),F(3)-F(1,N+1)]:
 den=lam.denominator;num=lam.numerator
 costs={name:[min((d*den+w*num,w,d,x) for w,(d,x) in rows.items()) for rows in T] for name,T in tables.items()}
 # exhaustive true physical port minimum
 va=[sum(costs[spec[i]][a[i]][0] for i in range(3)) for a in profiles]
 vb=[sum(costs[spec[3+j]][b[j]][0] for j in range(3)) for b in profiles]
 best=min((va[i]+vb[j]+den*shared(a,b),i,j) for i,a in enumerate(profiles) for j,b in enumerate(profiles))
 opt,i,j=best;ls=profiles[i]+profiles[j]
 xs=tuple(costs[name][l][3] for name,l in zip(spec,ls));word,w,d,z=verify(xs)
 assert d*den+w*num==opt
 # build graph with actual branch fixing one port on each failed factor only.
 factors=[];failed=[]
 for u,(name,l) in enumerate(zip(spec,ls)):
  full={ext3(s):v[0] for s,v in enumerate(costs[name])}
  sums=[full[s]+full[s^15] for s in (0,3,5,6)]
  fix={}
  if sums.count(min(sums))==1:
   assert name=='Bf';failed.append(u);fix={0:l&1}
   full={s:v for s,v in full.items() if (s&1)==(l&1)}
  factors.append(factor(full,ext3(l),fix))
 for a,b in itertools.product(range(3),repeat=2):
  u=ls[a]>>b&1;v=ls[3+b]>>a&1
  full={s:den*int((s&1)==(s>>1&1)) for s in EVEN if not s>>3&1}
  S=u|(v<<1)|((u^v)<<2)
  factors.append(factor(full,S,{3:0}))
 # graph terminals ids4*i+j; all actual chosen matching edges verified allowed
 G={};M=[];vertices=set(range(4*len(factors)));constant=sum(f['c'] for f in factors)
 def add(u,v,c):
  assert u!=v;G[tuple(sorted((u,v)))]=c
 def chosen(u,v):M.append(tuple(sorted((u,v))))
 def blocked(f,p,ext):
  return p in f['fix'] and (f['fix'][p]^(f['X']>>p&1))!=ext
 for i,f in enumerate(factors):
  for (a,b),c in f['edges'].items():
   if not blocked(f,a,0) and not blocked(f,b,0):add(4*i+a,4*i+b,c)
  for a,b in f['pairs']:chosen(4*i+a,4*i+b)
 nextv=len(vertices)
 for a,b in itertools.product(range(3),repeat=2):
  q=6+3*a+b
  for i,p,j,t in [(a,b,q,0),(3+b,a,q,1)]:
   f,g=factors[i],factors[j];u=4*i+p;v=4*j+t
   s=f['ext']>>p&1;r=g['ext']>>t&1
   flip=(f['X']>>p&1)^(g['X']>>t&1)
   assert s^r==flip
   if not flip:
    if not blocked(f,p,1) and not blocked(g,t,1):add(u,v,0)
    if s:chosen(u,v)
   else:
    k=nextv;nextv+=1;vertices.add(k)
    if not blocked(f,p,1):add(u,k,0)
    if not blocked(g,t,1):add(v,k,0)
    chosen(u if s else v,k)
 # dummies and possible closed external selected leaf (extension all sums => X=0 here).
 dums=[];sel=[];parity=0
 for i,f in enumerate(factors):
  p=3 if i<6 else 2;u=4*i+p;dums.append(u);parity^=(f['X']>>p&1)
  if f['ext']>>p&1:sel.append(u)
  if i>=6:assert not f['ext']>>3&1
 if parity:
  vertices.add(nextv);dums.append(nextv);sel.append(nextv);nextv+=1
 assert len(sel)%2==0
 for u,v in itertools.combinations(dums,2):add(u,v,0)
 for u,v in zip(sel[::2],sel[1::2]):chosen(u,v)
 assert len({v for e in M for v in e})==len(vertices)==2*len(M)
 assert all(e in G for e in M)
 assert sum(G[e] for e in M)+constant==opt
 lower=F(opt,den)-lam*K
 results.append(dict(lam=str(lam),objective=str(F(opt,den)),w=w,d=d,z=z,word=word,legal_lower=str(lower),valid_matching_vertices=len(vertices),matching_edges=len(M),failed_B=failed,constants=constant,matching_cost=sum(G[e] for e in M)))
 if lam==3-F(1,N+1):assert z==0 and w<=K
out=dict(rows=[tuple(i for i in range(N) if r>>i&1) for r in rows],spec=spec,N=N,exact_legal_D=dlegal,exact_legal_W=wlegal,exact_legal_word=verify(xlegal)[0],port_profiles=len(profiles)**2,results=results,local_table={name:[sorted((w,d,x) for w,(d,x) in r.items()) for r in T] for name,T in tables.items()})
with open(sys.argv[1] if len(sys.argv)>1 else 'graph_AB_allword_lagrange_K4_fixed_20261228_result.json','w') as f:json.dump(out,f,separators=(',',':'),sort_keys=True)
print(dict(exact_legal_D=dlegal,exact_legal_W=wlegal,results=results))

# Same two fixed N45 stocks. Exhaustive finite path/minor control, no new stock.
import itertools,random,json
from collections import defaultdict
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
MOD=1000003
def inv(C):
 n=len(C);C=[list(row)+[int(i==j) for j in range(n)] for i,row in enumerate(C)]
 for j in range(n):
  i=next(i for i in range(j,n) if C[i][j]);C[i],C[j]=C[j],C[i];v=pow(C[j][j],-1,MOD);C[j]=[x*v%MOD for x in C[j]]
  for i in range(n):
   if i!=j:
    v=C[i][j];C[i]=[(x-v*y)%MOD for x,y in zip(C[i],C[j])]
 return [row[n:] for row in C]
def rank(C):
 if not C:return 0
 C=[list(x) for x in C];n=len(C);m=len(C[0]);r=0
 for j in range(m):
  i=next((i for i in range(r,n) if C[i][j]),None)
  if i is None:continue
  C[r],C[i]=C[i],C[r];v=pow(C[r][j],-1,MOD);C[r]=[x*v%MOD for x in C[r]]
  for i in range(r+1,n):
   v=C[i][j];C[i]=[(x-v*y)%MOD for x,y in zip(C[i],C[r])]
  r+=1
 return r
def run(st,deck):
 role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()});obs=defaultdict(set);cross=[]
 for row in st['row_masks']:
  V=[role[v] for v in role if row>>v&1];O={o for o,i in V}
  if len(O)==1:obs[next(iter(O))].add(sum(1<<i for o,i in V))
  else:cross.append(V)
 T={o:next(t for t in types if obs[o]==set(LR[t])) for o in own};A=[o for o in own if T[o]=='A'];B=[o for o in own if T[o]!='A']
 E=[]
 for vs in cross:
  a=next(o for o,i in vs if o in A);b=next(o for o,i in vs if o in B)
  p=P['A'].index(sum(1<<i for o,i in vs if o==a));q=P[T[b]].index(sum(1<<i for o,i in vs if o==b));E.append((a,p,b,q))
 return solve(T,E,st["s"]-st["s0"])
def solve(T,E,expected):
 own=sorted(T);A=[o for o in own if T[o]=="A"];B=[o for o in own if T[o]!="A"]
 ES=[e for e in E if e[3] in clean[T[e[2]]]]
 M=max((M for z in range(len(B)+1) for M in itertools.combinations(ES,z) if len({v for a,p,b,q in M for v in (a,b)})==2*z),key=len)
 k=len(B)-len(M);S=sorted(set(A)-{a for a,p,b,q in M});TT=sorted(set(B)-{b for a,p,b,q in M})
 arcs=[(b,a) if e in M else (a,b) for e in ES for a,p,b,q in [e]]
 cand={}
 for b in B:
  if T[b]!='Bf':continue
  aa=sorted(a for a,p,bb,q in E if bb==b and q in (1,2))
  if len(set(aa))==2:cand[b]=aa
 Cb=sorted(cand);Ca=sorted({a for aa in cand.values() for a in aa})
 I={v:i for i,v in enumerate(own)};n=len(own);rng=random.Random(20261228)
 K=[[int(i==j) for j in range(n)] for i in range(n)]
 for a,b in arcs:K[I[a]][I[b]]=(K[I[a]][I[b]]-rng.randrange(1,MOD))%MOD
 G=inv(K);rs=S+Cb;cs=Ca+TT
 R=[[G[I[a]][I[b]] for b in cs] for a in rs]
 cols=[]
 for j in range(len(cs)):
  if rank([[row[c] for c in cols+[j]] for row in R])>len(cols):cols.append(j)
 r=len(cols);U=[[row[j] for j in cols] for row in R];rr=[]
 for i in range(len(rs)):
  if rank([U[j] for j in rr+[i]])>len(rr):rr.append(i)
 J=inv([U[i] for i in rr])
 V=[[sum(J[i][j]*R[rr[j]][c] for j in range(r))%MOD for i in range(r)] for c in range(len(cs))]
 assert all(sum(x*y for x,y in zip(u,v))%MOD==R[i][j] for i,u in enumerate(U) for j,v in enumerate(V))
 uv=dict(zip(rs,U));vv=dict(zip(cs,V))
 rm=rank([[G[I[a]][I[b]] for b in Ca] for a in Cb]);assert r<=2*k+rm
 def wedge(f,v):
  g=defaultdict(int)
  for m,c in f.items():
   for j,x in enumerate(v):
    if not(m>>j&1):g[m|1<<j]=(g[m|1<<j]+c*x*(-1)**((m>>(j+1)).bit_count()))%MOD
  return {m:c for m,c in g.items() if c}
 def we(vs,init=0):
  f={init:1}
  for v in vs:f=wedge(f,v)
  return f
 def mul(f,b):
  g=defaultdict(int);a,c=cand[b]
  for (i,j),z in f.items():
   for m,x in we([uv[b]],i).items():
    for n,y in we([vv[a],vv[c]],j).items():g[m,n]=(g[m,n]+z*x*y)%MOD
  return {k:v for k,v in g.items() if v}
 alpha={b:rng.randrange(1,MOD) for b in Cb};hist=[{(0,0):1}]
 for b in Cb:
  f=hist[-1].copy()
  for m,x in mul(hist[-1],b).items():f[m]=(f.get(m,0)+alpha[b]*x)%MOD
  hist.append({m:x for m,x in f.items() if x})
 def evaluate(f,S0,T0,p):
  SW=we([uv[s] for s in S0]);TW=we([vv[t] for t in T0]);ans=0
  for (i,j),z in f.items():
   if i.bit_count()!=p or j.bit_count()!=2*p:continue
   for m,x in SW.items():
    if m&i:continue
    n=m|i
    if (n&j)!=j:continue
    tt=n^j;y=TW.get(tt,0)
    sign=(-1)**(sum((m>>(u+1)).bit_count() for u in range(r) if i>>u&1)+sum((j>>(u+1)).bit_count() for u in range(r) if tt>>u&1))
    ans=(ans+z*x*y*sign)%MOD
  return ans
 best=(-1,None,None,None)
 for p in range(k+1):
  for g in range(k-p+1):
   for ss in itertools.combinations(S,p+g):
    for tt in itertools.combinations(TT,g):
     if evaluate(hist[-1],ss,tt,p) and g>best[0]:best=g,p,ss,tt
 gain,p,ss,tt=best;chosen=[]
 def suffix_value(f,bb):
  for b in sorted(bb):f=mul(f,b)
  return evaluate(f,ss,tt,p)
 for i in range(len(Cb)-1,-1,-1):
  if suffix_value(hist[i],chosen):continue
  b=Cb[i];assert alpha[b] and suffix_value(hist[i],chosen+[b])
  chosen.append(b)
 assert suffix_value({(0,0):1},chosen) and len(chosen)==p
 def paths(s,t,V):
  def rec(u,P):
   if u==t:yield tuple(P);return
   for a,b in arcs:
    if a==u and b in V and b not in P:yield from rec(b,P+[b])
  return rec(s,[s]) if s in V and t in V else ()
 def link(X,Y,V):
  if not Y:return []
  for a in X:
   for path in paths(a,Y[0],V):
    # all specified endpoints must be reserved for their own path
    if set(path[1:])&(set(X)-{a}) or set(path[:-1])&(set(Y)-{Y[0]}):continue
    z=link([x for x in X if x!=a],Y[1:],V-set(path))
    if z is not None:return [path]+z
  return None
 true_mid=max((z for z in range(min(len(Cb),len(Ca))+1) if any(link(list(X),list(Y),set(own)) is not None for X in itertools.combinations(Cb,z) for Y in itertools.combinations(Ca,z))),default=0)
 assert rm==true_mid
 checks=0;true=-1
 for p0 in range(k+1):
  for bb in itertools.combinations(Cb,p0):
   aa=[a for b in bb for a in cand[b]]
   for g0 in range(k-p0+1):
    for s0 in itertools.combinations(S,p0+g0):
     for t0 in itertools.combinations(TT,g0):
      X=list(s0)+list(bb);Y=aa+list(t0)
      ps=link(X,Y,set(own)) if len(set(Y))==len(Y) else None
      # compare rank, zero-dimensional case
      m=[[G[I[a]][I[b]] for b in Y] for a in X]
      assert (rank(m)==len(X))==(ps is not None)
      checks+=1
      if ps is not None:true=max(true,g0)
 assert gain==true==expected
 X=list(ss)+chosen;Y=[a for b in chosen for a in cand[b]]+list(tt)
 ps=link(X,Y,set(own));assert ps is not None
 old=set();new=set()
 for path in ps:
  for a,b in zip(path,path[1:]):
   if a in A:new.add(next(e for e in ES if e[0]==a and e[2]==b and e not in M))
   else:old.add(next(e for e in M if e[0]==b and e[2]==a))
 for b in chosen:new.update(e for e in E if e[2]==b and e[3] in (1,2))
 O=(set(M)-old)|new;assert len({e[0] for e in O})==len(O)
 br={b:sum(1<<q for a,p,bb,q in O if b==bb) for b in B}
 assert all(l in ([0,1,6] if T[b]=='Bf' else [0,1,2,4]) for b,l in br.items())
 assert sum(bool(l) for l in br.values())==len(M)+gain
 return dict(k=k,r=r,middle_rank=rm,M0=M,p=len(chosen),gain=gain,chosen=chosen,S=ss,T=tt,checks=checks,paths=ps,actual_requests=br)
res=[run(st,d) for st,d in zip(raw['controls'],fine)]
# Earlier frozen analytic N135 multimerge+zero carrier (ownership only, not new stock).
# Use selected M0 consistent with preference selection order independent; gain remains1.
T={a:'A' for a in range(9)}|{b:'Bf' for b in range(9,18)}
# A0=P, A1=Q, A2..4=z0..2, A5..8=a,b,c,d.
triples=[(2,5,6),(3,5,7),(4,6,8),(0,2,7),(0,3,7),(0,4,6),(1,2,5),(1,3,8),(1,4,8)]
E=[];ports=defaultdict(int)
for b,aa in zip(range(9,18),triples):
 for q,a in enumerate(aa):
  E.append((a,ports[a],b,q));ports[a]+=1
assert set(ports.values())=={3}
res.append(solve(T,E,1))
json.dump(res,open('graph_AB_multimerge_middle_rank_tensor_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(res)

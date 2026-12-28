# Independent characteristic-2 subset/component exact determinant sum, old controls.
import itertools,random,json
from collections import defaultdict
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
Q=65536;log=[-1]*Q;exp=[0]*(2*(Q-1));v=1
for i in range(Q-1):
 assert log[v]==-1;log[v]=i;exp[i]=v;v<<=1
 if v&Q:v^=0x1100b
assert v==1 and all(x>=0 for x in log[1:])
exp[Q-1:]=exp[:Q-1]
def mul(a,b):return exp[log[a]+log[b]] if a and b else 0
def prod(a): 
 z=1
 for x in a:z=mul(z,x)
 return z
def invf(a):return exp[(Q-1-log[a])%(Q-1)]
def inv(C):
 n=len(C);C=[list(row)+[int(i==j) for j in range(n)] for i,row in enumerate(C)]
 for j in range(n):
  i=next(i for i in range(j,n) if C[i][j]);C[i],C[j]=C[j],C[i];v=invf(C[j][j]);C[j]=[mul(x,v) for x in C[j]]
  for i in range(n):
   if i!=j:
    v=C[i][j];C[i]=[x^mul(v,y) for x,y in zip(C[i],C[j])]
 return [row[n:] for row in C]
def det(C):
 n=len(C);C=[list(x) for x in C];d=1
 for j in range(n):
  i=next((i for i in range(j,n) if C[i][j]),None)
  if i is None:return 0
  C[i],C[j]=C[j],C[i];v=C[j][j];d=mul(d,v);u=invf(v)
  for i in range(j+1,n):
   a=mul(C[i][j],u)
   for k in range(j,n):C[i][k]^=mul(a,C[j][k])
 return d
def bits(x):
 while x:
  b=x&-x;yield b.bit_length()-1;x^=b
def subs(x):
 y=x
 while y:
  yield y;y=(y-1)&x
def value(dom,alpha,p,g,R,cand,stats,check=True):
 m=len(dom);l=p+g;d=2*p+g;assert m==2*p+2*g
 if any(not D for D in dom):return 0
 allmask=(1<<m)-1;leaves=(1<<l)-1;merges=((1<<d)-1)^leaves;roots=allmask^((1<<d)-1)
 def col(i,h,b):return b if i>=d else cand[b][h]
 # F[mask,r] -> domain vector conditional root label. H[mask,v,h] incoming child message.
 F={};H={}
 for mask in range(1,allmask+1):
  for r in bits(mask):
   sub=mask^(1<<r);ans=[0]*len(dom[r])
   if r<l:
    if not sub:ans=[alpha[r,b] for b in dom[r]]
   elif r<d:
    if not mask&roots:
     for s in subs(sub):
      t=sub^s
      if not t:continue
      x=H.get((s,r,0));y=H.get((t,r,1))
      if x is not None and y is not None:
       for j,(a,b) in enumerate(zip(x,y)):ans[j]^=mul(a,b)
     ans=[mul(x,alpha[r,b]) for x,b in zip(ans,dom[r])]
   else:
    if mask&roots==1<<r and sub:
     x=H.get((sub,r,0))
     if x is not None:ans=[mul(y,alpha[r,b]) for y,b in zip(x,dom[r])]
   if any(ans):F[mask,r]=ans
  # child root must have row; no root terminal in attached tree
  if mask&roots:continue
  for v in bits((merges|roots)&~mask):
   for h in range(2 if v<d else 1):
    ans=[0]*len(dom[v])
    for u in bits(mask):
     x=F.get((mask,u))
     if x is None:continue
     for z,a in enumerate(dom[v]):
      for y,b in enumerate(dom[u]):ans[z]^=mul(x[y],R[b,col(v,h,a)])
    if any(ans):H[mask,v,h]=ans
 # ordinary rooted components
 W=[0]*(1<<m)
 for mask in range(1,allmask+1):
  for r in bits(mask&roots):
   for z in F.get((mask,r),[]):W[mask]^=z
 # Functional directed cycle components; choose least cycle slot r (not least attachment).
 C=[0]*(1<<m);nr=allmask^roots
 for r in bits(merges):
  for j,b in enumerate(dom[r]):
   for h0 in (0,1):
    dp=[defaultdict(int) for _ in range(1<<m)]
    for Y in subs(nr^(1<<r)):
     msg=H.get((Y,r,1-h0))
     if msg is not None:
      z=mul(alpha[r,b],msg[j])
      if z:dp[Y|1<<r][r,j]^=z
    for mask in range(1,allmask+1):
     for (u,i),z in list(dp[mask].items()):
      if not z:continue
      stats['cycle_states']+=1
      a=dom[u][i];C[mask]^=mul(z,R[a,col(r,h0,b)])
      for w in bits(merges&nr&~mask&~((1<<(r+1))-1)):
       avail=nr&~(mask|1<<w)
       for Y in subs(avail):
        for h in (0,1):
         msg=H.get((Y,w,1-h))
         if msg is None:continue
         for j2,c in enumerate(dom[w]):
          zz=prod([z,R[a,col(w,h,c)],alpha[w,c],msg[j2]])
          if zz:dp[mask|1<<w|Y][w,j2]^=zz
 for i,z in enumerate(C):W[i]^=z
 # unordered partition by smallest slot anchor
 Z=[0]*(1<<m);Z[0]=1
 for mask in range(1,allmask+1):
  a=mask&-mask
  for Y in subs(mask):
   if Y&a and W[Y]:Z[mask]^=mul(W[Y],Z[mask^Y])
 ans=Z[allmask]
 if check:
  direct=0
  for bb in itertools.product(*dom):
   X=bb[:d];Y=[a for b in bb[l:d] for a in cand[b]]+list(bb[d:])
   val=det([[R[a,b] for b in Y] for a in X])
   direct^=prod([val]+[alpha[i,b] for i,b in enumerate(bb)])
  assert ans==direct
  stats['det_sum_checks']+=1
 return ans
def stock(st,deck):
 role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()});obs=defaultdict(set);cross=[]
 for row in st['row_masks']:
  V=[role[v] for v in role if row>>v&1];O={o for o,i in V}
  if len(O)==1:obs[next(iter(O))].add(sum(1<<i for o,i in V))
  else:cross.append(V)
 T={o:next(t for t in types if obs[o]==set(LR[t])) for o in own};A=[o for o in own if T[o]=='A'];B=[o for o in own if T[o]!='A'];E=[]
 for vs in cross:
  a=next(o for o,i in vs if o in A);b=next(o for o,i in vs if o in B)
  p=P['A'].index(sum(1<<i for o,i in vs if o==a));q=P[T[b]].index(sum(1<<i for o,i in vs if o==b));E.append((a,p,b,q))
 return T,E,st['s']-st['s0']
def solve(T,E,expected):
 own=sorted(T);A=[o for o in own if T[o]=='A'];B=[o for o in own if T[o]!='A'];ES=[e for e in E if e[3] in clean[T[e[2]]]]
 M=max((M for z in range(len(B)+1) for M in itertools.combinations(ES,z) if len({v for a,p,b,q in M for v in (a,b)})==2*z),key=len)
 k=len(B)-len(M);S=sorted(set(A)-{a for a,p,b,q in M});TT=sorted(set(B)-{b for a,p,b,q in M})
 arcs=[(b,a) if e in M else (a,b) for e in ES for a,p,b,q in [e]];cand={}
 for b in B:
  if T[b]!='Bf':continue
  aa=tuple(sorted(a for a,p,bb,q in E if bb==b and q in (1,2)))
  if len(set(aa))==2:cand[b]=aa
 C=sorted(cand);I={v:i for i,v in enumerate(own)};n=len(own);rng=random.Random(20261228)
 K=[[int(i==j) for j in range(n)] for i in range(n)]
 for a,b in arcs:K[I[a]][I[b]]^=rng.randrange(1,Q)
 G=inv(K);R={(a,b):G[I[a]][I[b]] for a in own for b in own};stats=defaultdict(int)
 best=(0,None,None,None)
 for p in range(1,k):
  for g in range(1,min(p,k-p)+1):
   m=2*p+2*g;d=2*p+g
   for trial in range(32):
    dom=[[] for i in range(m)]
    for s in S:dom[rng.randrange(p+g)].append(s)
    for b in C:dom[p+g+rng.randrange(p)].append(b)
    for t in TT:dom[d+rng.randrange(g)].append(t)
    alpha={(i,b):rng.randrange(1,Q) for i,D in enumerate(dom) for b in D}
    z=value(dom,alpha,p,g,R,cand,stats)
    if z and g>best[0]:best=g,p,[list(D) for D in dom],alpha
 gain,p,dom,alpha=best;chosen=[];ss=tt=None
 if gain:
  d=2*p+gain
  for i in range(len(dom)):
   found=False
   for b in dom[i]:
    trial=[list(D) for D in dom];trial[i]=[b]
    if value(trial,alpha,p,gain,R,cand,stats):dom=trial;chosen.append(b);found=True;break
   assert found
  ss=chosen[:p+gain];tt=chosen[d:];P0=chosen[p+gain:d]
  X=ss+P0;Y=[a for b in P0 for a in cand[b]]+tt
  assert len(set(X))==len(X) and len(set(Y))==len(Y) and det([[R[a,b] for b in Y] for a in X])
  chosen=P0
 else:X=Y=[]
 assert gain==expected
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
    if set(path[1:])&(set(X)-{a}) or set(path[:-1])&(set(Y)-{Y[0]}):continue
    z=link([x for x in X if x!=a],Y[1:],V-set(path))
    if z is not None:return [path]+z
  return None
 ps=link(X,Y,set(own));assert ps is not None;old=set();new=set()
 for path in ps:
  for a,b in zip(path,path[1:]):
   if a in A:new.add(next(e for e in ES if e[0]==a and e[2]==b and e not in M))
   else:old.add(next(e for e in M if e[0]==b and e[2]==a))
 for b in chosen:new.update(e for e in E if e[2]==b and e[3] in (1,2))
 O=(set(M)-old)|new;assert len({e[0] for e in O})==len(O)
 br={b:sum(1<<q for a,p,bb,q in O if b==bb) for b in B}
 assert all(l in ([0,1,6] if T[b]=='Bf' else [0,1,2,4]) for b,l in br.items()) and sum(bool(l) for l in br.values())==len(M)+gain
 return dict(k=k,gain=gain,chosen=chosen,S=ss,T=tt,paths=ps,actual_requests=br,stats=dict(stats))
res=[solve(*stock(st,d)) for st,d in zip(raw['controls'],fine)]
T={a:'A' for a in range(9)}|{b:'Bf' for b in range(9,18)}
triples=[(2,5,6),(3,5,7),(4,6,8),(0,2,7),(0,3,7),(0,4,6),(1,2,5),(1,3,8),(1,4,8)]
E=[];ports=defaultdict(int)
for b,aa in zip(range(9,18),triples):
 for q,a in enumerate(aa):E.append((a,ports[a],b,q));ports[a]+=1
assert set(ports.values())=={3}
res.append(solve(T,E,1))
# Fixed abstract dense algebra control identical role sizes p/g as prior root; not a physical stock.
dense=[]
for p,g in [(1,1),(2,1),(2,2),(3,1)]:
 m=2*p+2*g;l=p+g;d=2*p+g
 rng=random.Random(20261228+p*10+g);dom=[[2*i,2*i+1] for i in range(m)]
 # include physical row/column value overlaps by mapping pair endpoint labels into shared pool
 cand={b:(b%(2*m),(b+3)%(2*m)) for i in range(l,d) for b in dom[i]}
 R={(a,b):rng.randrange(Q) for a in range(2*m) for b in range(2*m)}
 alpha={(i,b):rng.randrange(1,Q) for i,D in enumerate(dom) for b in D};stats=defaultdict(int)
 z=value(dom,alpha,p,g,R,cand,stats)
 dense.append(dict(p=p,g=g,Z=z,stats=dict(stats)))
out=dict(physical_controls=res,dense_algebra_controls=dense,field='GF2^16 p=0x1100b')
json.dump(out,open('graph_AB_char2_functional_component_subset_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(out)

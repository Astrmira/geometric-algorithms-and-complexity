from fractions import Fraction as F
from itertools import combinations
from random import Random
from math import isqrt
from collections import defaultdict
import json
def ed(a,b):return tuple(sorted((a,b)))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,k):return tuple(x*k for x in a)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def ori(a,b,c):return det(sub(b,a),sub(c,a))
def met(P,e,f):
 if set(e)&set(f):return False
 a,b=[P[i]for i in e];c,d=[P[i]for i in f]
 return ori(a,b,c)*ori(a,b,d)<0 and ori(c,d,a)*ori(c,d,b)<0
def intersect(P,e,f):
 a,b=[P[i]for i in e];c,d=[P[i]for i in f]
 x,y=sub(b,a),sub(d,c);z=sub(c,a);q=det(x,y)
 t=F(det(z,y),q);s=F(det(z,x),q)
 assert 0<t<1 and 0<s<1
 return t,s,add(a,mul(x,t))
def parts(n,E):
 A=[{i}for i in range(n)]
 for a,b in E:
  if A[a] is A[b]:continue
  z=A[a]|A[b]
  for i in z:A[i]=z
 return [frozenset(z)for z in A]
def path(V,E,a,b):
 X=[a];L=[]
 while X:
  v=X.pop();old=next((p for u,p in L if u==v),None)
  if v==b:break
  for x,y in E:
   if v not in (x,y):continue
   w=y if v==x else x
   if w==a or any(k==w for k,p in L):continue
   L.append((w,v));X.append(w)
 else:raise AssertionError("no path")
 p=dict(L);B=[b]
 while B[-1]!=a:B.append(p[B[-1]])
 return B[::-1]
def dnav(D,G):
 N=[[]for _ in D]
 for a,b in G:N[a].append(b);N[b].append(a)
 return all(any(D[v][t]<D[s][t]for v in N[s])for s in range(len(D))for t in range(len(D))if s!=t)
def mst(D,E,tie=0):
 Q=list(E);Random(tie).shuffle(Q);Q.sort(key=lambda z:D[z[0]][z[1]])
 A=[{i}for i in range(len(D))];T=set()
 for a,b in Q:
  if A[a]is A[b]:continue
  T.add((a,b));z=A[a]|A[b]
  for i in z:A[i]=z
 return T
def common_first(P,T,s,t):
 Z=[]
 for h in T:
  if met(P,ed(s,t),h):
   z,q,p=intersect(P,(s,t),h);Z.append((z,h,p))
 return min(Z) if Z else None
def sweep(P,T,s,p,w):
 X=P[s];W=P[w];sg=ori(X,p,W);assert sg
 V=[i for i in range(len(P))if i!=s and all(z*sg>=0 for z in (ori(X,p,P[i]),ori(p,W,P[i]),ori(W,X,P[i])))]
 assert w in V
 v=V[0]
 for i in V[1:]:
  if sg*ori(X,P[i],P[v])>0:v=i
 e=ed(s,v);assert not any(met(P,e,h)for h in T)
 return v
stats=defaultdict(int);details=[]
def vertex_blocks(n,G):
 N=[[]for _ in range(n)]
 for a,b in G:N[a].append(b);N[b].append(a)
 disc=[0]*n;low=[0]*n;stack=[];blocks=[];time=0
 def dfs(u,parent):
  nonlocal time
  time+=1;disc[u]=low[u]=time
  for v in N[u]:
   e=ed(u,v)
   if not disc[v]:
    stack.append(e);dfs(v,u);low[u]=min(low[u],low[v])
    if low[v]>=disc[u]:
     B=set()
     while stack:
      h=stack.pop();B.add(h)
      if h==e:break
     blocks.append(B)
   elif v!=parent and disc[v]<disc[u]:
    stack.append(e);low[u]=min(low[u],disc[v])
 dfs(0,-1);assert time==n and not stack and set().union(*blocks)==G and sum(map(len,blocks))==len(G)
 return blocks
def audit(P,G=None,tie=0,tag=None):
 n=len(P);E=list(combinations(range(n),2))
 if len(set(P))!=n or any(not ori(P[a],P[b],P[c])for a,b,c in combinations(range(n),3)):
  if tag:raise AssertionError("tagged degeneracy")
  return
 D=[[d2(a,b)for b in P]for a in P];M=set()
 for a in range(n):
  m=min(D[a][b]for b in range(n)if b!=a);M.update(ed(a,b)for b in range(n)if D[a][b]==m)
 if G is None:
  G=set(E);q=list(E);Random(tie+997).shuffle(q)
  for e in q:
   if e in M:continue
   G.remove(e)
   if not dnav(D,G):G.add(e)
 assert M<=G and dnav(D,G)
 BB=vertex_blocks(n,G)
 KK=[set().union(*map(set,B))for B in BB]
 if any(len(K)>2 and (len(K)!=len(B) or any(sum(v in e for e in B)!=2 for v in K))for K,B in zip(KK,BB)):
  if tag:raise AssertionError("tagged noncactus")
  return
 T=mst(D,E,tie);assert not any(met(P,a,b)for a,b in combinations(T,2))
 TKs=[{e for e in T if set(e)<=K}for K in KK]
 assert set().union(*TKs)==T and sum(map(len,TKs))==len(T) and all(len(Q)==len(K)-1 for K,Q in zip(KK,TKs))
 J=G&T;S=10**20;ll={e:isqrt(D[e[0]][e[1]]*S*S)for e in E};hh={e:ll[e]+int(ll[e]**2!=D[e[0]][e[1]]*S*S)for e in E}
 def lower(terms):
  V={e:sum(c for c,L in terms if e in L)for e in E}
  return sum(c*(ll[e]if c>=0 else hh[e])for e,c in V.items())
 GG=[];gates=[];baseRays=[]
 for K,GT,TK in zip(KK,BB,TKs):
  # Build exact block gate of each outside vertex by graph deletion and path structure.
  O={}
  for p in K:
   A=parts(n,{e for e in G if p not in e})[next(k for k in K if k!=p)]
   assert K-{p}<=A
   for x in range(n):
    if x==p or x in A:continue
    assert x not in K and x not in O;O[x]=p
    for a in A:
     assert D[p][a]<D[x][a] and D[p][x]<D[a][x]
     stats['cross_gate_pairs']+=1
  assert set(O)==set(range(n))-K
  V={ed(p,x)for x,p in O.items()}
  assert set(TK).isdisjoint(V)
  B=TK|V
  for h,f in combinations(B,2):
   assert not met(P,h,f);stats['plane_base_pairs']+=1
  stats['virtual_rays']+=len(V)
  for x,p in O.items():
   assert all(D[p][k]<D[x][k]for k in K) and all(D[p][x]<D[k][x]for k in K if k!=p)
  for x,y in combinations(O,2):
   if O[x]==O[y]:continue
   p,q=O[x],O[y];assert D[p][x]<min(D[q][x],D[y][x])and D[q][y]<min(D[p][y],D[x][y]);stats['distinct_gate_ray_pairs']+=1
  F0=GT&TK;miss=TK-GT;extra=GT-TK;assert len(miss)<=1 and len(extra)==len(miss)+(len(K)>2)
  rec=[];added=set();keep=set()
  if len(K)==2:
   assert GT==TK
   GG.append(GT);gates.append(O);baseRays.append(V);stats['bridge_blocks']+=1;continue
  stats['cycle_blocks']+=1
  def targets(s,t):return [v for v in range(n)if D[t][v]<D[s][v]]
  def orig_order(s,t):return path(K,GT-{ed(s,t)},s,t)
  def suffix(o,L):
   for t in L:
    A=[D[v][t]<D[o[0]][t]for v in o]
    assert A[-1]and not A[0]and all(A[A.index(True):]);stats['suffix_rows']+=1
  def make(s,t,L,o,mode):
   c=common_first(P,B,s,t);w=None
   if c is None:v=t;h=None
   else:
    z,h,point=c
    if h in V:
     [w]=[i for i in h if i in K];[b]=[i for i in h if i not in K];assert O[b]==w
     # Both endpoints' rays make >60° with foreign b; chord spans b, hence >120° at gate.
     for x in (s,t):
      a1,a2=sub(P[x],P[w]),sub(P[b],P[w]);d=dot(a1,a2)
      assert d<=0 or 4*d*d<dot(a1,a1)*dot(a2,a2)
     a1,a2=sub(P[s],P[w]),sub(P[t],P[w]);d=dot(a1,a2)
     assert d<0 and 4*d*d>dot(a1,a1)*dot(a2,a2)
     assert D[s][w]<D[s][t] and D[t][w]<D[s][t]
     stats['virtual_contacts']+=1
    else:
     assert h in TK
     if mode=='orig':
      assert h in GT;w=max(h,key=o.index)
     else:
      tr=path(K,TK,s,t);assert all(i in tr for i in h);w=max(h,key=tr.index)
      if h[0]in Apart:assert all(i in Apart and o.index(i)>=o.index(t)for i in h)
     stats['internal_contacts']+=1
    assert all(D[w][q]<D[s][q]for q in L) and D[s][w]<=D[s][t]
    v=sweep(P,B,s,point,w)
   assert v in K and D[s][v]<=D[s][t]and all(D[v][q]<D[s][q]for q in L)
   e=ed(s,v);rec.append(dict(s=s,t=t,v=v,h=h,w=w,mode=mode));added.add(e);stats['short_spokes']+=1
  if not miss:
   s,t=next(iter(extra))
   for a,b in [(s,t),(t,s)]:
    o=orig_order(a,b);L=targets(a,b);suffix(o,L);make(a,b,L,o,'orig')
   assert lower([(2,GT),(-1,TK),(-1,F0|added)])>=0;stats['T_contained_blocks']+=1
  else:
   a,b=next(iter(miss));cut=parts(n,T-{ed(a,b)});Apart=cut[a];Bpart=cut[b]
   [x]=[e for e in extra if a in e];[y]=[e for e in extra if b in e]
   u=next(i for i in x if i!=a);v=next(i for i in y if i!=b)
   assert len({a,b,u,v})==4 and u in Bpart and v in Apart
   r=D[a][b];assert D[b][u]<r and D[a][v]<r and D[a][u]>=r and D[b][v]>=r
   assert all(D[i][j]>=r for i in Apart for j in Bpart)
   assert set(path(K,TK-{ed(a,b)},a,v))==K&Apart and set(path(K,TK-{ed(a,b)},b,u))==K&Bpart and set(path(K,TK,u,v))==K
   for h in TK:
    if set(h)<=Apart:assert not met(P,ed(a,u),h);stats['same_side_exclusions']+=1
    if set(h)<=Bpart:assert not met(P,ed(b,v),h);stats['same_side_exclusions']+=1
   if not met(P,ed(a,u),ed(b,v)):
    for x,y in [(a,u),(u,a),(b,v),(v,b)]:
     L=targets(x,y);o=orig_order(x,y);suffix(o,L);make(x,y,L,o,'orig')
    for p,q in combinations(rec,2):
     if p['h'] is not None and p['h']==q['h'] and ed(p['s'],p['t'])!=ed(q['s'],q['t']):
      assert p['h'] in V and p['w']==q['w'];stats['shared_virtual_contacts']+=1
    assert lower([(3,GT),(-2,TK),(-1,F0|added)])>=0;stats['missing_noncross']+=1
   else:
    t1,t2,p=intersect(P,(a,u),(b,v));prod1=t1*(1-t1)*D[a][u];prod2=t2*(1-t2)*D[b][v]
    if prod1<prod2:a,b,u,v=b,a,v,u;Apart,Bpart=Bpart,Apart;prod1,prod2=prod2,prod1
    assert prod1>=prod2
    for s,t,w in [(a,u,b),(u,a,v)]:
     L=targets(s,t);o=orig_order(s,t);suffix(o,L);assert all(D[w][q]<D[s][q]for q in L);stats['local_transfer_rows']+=len(L)
    keep.add(ed(a,b));assert not met(P,ed(a,b),ed(u,v))
    assert lower([(1,{ed(a,u),ed(b,v)}),(-1,{ed(a,b),ed(u,v)})])>0
    for s,t in [(b,v),(v,b)]:
     L=targets(s,t);o=orig_order(s,t);suffix(o,L);make(s,t,L,o,'orig')
    L=targets(u,a);o=orig_order(u,a);suffix(o,L);make(u,v,L,o,'uv')
    z=rec[-1]
    for q in rec[:-1]:
     if z['h'] is None or q['h']!=z['h']:continue
     h=z['h']
     if h in V:assert z['w']==q['w'];stats['shared_virtual_contacts']+=1
     else:
      assert set(h)<=Apart
      if q['s']==b:assert q['w']==z['w'];stats['shared_internal_same_endpoint']+=1
      else:assert q['s']==v and ori(P[h[0]],P[h[1]],P[u])*ori(P[h[0]],P[h[1]],P[v])<0;stats['shared_internal_opposite_side']+=1
    assert lower([(3,GT),(-2,TK),(-1,F0|keep|added)])>=0;stats['missing_cross']+=1
   stats['missing_blocks']+=1
  JJ=F0|keep|added
  assert not any(met(P,e,f)for e,f in combinations(JJ,2))and not any(met(P,e,h)for e in JJ for h in V)
  J|=JJ;GG.append(JJ);gates.append(O);baseRays.append(V)
 # Pair block separation: original gates p,q give strict perpendicular bisector separation if block-disjoint.
 for i,j in combinations(range(len(KK)),2):
  K,L=KK[i],KK[j];I=K&L;assert len(I)<=1
  if not I:
   p=gates[i][next(iter(L))];q=gates[j][next(iter(K))]
   assert p!=q and all(gates[i][v]==p for v in L)and all(gates[j][u]==q for u in K)
   assert all(D[p][u]<D[q][u]for u in K)and all(D[q][v]<D[p][v]for v in L)
   stats['nonincident_hull_separations']+=1
  else:
   [p]=I;assert all(gates[i][v]==p for v in L-I)and all(gates[j][u]==p for u in K-I)
   # Every foreign ray crossing occurs within the actual segment. Check every potential chord pair (not just final edges).
   for e in combinations(K,2):
    for f in combinations(L,2):
     if met(P,e,f):
      assert any(met(P,e,ed(p,b))for b in f if b!=p)or any(met(P,f,ed(p,a))for a in e if a!=p)
      stats['shared_gate_chord_cross_witnesses']+=1
   stats['incident_blocks']+=1
  assert not any(met(P,e,f)for e in GG[i]for f in GG[j])
 assert dnav(D,J)and not any(met(P,e,f)for e,f in combinations(J,2))and lower([(3,G),(-2,T),(-1,J)])>=0
 stats['stocks']+=1;stats['actual_rows']+=n*(n-1);stats['final_edges']+=len(J);stats['multi_cycle_stocks']+=int(sum(len(K)>2 for K in KK)>1)
 if tag:details.append(dict(tag=tag,n=n,blocks=[sorted(B)for B in BB],G=sorted(G),T=sorted(T),J=sorted(J)))
# Literal two crossing triangles at a shared articulation p; angular bases genuinely cut chords.
P=[(0,0),(100,1),(-100,3),(1,100),(3,-100)]
G={(0,1),(0,2),(1,2),(0,3),(0,4),(3,4)}
audit(P,G,tag='crossing-two-triangles')
# Three cyclic blocks with distinct attachment gates sharing a central cycle.
P=[(-10,-8),(10,-7),(11,9),(-9,10),(-40,-23),(-37,-28),(42,-25),(45,-20)]
G={(0,1),(1,2),(2,3),(0,3),(0,4),(0,5),(4,5),(1,6),(1,7),(6,7)}
audit(P,G,tag='two-distinct-articulations')
# Windmill literal integer stocks. All subsequent control arithmetic is exact.
windmills={
2:[(0,0),(9997,-250),(10001,260),(-10004,250),(-10008,-260)],
3:[(0,0),(9997,-250),(10001,260),(-4785,8789),(-5229,8537),(-5222,-8545),(-4782,-8803)],
4:[(0,0),(9997,-250),(10001,260),(250,10004),(-260,10008),(-10011,250),(-10015,-260),(-250,-10018),(261,-10022)],
5:[(0,0),(9997,-250),(10001,260),(3329,9437),(2845,9598),(-7952,6087),(-8255,5676),(-8252,-5686),(-7954,-6101),(2859,-9612),(3347,-9457)]}
for k,P in windmills.items():
 G=set()
 for j in range(k):
  a,b=2*j+1,2*j+2;G|={(0,a),(0,b),(a,b)}
 audit(P,G,tag='windmill-'+str(k))
# Rhombus sharp family whose two remote anchors become triangles attached at two different core sites.
k=100;Q=4*k**3;Y=isqrt(3*k**4)*4*k;a=(4*k*k,-Y);b=(-a[0]+4,Y)
P=[(a[0]+4*k,a[1]-3*k),a,(Q,0),b,(b[0]-4*k,b[1]+3*k+4),(-Q,0),(1000*Q,1000*Q),(-1000*Q,-1000*Q+4),(1000*Q+7,1000*Q-11),(-1000*Q+13,-1000*Q+21)]
G={(0,1),(0,5),(1,2),(1,7),(2,4),(3,4),(3,5),(3,6),(3,8),(6,8),(1,9),(7,9)}
audit(P,G,tag='missing-MST-cycle-with-two-cyclic-petals')
rng=Random(187326)
for i in range(1000):
 n=4+i%10;scale=100000 if i%3 else 15
 P=[(rng.randrange(-scale,scale+1),rng.randrange(-scale,scale+1))for j in range(n)]
 if i%4==0:P[-1]=(rng.randrange(-10000000,10000001),rng.randrange(-10000000,10000001))
 audit(P,tie=i)
print(json.dumps(dict(stats=stats,details=details),indent=2,sort_keys=True))

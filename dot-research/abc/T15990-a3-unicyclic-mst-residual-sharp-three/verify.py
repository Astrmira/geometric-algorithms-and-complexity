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
def audit(P,G=None,tie=0,tag=None):
 n=len(P);E=list(combinations(range(n),2))
 if len(set(P))!=n or any(not ori(P[a],P[b],P[c])for a,b,c in combinations(range(n),3)):return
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
 B={e for e in G if len(set(parts(n,G-{e})))>1};Kset=set(parts(n,G-B))
 if any(len(K)>1 and sum(a in K and b in K for a,b in G)!=len(K)for K in Kset):return
 T=mst(D,E,tie);assert B<=T and not any(met(P,a,b)for a,b in combinations(T,2))
 J=G&T;S=10**20;ll={e:isqrt(D[e[0]][e[1]]*S*S)for e in E};hh={e:ll[e]+int(ll[e]**2!=D[e[0]][e[1]]*S*S)for e in E}
 # Coefficient cancellation in signed true-irrational cost comparisons.
 def lower(terms):
  V={e:sum(c for c,L in terms if e in L)for e in E}
  return sum(c*(ll[e]if c>=0 else hh[e])for e,c in V.items())
 for K in sorted(Kset,key=lambda x:tuple(sorted(x))):
  if len(K)==1:continue
  GT={e for e in G if set(e)<=K};TK={e for e in T if set(e)<=K}
  assert (len(GT),len(TK))==(len(K),len(K)-1)
  F0=GT&TK;miss=TK-GT;extra=GT-TK;assert len(miss)<=1 and len(extra)==len(miss)+1
  rec=[];added=set();keep=set();stats['cycle_blocks']+=1
  def targets(s,t):return [v for v in range(n)if D[t][v]<D[s][v]]
  def orig_order(s,t):return path(K,GT-{ed(s,t)},s,t)
  def suffix(o,L):
   for t in L:
    A=[D[v][t]<D[o[0]][t]for v in o]
    assert A[-1]and not A[0] and all(A[A.index(True):])
    stats['suffix_rows']+=1
  def make(s,t,L,o,mode):
   c=common_first(P,T,s,t);w=None
   if c is None:v=t;h=None
   else:
    z,h,p=c
    if h in B:
     q=[i for i in h if i in K];assert len(q)==1;w=q[0];stats['bridge_contacts']+=1
    else:
     assert set(h)<=K and h in TK
     if mode=='orig':
      assert h in GT
      w=max(h,key=o.index)
     else:
      assert mode=='uv'
      tr=path(K,TK,s,t);assert all(i in tr for i in h)
      w=max(h,key=tr.index)
      if h[0]in Apart:assert all(i in Apart and o.index(i)>=o.index(t)for i in h)
     stats['internal_contacts']+=1
    assert all(D[w][q]<D[s][q]for q in L) and D[s][w]<=D[s][t]
    v=sweep(P,T,s,p,w)
   assert v in K and D[s][v]<=D[s][t]and all(D[v][q]<D[s][q]for q in L)
   e=ed(s,v);rec.append(dict(s=s,t=t,v=v,h=h,w=w,mode=mode));added.add(e);stats['short_spokes']+=1
  if not miss:
   s,t=next(iter(extra))
   for a,b in [(s,t),(t,s)]:
    o=orig_order(a,b);L=targets(a,b);suffix(o,L);make(a,b,L,o,'orig')
   assert lower([(2,GT),(-1,TK),(-1,F0|added)])>=0
   stats['T_contained_blocks']+=1
  else:
   a,b=next(iter(miss));cut=parts(n,T-{ed(a,b)});Apart=cut[a];Bpart=cut[b]
   x=[e for e in extra if a in e];y=[e for e in extra if b in e];assert len(x)==len(y)==1
   u=next(i for i in x[0]if i!=a);v=next(i for i in y[0]if i!=b)
   assert len({a,b,u,v})==4 and u in Bpart and v in Apart
   r=D[a][b];assert D[b][u]<r and D[a][v]<r and D[a][u]>=r and D[b][v]>=r
   assert all(D[i][j]>=r for i in Apart for j in Bpart)
   # The two forest parts are paths and the complete local MST connects their a,b endpoints.
   assert set(path(K,TK-{ed(a,b)},a,v))==K&Apart
   assert set(path(K,TK-{ed(a,b)},b,u))==K&Bpart
   assert set(path(K,TK,u,v))==K
   for h in T:
    if set(h)<=Apart:assert not met(P,ed(a,u),h);stats['same_side_exclusions']+=1
    if set(h)<=Bpart:assert not met(P,ed(b,v),h);stats['same_side_exclusions']+=1
   if not met(P,ed(a,u),ed(b,v)):
    for x,y in [(a,u),(u,a),(b,v),(v,b)]:
     L=targets(x,y);o=orig_order(x,y);suffix(o,L);make(x,y,L,o,'orig')
    for p,q in combinations(rec,2):
     if p['h'] is not None and q['h'] is not None and ed(p['s'],p['t'])!=ed(q['s'],q['t']):
      assert p['h']!=q['h'];stats['distinct_base_controls']+=1
    assert lower([(3,GT),(-2,TK),(-1,F0|added)])>=0
    stats['missing_noncross']+=1
   else:
    t1,t2,p=intersect(P,(a,u),(b,v));prod1=t1*(1-t1)*D[a][u];prod2=t2*(1-t2)*D[b][v]
    if prod1<prod2:a,b,u,v=b,a,v,u;Apart,Bpart=Bpart,Apart;prod1,prod2=prod2,prod1
    assert prod1>=prod2
    if prod1==prod2:stats['equal_local_power']+=1
    # The retained guide is b-v; local crossing transfer a→u to b, u→a to v.
    for s,t,w in [(a,u,b),(u,a,v)]:
     L=targets(s,t);o=orig_order(s,t);suffix(o,L);assert all(D[w][q]<D[s][q]for q in L)
     stats['local_transfer_rows']+=len(L)
    keep.add(ed(a,b))
    # uv and bv share v. The opposite quadrilateral sides ab,uv never cross.
    assert not met(P,ed(a,b),ed(u,v))
    assert lower([(1,{ed(a,u),ed(b,v)}),(-1,{ed(a,b),ed(u,v)})])>0
    for s,t in [(b,v),(v,b)]:
     L=targets(s,t);o=orig_order(s,t);suffix(o,L);make(s,t,L,o,'orig')
    L=targets(u,a);o=orig_order(u,a);suffix(o,L);make(u,v,L,o,'uv')
    z=rec[-1]
    for q in rec[:-1]:
     if z['h'] is None or q['h']!=z['h']:continue
     h=z['h'];stats['shared_contact_controls']+=1
     if h in B:
      assert z['w']==q['w'];stats['shared_bridge_same_endpoint']+=1
     else:
      assert set(h)<=Apart
      if q['s']==b:assert q['w']==z['w'];stats['shared_internal_same_endpoint']+=1
      else:assert q['s']==v and ori(P[h[0]],P[h[1]],P[u])*ori(P[h[0]],P[h[1]],P[v])<0;stats['shared_internal_opposite_side']+=1
    assert lower([(3,GT),(-2,TK),(-1,F0|keep|added)])>=0
    stats['missing_cross']+=1
   stats['missing_blocks']+=1
  assert all(not met(P,ed(p['s'],p['v']),ed(q['s'],q['v']))for p,q in combinations(rec,2))
  J|=keep|added
 assert B<=J and dnav(D,J) and not any(met(P,e,f)for e,f in combinations(J,2))
 for h in B:assert parts(n,J-{h})==parts(n,G-{h})
 assert lower([(3,G),(-2,T),(-1,J)])>=0
 stats['stocks']+=1;stats['actual_rows']+=n*(n-1);stats['bridge_cuts']+=len(B);stats['ties']+=int(len({D[a][b]for a,b in E})<len(E));stats['final_edges']+=len(J)
 if tag:details.append(dict(tag=tag,G=sorted(G),T=sorted(T),J=sorted(J),n=n,beta=len(G)-n+1))
# Real exact lower sharp and independent crossing counterexample.
banks=[
 ([(15387,14617),(14742,14771),(16343,22507),(9726,31452),(9623,31502),(7412,23833),(10515125,9722324),(-11197133,-9712074)],{(0,1),(0,5),(1,2),(1,7),(2,4),(3,4),(3,5),(3,6)},'lower-above-two'),
 ([(40,33),(-98,89),(98,3),(59,2),(16,-49),(-33,-87),(-81050,85954),(-6627,55622)],{(0,1),(0,3),(0,4),(1,7),(2,3),(3,5),(4,5),(6,7)},'length-opt-short-simultaneous-fails'),
 ([(20,-70),(57,-67),(-58,92),(-27,78),(54,-33),(-64127,-63529),(-61471,36449)],{(0,1),(0,3),(0,5),(1,4),(2,3),(2,4),(2,6)},'arbitrary-G-short-simultaneous-fails'),
 ([(0,0),(2,0),(2,1),(0,1)],{(0,2),(1,3),(0,3),(1,2)},'equal-power-rectangle')
]
for p,g,tag in banks:audit(p,g,tag=tag)
for k in (10,100,10000):
 Q=4*k**3;Y=isqrt(3*k**4)*4*k;a=(4*k*k,-Y);b=(-a[0]+4,Y)
 P=[(a[0]+4*k,a[1]-3*k),a,(Q,0),b,(b[0]-4*k,b[1]+3*k+4),(-Q,0),(1000*Q,1000*Q),(-1000*Q,-1000*Q+4)]
 audit(P,{(0,1),(0,5),(1,2),(1,7),(2,4),(3,4),(3,5),(3,6)},tag='rhombus-'+str(k))
rng=Random(187326)
for i in range(2200):
 n=4+i%10;scale=100000 if i%3 else 15
 P=[(rng.randrange(-scale,scale+1),rng.randrange(-scale,scale+1))for j in range(n)]
 if i%4==0:P[-1]=(rng.randrange(-10000000,10000001),rng.randrange(-10000000,10000001))
 audit(P,tie=i)
print(json.dumps(dict(stats=stats,details=details),indent=2,sort_keys=True))

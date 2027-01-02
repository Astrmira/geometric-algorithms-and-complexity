from necessary import T,pair_joint_table,cr,MASKS,B,ordered_pair,between
from itertools import combinations,product,permutations
from collections import defaultdict,Counter
from pathlib import Path
import json,sys,time
P=Path(__file__).resolve().parent
N=9;TR=list(combinations(range(N),3));ID={p:i for i,p in enumerate(TR)}
def idx(a,b,c):
 t=(a,b,c);return ID[tuple(sorted(t))],(-1)**sum(t[i]>t[j]for i in range(3)for j in range(i+1,3))
AC=[tuple((ID[s[:j]+s[j+1:]],(-1)**j)for j in range(4))for s in combinations(range(N),4)]
GP=[(idx(a,b,c),idx(a,d,e),idx(a,b,d),idx(a,c,e),idx(a,b,e),idx(a,c,d))for a in range(N)for b,c,d,e in combinations([i for i in range(N)if i!=a],4)]
# For every 7-set with >=2 inner, true convexity equivalent to no selected point in a selected triangle.
# At most 3 inners, so the only additional convex7 pattern has 3 inner +4 H; others already excluded by masks.
V7=[]
for H in combinations(range(6),4):
 S=H+(6,7,8);V7.append((S,[(idx(a,b,c),idx(a,b,p),idx(b,c,p),idx(c,a,p))for p in(6,7,8)for a,b,c in combinations([j for j in S if j!=p],3)]))
def signs(row):
 a,b,c,x,y,z,s=row;hh=[T[t][2]for t in(a,b,c)];E={(6,7):x,(7,8):y,(6,8):z};V=[]
 for i,j,k in TR:
  V.append(1 if k<6 else cr(hh[k-6][i],hh[k-6][j])if j<6 else(-1 if B[E[j,k]]>>i&1 else 1)if i<6 else s)
 return V
def good(row):
 V=signs(row)
 def e(t):return V[t[0]]*t[1]
 if any(abs(sum(e(t)for t in A))==4 for A in AC):return 'AC'
 for a,b,c,d,f,g in GP:
  if e(a)*e(b)==-e(c)*e(d)==e(f)*e(g):return 'GP'
 for S,tests in V7:
  if not any(e(a)==e(b)==e(c)==e(d)for a,b,c,d in tests):return 'convex7'
 return 'OK'
def allrows():
 D=defaultdict(list)
 for i,j,z in sorted(pair_joint_table()):D[i,j].append(z)
 for i,j,k in product(range(26),repeat=3):
  for a,b,c in product(D[i,j],D[j,k],D[i,k]):
   if not ordered_pair(MASKS[a],MASKS[b])or not between(MASKS[a],MASKS[c],MASKS[b]):continue
   sig=(1,)if MASKS[a]<MASKS[b]else(-1,)if MASKS[a]>MASKS[b]else (1,)if MASKS[a][1]-MASKS[a][0]==4 else(-1,)if MASKS[a][1]-MASKS[a][0]==2 else(-1,1)
   for s in sig:yield(i,j,k,a,b,c,s)
# Four sorted inner point patterns: no positive circuits and no canonical radial triple cycle.
def four():
 A=list(combinations(range(4),3));allowed=[];cyc=[];checks=0
 for S in product((-1,1),repeat=4):
  if sum(a!=b for a,b in zip(S,S[1:]))>1:continue
  allowed.append(S);G=dict(zip(A,S))
  def C(*x):return G[tuple(sorted(x))]*(-1)**sum(x[i]>x[j]for i in range(3)for j in range(i+1,3))
  assert abs(sum((-1)**j*C(*(tuple(range(4))[:j]+tuple(range(4))[j+1:]))for j in range(4)))!=4
  for i in range(4):
   a,b,c=[j for j in range(4)if j!=i]
   def Q(a,b):return C(i,a,b)*(-1)**((a<i)+(b<i))
   assert not(Q(a,b)==Q(b,c)==Q(c,a));checks+=1
 for x in permutations((1,2,3)):
  W=(0,)+x;R={j:i for i,j in enumerate(W)}
  S=tuple((-1)**sum(R[t[i]]>R[t[j]]for i in range(3)for j in range(i+1,3))for t in A)
  k=W.index(3);bitonic=all(a<b for a,b in zip(W[:k],W[1:k+1])) and all(a>b for a,b in zip(W[k:],W[k+1:]))
  assert (S in allowed)==bitonic
  if bitonic:cyc.append(W)
 assert len(allowed)==8 and len(cyc)==4
 return {'allowed_packets':allowed,'canonical_radial_checks':checks,'convex_cycles':cyc}
# Genuine integer geometric outer-gap extraction control, with arbitrary h>=3, no double gate assumed.
from random import Random
from geometry import cross

def orient(P,i,j,k):
 a,b,c=[P[q]for q in(i,j,k)];return cross((b[0]-a[0],b[1]-a[1]),(c[0]-a[0],c[1]-a[1]))
def hull(P,ids):
 A=sorted(ids,key=lambda i:P[i]);L=[];R=[]
 for Z,W in ((A,L),(A[::-1],R)):
  for i in Z:
   while len(W)>=2 and orient(P,W[-2],W[-1],i)<=0:W.pop()
   W.append(i)
 return L[:-1]+R[:-1]
def gap_control():
 rng=Random(819109);O=[];B=Counter()
 for h in range(3,10):
  for bank in range(3):
   H=[(1000*i,1000*i*i)for i in range(h)];P=H.copy();n=7
   while len(P)<h+n:
    q=(rng.randrange(1,H[-1][0]),rng.randrange(1,H[-1][1]))
    if q in P:continue
    P.append(q);k=len(P)-1
    if not all(orient(P,i,(i+1)%h,k)>0 for i in range(h))or not all(orient(P,i,j,k)for i,j in combinations(range(k),2)):P.pop()
   C=Counter();witness=None
   for S in combinations(range(h+n),h+1):
    V=hull(P,S);C['subsets']+=1
    if len(V)<h+1 or not any(i<h for i in V):continue
    C['convex_with_outer']+=1;k=next(j for j,x in enumerate(V)if x<h);V=V[k:]+V[:k];I=[i for i,x in enumerate(V)if x<h];Q=[];cuts=0
    for a,b in zip(I,I[1:]+[len(V)]):
     u,v=V[a],V[b%len(V)];Z=V[a+1:b];G=[];j=(u+1)%h
     while j!=v:G.append(j);j=(j+1)%h
     assert not any(k in V for k in G)
     if Z:
      cuts+=1
      if u!=v:assert all(orient(P,u,v,p)<0 for p in Z)
     for p,q in zip(Z,Z[1:]):
      A={j for j in range(h)if orient(P,p,q,j)<0};assert A and A<=set(G);C['edge_cap_checks']+=1
     if len(Z)>len(G):
      assert G;W=[j for j in range(h)if j not in G]+Z[:len(G)+1];assert len(set(W))==h+1 and len(hull(P,W))==h+1
      Q.append(W);C['overloaded']+=1
    assert Q
    if cuts>=2:
     C['multi_inner_blocks']+=1
     if witness is None:witness={'original':V,'extracted':Q[0]}
   O.append({'h':h,'points':P,'counts':dict(C),'example':witness});B.update(C)
 return {'banks':O,'total':dict(B)}
if __name__=='__main__':
 start=time.monotonic();cnt=Counter();mask=Counter();rows=0
 for r in allrows():
  k=good(r);cnt[k]+=1;mask[r[3:6]]+=1;rows+=1
 assert cnt=={'OK':27180} and len(mask)==133
 print('All',rows,'local 9-point packets, GP/AC and mixed convexity MATCH',time.monotonic()-start,flush=True)
 F=four();G=gap_control();print('four',F,'actual gap controls',G['total'],flush=True)
 O={'rows':rows,'mask_packets':len(mask),'local_counts':dict(cnt),'four':F,'geometric':G}
 f=P/'result.json'
 if '--make'in sys.argv:f.write_text(json.dumps(O,separators=(',',':'))+'\n')
 else:assert json.loads(f.read_text())==json.loads(json.dumps(O))
 if (P/'manifest.json').exists():
  import hashlib
  M=json.loads((P/'manifest.json').read_text());assert all((P/k).stat().st_size==v['bytes'] and hashlib.sha256((P/k).read_bytes()).hexdigest()==v['sha256'] for k,v in M['files'].items())
 print('MATCH complete local tables, signotope four-point controls, and genuine gap extractions')

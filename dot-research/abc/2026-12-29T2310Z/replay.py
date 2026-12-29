#!/usr/bin/env python3
"""Exact C4 Delaunay interpolation and seven-class crossing/matching atlas."""
from fractions import Fraction as F
from itertools import combinations as C
from functools import lru_cache
W=[215983604105390,247415886053887,247965641867775,1653244581380607,9081999628173343,9081999632367647,9082137067126815]
ED=list(C(range(8),2));TR=sorted(C(range(8),3),key=lambda t:(t[2],t[0]));TN={t:i for i,t in enumerate(TR)}
def parity(t):return sum(a>b for a,b in C(t,2))%2
def sg(w,a,b,c):return 1-2*(((w>>TN[tuple(sorted((a,b,c)))])&1)^parity((a,b,c)))
def cross(w,e,f):
 a,b=e;c,d=f
 return len(set(e+f))==4 and sg(w,a,b,c)*sg(w,a,b,d)<0 and sg(w,c,d,a)*sg(w,c,d,b)<0
def match_info(w):
 gr={e:{f for f in ED if cross(w,e,f)} for e in ED}
 common={e for e in ED if not gr[e]}
 gr={e:f for e,f in gr.items() if f}
 col={};components=[]
 for e in gr:
  if e in col:continue
  col[e]=0;cc=[e]
  for x in cc:
   for y in gr[x]:
    if y not in col:cc.append(y);col[y]=col[x]^1
    assert col[y]!=col[x]
  components.append(cc)
 assert len(components)==1
 A=sorted(e for e in gr if col[e]==0);B=sorted(e for e in gr if col[e]==1)
 assert len(A)==len(B)
 def rec(left,used):
  if not left:
   if len(used)==len(B):yield {}
   return
  i=min(left,key=lambda v:len(gr[v]-used))
  for j in sorted(gr[i]-used):
   for M in rec([v for v in left if i!=v],used|{j}):yield {i:j,**M}
 MM=list(rec(A,set()));assert len(MM)==1
 M=MM[0];inverse={v:k for k,v in M.items()};idx={a:i for i,a in enumerate(A)}
 pre=[0]*len(A)
 for e in A:
  for f in gr[e]:
   j=inverse[f]
   if j!=e:pre[idx[j]]|=1<<idx[e]
 full=(1<<len(A))-1
 @lru_cache(None)
 def orders(mask):
  # The current candidate triangulation at every accessible ideal is noncrossing.
  cur=common|{a for a in A if not(mask>>idx[a]&1)}|{f for a,f in M.items() if mask>>idx[a]&1}
  assert all(not cross(w,e,f) for e,f in C(cur,2))
  assert len(cur)==len(common)+len(A)
  if mask==full:return 1
  return sum(orders(mask|1<<i) for i in range(len(A)) if not(mask>>i&1) and not(pre[i]&~mask))
 total=orders(0);assert total>0
 return A,M,common,pre,orders.cache_info().currsize,total,sum(map(len,gr.values()))//2
for cl,w in enumerate(W):
 A,M,common,pre,states,total,crossing=match_info(w)
 print('class',cl,'private pairs',len(A),'crossings',crossing,'common',len(common),'reachable ideals',states,'linear extensions',total)
# Actual independent exact geometry stock from the known G<40 upper witness.
P=[[-170304,1000000],[-416316,258625],[-187207,210288],[866298,302844],[-249894,-98570],[-537296,77978],[-153982,-1000000],[-974954,275781]]
L=F(1,40);H=F(40)
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def dif(a,b):return a[0]-b[0],a[1]-b[1]
def orient(i,j,k):return cr(dif(P[j],P[i]),dif(P[k],P[i]))
assert sum((orient(*t)>0)<<k for k,t in enumerate(TR))==W[4]
def lift(i,j,k,l,m):
 a,b,c,d=[P[v] for v in (i,j,k,l)]
 ab,ac,ad=[dif(v,a) for v in (b,c,d)]
 return cr(ac,ad)*(b[m]**2-a[m]**2)-cr(ab,ad)*(c[m]**2-a[m]**2)+cr(ab,ac)*(d[m]**2-a[m]**2)
def Q(p,r):return p[0]**2+r*p[1]**2
def edge(e,rho):
 a,b=e;p=P[a];q=P[b];dx,dy=dif(q,p)
 assert dx
 alpha=(Q(q,rho)-Q(p,rho))/dx
 low=[];high=[]
 for i,r in enumerate(P):
  if i in e:continue
  rx,ry=dif(r,p);s=dx*ry-dy*rx;assert s
  v=(Q(r,rho)-Q(p,rho)-alpha*rx)/s
  (high if s>0 else low).append(v)
 return not(low and high) or max(low)<min(high)
def graph(r):return {e for e in ED if edge(e,r)}
event=[]
for q in C(range(8),4):
 x,y=lift(*q,0),lift(*q,1)
 if y and L<F(-x,y)<H:event.append((F(-x,y),q))
assert len(set(t for t,q in event))==len(event) # no simultaneous roots
cuts=[L]+sorted(t for t,q in event)+[H]
G0,G1=graph(L),graph(H)
assert G0|G1==set(ED)
graphs=[graph((a+b)/2) for a,b in zip(cuts,cuts[1:])]
assert graphs[0]==G0 and graphs[-1]==G1
A,M,common,pre,*_=match_info(W[4])
if set(A)!=G0-G1:
 M={v:k for k,v in M.items()};A=sorted(M)
assert set(A)==G0-G1 and set(M.values())==G1-G0
removed={};added={};actual=[]
for t,q,G,J in zip(cuts[1:-1],[q for t,q in sorted(event)],graphs,graphs[1:]):
 if G==J:continue
 gone=G-J;new=J-G
 assert len(gone)==len(new)==1 and gone<=G0-G1 and new<=G1-G0
 e=next(iter(gone));f=next(iter(new));assert M[e]==f and cross(W[4],e,f)
 assert tuple(sorted(e+f))==q
 assert e not in removed and f not in added
 removed[e]=t;added[f]=t;actual.append((e,f,t))
assert len(actual)==len(A)==11
where={q:t for t,q in event};unmatched=0
for e in removed:
 for f in added:
  if cross(W[4],e,f):
   t=where[tuple(sorted(e+f))]
   if M[e]==f:assert removed[e]==t==added[f]
   else:assert removed[e]<t<added[f];unmatched+=1
assert unmatched==19
print('actual K8 rational path',len(event),'distinct cocircular roots',len(actual),'ordinary flips',len(common),'persistent hull/internal common edges')
print('actual flip matching chronological',[(e,f) for e,f,t in actual])

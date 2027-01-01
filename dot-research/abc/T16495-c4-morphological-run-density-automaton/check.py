from fractions import Fraction as Q
from itertools import product
from math import prod
from random import Random
from collections import deque
import json
def runs(B):
 out=[]
 for a in sorted(B):
  if not out or a!=out[-1][-1]+1:out.append([a])
  else:out[-1].append(a)
 return out
def erosion(B,S):return {i for i in B if all(i+s in B for s in S)}

def automaton(S):
 q=max(S)+1;N=1<<q;mask=N-1;edges=[]
 for u in range(N):
  for z in (0,1):
   full=(u<<1)|z;bits=[(full>>(q-i))&1 for i in range(q+1)]
   a=int(all(bits[s+1]for s in S)and not all(bits[s]for s in S))
   edges.append((u,full&mask,a,z))
 def no_positive(r,ret=False):
  dist=[0]*N
  w=[r.denominator*a-r.numerator*b for u,v,a,b in edges]
  for _ in range(N):
   nxt=list(dist)
   for (u,v,a,b),z in zip(edges,w):
    if dist[u]+z>nxt[v]:nxt[v]=dist[u]+z
   if nxt==dist:return (True,dist,w)if ret else True
   dist=nxt
  return (False,dist,w)if ret else False
 candidates=sorted({Q(a,b)for b in range(1,N+1)for a in range(b+1)})
 l,r=0,len(candidates)-1
 while l<r:
  mid=(l+r)//2
  if no_positive(candidates[mid]):r=mid
  else:l=mid+1
 ratio=candidates[l]
 good,D,w=no_positive(ratio,True);assert good
 if l>0:assert not no_positive(candidates[l-1])
 tight=[[]for _ in range(N)]
 for i,((u,v,a,b),z) in enumerate(zip(edges,w)):
  if D[v]==D[u]+z:tight[u].append(i)
 cyc=None
 for i,(u,v,a,b) in enumerate(edges):
  if b!=1 or i not in tight[u]:continue
  todo=deque([v]);prev={v:None}
  while todo and u not in prev:
   t=todo.popleft()
   for j in tight[t]:
    dest=edges[j][1]
    if dest not in prev:prev[dest]=(t,j);todo.append(dest)
  if u in prev:
   path=[];t=u
   while t!=v:t,j=prev[t];path.append(j)
   cyc=[i]+path[::-1];break
 assert cyc is not None
 assert all(edges[a][1]==edges[b][0]for a,b in zip(cyc,cyc[1:]+cyc[:1]))
 aa=sum(edges[j][2]for j in cyc);bb=sum(edges[j][3]for j in cyc);assert Q(aa,bb)==ratio
 word=[edges[j][3]for j in cyc]
 # periodic replication of cycle with zero edges: finite ratios never exceed, approach the optimum
 finite=[]
 for rep in (1,8,100):
  word0=word*rep;B={i for i,z in enumerate(word0)if z}
  val=Q(len(runs(erosion(B,S))),len(B));assert val<=ratio
  finite.append(str(val))
 return ratio,dict(S=S,states=N,ratio=str(ratio),cycle_word=''.join(map(str,word)),cycle_births=aa,cycle_ones=bb,finite_truncation_ratios=finite)
def geometry(rhos):
 rng=Random(988472);stocks=windows=retained=nonempty=asserts=notiny=run_count=0
 for d in range(2,5):
  for S,rho in rhos.items():
   q=max(S)+1
   for k in range(q+3,q+7):
    for z in range(14):
     A=Q(rng.randrange(10,50));C=A/k**(d-1);R=Q(4);e=Q(rng.randrange(1,6),20)
     ds=[Q(rng.randrange(10,15),10)for _ in range(d)]
     if z%3==0:ds=[a*Q(2)**rng.randrange(-5,6)for a in ds]
     D=max(ds);W=sum(ds)
     w0=[rng.randrange(1,15)for _ in S];w=[Q(v,sum(w0))for v in w0];wmin=min(w)
     G=[];X=[];Y=[];B=[]
     for j in range(d):
      g=[ds[j]for _ in range(k-1)]
      for a in range(k-1):
       if rng.randrange(4)==0:g[a]=ds[j]*(1+(A-1)*Q(rng.randrange(1,11),10))
      G.append(g);x=[Q(0)]
      for a in g:x.append(x[-1]+a)
      X.append(x);Y.append([sum(v*x[i+s]for s,v in zip(S,w))for i in range(k-q+1)])
     beta=[1-X[j][-1]/(A*ds[j]*k)for j in range(d)]
     V=[]
     for I in product(range(k-q),repeat=d):
      l=sum(Y[j][i]for j,i in enumerate(I));r=sum(Y[j][i+1]for j,i in enumerate(I));V.append((r,l,I))
     P=[];prev=None
     for r,l,I in sorted(V):
      if prev is None or l>=prev:P.append((l,r,I));prev=r
     PP=[(l,r,I)for l,r,I in P if r-l<=(1+e)*W]
     p=Q(len(P),k**d);pp=Q(len(PP),k**d)
     assert p<=C*(1-min(beta)) and p-pp<=(C-p)/e
     stocks+=1;windows+=len(V);retained+=len(PP);asserts+=2
     if not PP:continue
     nonempty+=1;E=[]
     for j in range(d):
      B.append({I[j]+a for l,r,I in PP for a in S})
      assert all(G[j][i]<=ds[j]+e*W/wmin for i in B[j])
      E.append(erosion(B[j],S));assert all(I[j] in E[j]for l,r,I in PP)
     Rj=[len(runs(E0))for E0 in E];Nj=list(map(len,E))
     for j in range(d):
      assert Rj[j]<=rho*len(B[j]) and Nj[j]<=len(B[j])
      for run in runs(E[j]):
       a=run[0];L=len(run);span=Y[j][a+L]-Y[j][a]
       assert span<=L*(ds[j]+e*W/wmin);run_count+=1
      asserts+=3+Rj[j]
     rhs=sum((ds[j]/W+e/wmin)*Nj[j]*prod(Rj[i]for i in range(d)if i!=j)for j in range(d))
     assert len(PP)<=rhs<=(1+d*e/wmin)*prod(len(B0)for B0 in B)*rho**(d-1);asserts+=2
     if all(A*x>=R*D for x in ds):
      ep=1/A+d*e/(wmin*R)
      if ep<1:
       assert all(len(B[j])<=k*beta[j]/(1-ep)for j in range(d))
       assert pp<=(1+d*e/wmin)*prod(beta)*rho**(d-1)/(1-ep)**d
       notiny+=1;asserts+=d+1
 return dict(stocks=stocks,actual_windows=windows,retained_windows=retained,nonempty_retained_stocks=nonempty,retained_erosion_runs=run_count,no_tiny_density_bound_checks=notiny,assertions=asserts)
if __name__=='__main__':
 Slist=[(0,),(0,1),(0,1,2),(0,1,2,3),(0,2),(0,2,4),(0,2,3),(0,1,3),(0,2,5),(0,2,7),(0,1,4,5),(0,3,5,7)]
 result=[automaton(S)for S in Slist]
 R={tuple(b['S']):a for a,b in result}
 assert all(R[tuple(range(q))]==Q(1,q)for q in range(1,5))
 assert R[(0,2)]==R[(0,2,4)]==1
 # finite all-subset controls independently certify exact cycle upper for short supports
 brute=0
 for S,rho in R.items():
  for mask in range(1,1<<10):
   B={i for i in range(10)if mask>>i&1};assert Q(len(runs(erosion(B,S))),len(B))<=rho;brute+=1
 print(json.dumps(dict(automata=[b for a,b in result],finite_brute=brute,physical=geometry(R)),sort_keys=True))

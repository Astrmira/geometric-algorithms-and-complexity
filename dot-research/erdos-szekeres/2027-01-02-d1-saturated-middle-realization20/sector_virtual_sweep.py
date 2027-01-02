#!/usr/bin/env python3
"""Exact arbitrary linear extension (of positive-product B pairs) search.
No claim about physical sweep or generalized configuration realization."""
import itertools,json,random,time,sys

def det(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def chains(P,order):
 U={};C={}
 for j,v in enumerate(order):
  for i,u in enumerate(order[:j]):
   U[u,v]=max([1]+[U[w,u]+1 for w in order[:i] if det(P[w],P[u],P[v])>0])
   C[u,v]=max([1]+[C[w,u]+1 for w in order[:i] if det(P[w],P[u],P[v])<0])
 return max(U.values(),default=0),max(C.values(),default=0)
def convex(P):
 n=len(P);ans=min(2,n)
 for a in range(n-1):
  L={(a,j):1 for j in range(a+1,n)};H=L.copy()
  for j in range(a+1,n):
   for k in range(j+1,n):
    U=[L[i,j]+1 for i in range(a,j) if (i,j) in L and det(P[i],P[j],P[k])>0]
    B=[H[i,j]+1 for i in range(a,j) if (i,j) in H and det(P[i],P[j],P[k])<0]
    if U:L[j,k]=max(U)
    if B:H[j,k]=max(B)
  for j in range(a+1,n):ans=max(ans,max(L[i,j] for i in range(a,j) if (i,j) in L)+max(H[i,j] for i in range(a,j) if (i,j) in H))
 return ans

def virtual(P,cap=1000000,signotope=False):
 P=sorted(P);n=len(P);assert len({x for x,y in P})==len({y for x,y in P})==n
 O=[[[0]*n for _ in range(n)]for _ in range(n)]
 for i,j,k in itertools.combinations(range(n),3):
  v=det(P[i],P[j],P[k]);assert v;v=1 if v>0 else -1
  for a,b,c in [(i,j,k),(j,k,i),(k,i,j)]:O[a][b][c]=v;O[a][c][b]=-v
 if any(P[i][1]>P[j][1]>P[k][1] and O[i][j][k]>0 for i,j,k in itertools.combinations(range(n),3)):return None
 a=chains(P,list(range(n)))[0];b=chains(P,sorted(range(n),key=lambda i:P[i][1]))[1];k=convex(P)
 if k>a+b:return None
 pred=[sum(1<<i for i in range(j) if P[i][1]<P[j][1]) for j in range(n)]
 U=[[0]*n for _ in range(n)];C=[[0]*n for _ in range(n)];nodes=0;leaves=0;skips=0;st=[];aborted=False
 # Favor an order midway between the two actual monotone directions.
 yr={j:i for i,j in enumerate(sorted(range(n),key=lambda i:P[i][1]))};priority=sorted(range(n),key=lambda i:i+yr[i])
 def rec(mask):
  nonlocal nodes,leaves,skips,aborted
  nodes+=1
  if nodes>cap:aborted=True;return None
  if len(st)==n:leaves+=1;return list(st)
  for v in priority:
   if mask>>v&1 or pred[v]&~mask:continue
   good=True
   for j,u in enumerate(st):
    U[u][v]=max([1]+[U[w][u]+1 for w in st[:j] if O[w][u][v]>0]);C[u][v]=max([1]+[C[w][u]+1 for w in st[:j] if O[w][u][v]<0])
    if U[u][v]>a or C[u][v]>b:good=False;break
   if not good:skips+=1;continue
   if signotope:
    for i,j,k0 in itertools.combinations(st,3):
     z=[O[i][j][k0],O[i][j][v],O[i][k0][v],O[j][k0][v]]
     if sum(x!=y for x,y in zip(z,z[1:]))>1:good=False;break
   if not good:skips+=1;continue
   st.append(v);q=rec(mask|1<<v);st.pop()
   if q is not None:return q
   if aborted:return None
  return None
 q=rec(0)
 if q is not None:
  assert chains(P,q)[0]<=a and chains(P,q)[1]<=b
  rank={v:i for i,v in enumerate(q)};assert all(rank[i]<rank[j] for j in range(n) for i in range(j) if pred[j]>>i&1)
 return dict(n=n,a=a,b=b,chi=k,signotope=signotope,status='PASS' if q is not None else ('UNKNOWN' if aborted else 'FAIL'),order=q,nodes=nodes,skips=skips)
if __name__=='__main__':
 A=[]
 P=json.load(open('input.json'))['P'];A.append(('nonrigid20',[tuple(map(int,p)) for p in P]))
 A.append(('original20',[tuple(map(int,l.split())) for l in open('../p20.txt').read().splitlines()[1:]]))
 p=[(0,400),(100,500),(300,600),(495,20),(500,0),(595,110),(600,100),(800,399),(1425,1275)];A.append(('crossed9',p));A.append(('crossed7',[x for i,x in enumerate(p) if i not in (3,5)]))
 R=[]
 for name,p in A:
  for s in (False,True):
   r=virtual(p,signotope=s);R.append(dict(name=name,result=r));print(name,r,flush=True)
 open('sector-virtual-sweep-first.json','w').write(json.dumps(R,indent=2))

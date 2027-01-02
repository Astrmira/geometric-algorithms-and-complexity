#!/usr/bin/env python3
"""Exact coordinate controls for duplicate-label cover-surjective rank locality."""
import random,itertools,collections,json
R=random.Random(672901);C=collections.Counter()
def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len({x for x,y in P})==len({y for x,y in P})==len(P) and all(det(P,*q) for q in itertools.combinations(range(len(P)),3))
def F(a,b):
 if not a or not b:return [(0,0)]
 L=F(a-1,b);R0=F(a,b-1);dx=L[-1][0]+1;X=dx+R0[-1][0]+1;dy=L[-1][1]+X*(max(L[-1][1],R0[-1][1])+1)+1
 return L+[(x+dx,y+dy) for x,y in R0]
def copies(a,b,k):
 Q=F(a,b);P=[]
 for _ in range(k):
  if not P:P+=Q;continue
  while True:
   dx=max(x for x,y in P)-min(x for x,y in Q)+1+R.randrange(10000);dy=min(y for x,y in P)-max(y for x,y in Q)-1-R.randrange(10000);S=[(x+dx,y+dy) for x,y in Q]
   if gp(P+S):P+=S;break
 return P
rect=lambda u,c:frozenset(itertools.product(range(1,u+1),range(1,c+1)))
def ideals(P,S,inc=False):
 S=sorted(S);X={i:set() for i in S};U={};V={}
 if not inc:
  for j in reversed(S):
   for i in S:
    if i>=j or P[i][1]>=P[j][1]:continue
    u=U[i,j]=max([1]+[1+U[j,k] for k in S if k>j and (j,k) in U and det(P,i,j,k)>0]);v=V[i,j]=max([1]+[1+V[j,k] for k in S if k>j and (j,k) in V and det(P,i,j,k)<0]);X[i].update(rect(u,v))
 else:
  for i in S:
   for j in S:
    if i>=j or P[i][1]>=P[j][1]:continue
    u=U[i,j]=max([1]+[1+U[k,i] for k in S if k<i and (k,i) in U and det(P,k,i,j)>0]);v=V[i,j]=max([1]+[1+V[k,i] for k in S if k<i and (k,i) in V and det(P,k,i,j)<0]);X[j].update(rect(u,v))
 return {i:frozenset(x) for i,x in X.items()}
def check(P,subsets=None):
 P=sorted(map(tuple,P));assert gp(P);N=len(P);T=ideals(P,range(N));a=max([1]+[u for t in T.values() for u,v in t]);b=max([1]+[v for t in T.values() for u,v in t]);L=rect(a,b);B=lambda p,q:p<q and P[p][1]<P[q][1];le=lambda x,y:x[0]<=y[0] and x[1]<=y[1];down={};up={}
 for t in set(T.values()):
  down[t]=[t-{z} for z in t if not any(z!=w and le(z,w) for w in t)]
  up[t]=[t|{z} for z in L-t if not any(z!=w and le(w,z) for w in L-t)]
 if subsets is None:subsets=[list(range(N))]+[[i for i in range(N) if R.random()<.75] for _ in range(8)]
 for S in subsets:
  D=set();U=set()
  for p in sorted(S,key=lambda p:len(T[p])):
   if all(any(T[q]==t and B(p,q) for q in D) for t in down[T[p]]):D.add(p)
  for p in sorted(S,key=lambda p:-len(T[p])):
   if all(any(T[q]==t and B(q,p) for q in U) for t in up[T[p]]):U.add(p)
  # Independent exact local rank DP, plus direct coverage and comparable-C diagnostics.
  assert ideals(P,D)=={p:T[p] for p in D};I=ideals(P,U,True)
  assert all(L-frozenset((a+1-u,b+1-v) for u,v in I[p])==T[p] for p in U)
  for p in D:assert all(any(T[q]==t and B(p,q) for q in D) for t in down[T[p]])
  for p in U:assert all(any(T[q]==t and B(q,p) for q in U) for t in up[T[p]])
  for Q,k in ((D,'down'),(U,'up')):
   C[k+'_labels']+=len(Q);C[k+'_nontrivial']+=sum(bool(down[T[p]] if k=='down' else up[T[p]]) for p in Q)
   C[k+'_duplicate_pairs']+=sum(T[p]==T[q] for p,q in itertools.combinations(Q,2))
   C[k+'_comparable_C_pairs']+=sum(((T[p]<T[q]) or (T[q]<T[p])) and not (B(p,q) or B(q,p)) for p,q in itertools.combinations(Q,2))
  C['subset_controls']+=1
 C['stocks']+=1
 return T
P=[(0,2),(1,3),(2,0),(3,1)];T=check(P,[list(range(4))]);assert T[0]==T[2]==rect(1,1) and T[1]==T[3]==frozenset();assert P[0][1]<P[1][1] and P[2][1]<P[3][1] and P[0][1]>P[3][1] and 2>1
for a in range(1,4):
 for b in range(1,4):
  for k in (1,2,3):check(copies(a,b,k))
for z in range(320):
 n=R.randrange(4,15)
 while True:
  P=list(zip(sorted(R.sample(range(2000),n)),R.sample(range(2000),n)))
  if gp(P):break
 check(P)
D=json.load(open('central-partial-middle5-physical-controls.json'))
for q in D:check(q['P'],[list(range(len(q['P'])))])
print(json.dumps(C,sort_keys=True))

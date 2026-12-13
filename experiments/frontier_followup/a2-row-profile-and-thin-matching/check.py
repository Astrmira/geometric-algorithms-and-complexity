from fractions import Fraction as F
from itertools import product,combinations
from functools import lru_cache
import random,json

def inp(X,Y):
 P=list(product(X,Y)); n=len(P); E=list(combinations(range(n),2))
 def pay(s,u,t):
  return sum((a-b)**2 for a,b in zip(P[u],P[t])) < sum((a-b)**2 for a,b in zip(P[s],P[t]))
 return P,E,pay

def base(P,E,pay,W):
 n=len(P); rows=[(s,t) for s in range(n) for t in range(n) if s!=t]
 C=[sum(1<<q for q,(s,t) in enumerate(rows) if s in (a,b) and pay(s,(a+b)-s,t)) for a,b in E]
 cover=[sorted((i for i,c in enumerate(C) if c>>j&1),key=lambda i:W[i]) for j in range(len(rows))]
 @lru_cache(None)
 def solve(rem):
  if not rem:return 0
  q=min((j for j in range(len(rows)) if rem>>j&1),key=lambda j:len(cover[j]))
  return min(W[k]+solve(rem&~C[k]) for k in cover[q])
 return solve((1<<len(rows))-1)

def sweep(X,Y,W):
 P,E,pay=inp(X,Y); n=len(P)
 gaps=[b-a for axis in (X,Y) for a,b in zip(axis,axis[1:])]
 if not gaps:return 0,0
 R=F(max(gaps))**2/F(min(gaps))+2*max(gaps)
 xs={x:i for i,x in enumerate(X)}
 rows=[[tuple(t for t,T in enumerate(P) if T[1]==y and t!=s and max(abs(T[j]-P[s][j]) for j in range(2))<=R) for y in Y] for s in range(n)]
 live=[-1]*n
 events=[[] for _ in X]
 for i,(u,v) in enumerate(E):
  d=[]
  for s,z in ((u,v),(v,u)):
   for j,L in enumerate(rows[s]):
    if not L:continue
    a=[int(pay(s,z,t)) for t in L]; k=sum(a)
    if not k:continue
    side=int(P[z][0]>P[s][0])
    assert a==([0]*(len(L)-k)+[1]*k if side else [1]*k+[0]*(len(L)-k))
    d.append((s,j,side,k))
  if d:
   step=max(xs[P[u][0]],xs[P[v][0]])
   for s,*_ in d:live[s]=max(live[s],step)
   events[step].append((i,d))
 mandatory=set()
 for s in range(n):
  for row in rows[s]:
   for t in row:
    inds=[i for i,(u,v) in enumerate(E) if s in (u,v) and pay(s,u+v-s,t)]
    assert inds
    if len(inds)==1:mandatory.add(inds[0])
 k0=tuple((0,0) for _ in range(n*len(Y)))
 D={k0:0}; mx=1
 for step,items in enumerate(events):
  for i,d in items:
   N={} if i in mandatory else D.copy()
   for k,c in D.items():
    z=list(k)
    for s,j,side,l in d:
     r=s*len(Y)+j; b=list(z[r]); b[side]=max(b[side],l); z[r]=(len(rows[s][j]),0) if sum(b)>=len(rows[s][j]) else tuple(b)
    z=tuple(z); N[z]=min(N.get(z,c+W[i]),c+W[i])
   D=N; mx=max(mx,len(D))
  if step in live:
   N={}
   for k,c in D.items():
    z=list(k)
    for s in range(n):
     if live[s]!=step:continue
     if any(sum(k[s*len(Y)+j])<len(L) for j,L in enumerate(rows[s])):break
     for j in range(len(Y)):z[s*len(Y)+j]=(0,0)
    else:
     z=tuple(z); N[z]=min(N.get(z,c),c)
   D=N
 assert len(D)==1
 return min(D.values()),mx

rng=random.Random(21635); panels=0; mx=0
for _ in range(36):
 X=sorted(map(F,rng.sample(range(-8,15),rng.choice((2,3)))))
 Y=sorted(map(F,rng.sample(range(-7,9),2)))
 P,E,pay=inp(X,Y); W=[F(rng.randrange(7),rng.randrange(1,4)) for _ in E]
 actual,size=sweep(X,Y,W); assert actual==base(P,E,pay,W)
 # All true demands dominated by a nearest axis demand, independently confirm.
 for s,S in enumerate(P):
  axial=[]
  for j in (0,1):
   for sign in (-1,1):
    ts=[t for t,T in enumerate(P) if T[1-j]==S[1-j] and (T[j]-S[j])*sign>0]
    if ts:axial.append(min(ts,key=lambda t:abs(P[t][j]-S[j])))
  for t in range(len(P)):
   if t==s:continue
   assert any(all(not pay(s,u,z) or pay(s,u,t) for u in range(len(P)) if u!=s) for z in axial)
 panels+=1;mx=max(mx,size)
for X,Y in [([-1,0,1],[-1,0,1]),([-1,0,1],[-2,0,2]),([F(1,3),F(2,3),1],[F(-1,3),0,F(1,3)])]:
 P,E,pay=inp(X,Y); W=[F(rng.randrange(2,14),rng.randrange(1,4)) for _ in E]
 a,size=sweep(X,Y,W);assert a==base(P,E,pay,W)
 panels+=1;mx=max(mx,size)
print(json.dumps(dict(panels=panels,two_rows_axis_dominance=36,full_three_by_three=3,max_dictionary=mx),sort_keys=True))

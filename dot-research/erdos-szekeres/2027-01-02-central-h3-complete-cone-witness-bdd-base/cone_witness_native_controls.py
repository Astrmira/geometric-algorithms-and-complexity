#!/usr/bin/env python3
import runpy,json,itertools,pathlib
A=runpy.run_path('central_h3_cone_witness_base.py');G=A['G'];V=A['V'];P=A['P'];N=A['N'];F=A['F'];D=json.load(open('central-full-middle-physical-controls.json'))
def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
Z=0
for q in D:
 X=sorted(map(tuple,q['P']));n=len(X);C={(i,j) for i,j in itertools.combinations(range(n),2) if X[i][1]>X[j][1]};U={};H={};O=[0]*n
 for j in reversed(range(n)):
  for i in range(j):
   if (i,j) in C:continue
   U[i,j]=max([1]+[1+U[j,k] for k in range(j+1,n) if (j,k) in U and det(X,i,j,k)>0]);H[i,j]=max([1]+[1+H[j,k] for k in range(j+1,n) if (j,k) in H and det(X,i,j,k)<0]);O[i]|=sum(1<<(3*u+c) for u in range(U[i,j]) for c in range(H[i,j]))
 actual={}
 for i in range(n):
  inn=any(y==i for x,y in C);out=any(x==i for x,y in C);kind='M' if inn and out else 'S' if out else 'V' if inn else 'W';key=(kind,G.T.index(O[i]));assert key not in actual;actual[key]=i
 val={p:k in actual for k,p in P.items()};needed=set(abs(x) for c in F for x in c if abs(x) not in N)
 for k,v in V.items():
  if v not in needed or v in val:continue
  if k[0]=='rank':_,i,j,z=k;ok=False
  elif k[0]=='sign':_,(i,j,l)=k;ok=all(p in actual for p in (i,j,l)) and det(X,actual[i],actual[j],actual[l])>0;val[v]=ok;continue
  else:raise ValueError(k)
  if i in actual and j in actual:
   x,y=actual[i],actual[j];ok=(x,y) in U and U[x,y]==z//3+1 and H[x,y]==z%3+1
  val[v]=ok
 assert needed<=set(val)
 def truth(x):return val[abs(x)]==(x>0)
 for v,c in N.items():val[v]=all(truth(x) for x in c)
 assert all(any(truth(x) for x in c) for c in F);Z+=len(F)
print('ACTUAL CONE CLAUSES PASS stocks',len(D),'clauses',Z)

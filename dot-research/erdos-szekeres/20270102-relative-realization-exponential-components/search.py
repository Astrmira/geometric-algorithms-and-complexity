from fractions import Fraction as F
from itertools import combinations,product
import random,json,math,time
from pathlib import Path
P=Path(__file__).resolve().parent
e=F(1,10**10);a,b=F(9,20),F(11,20);C=1/((15-a)*(15-b)-15)
base=[(F(0),F(0)),(F(10),F(-10)),(F(26),F(-30))]
E=[(F(1),F(0)),(F(0),F(1)),(F(-4,5),F(2))]
N=[(-y,x)for x,y in E]
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,t):return tuple(x*t for x in a)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def x(i,u,v=F(0)):return add(base[i],add(scale(E[i],u),scale(N[i],v)))
def f(i,u):
 if i<2:
  A=(10,20)[i];return ((1-2*e*A)*u+e*A*A)/(1-e*u)
 return ((1+C*(a+b))*u-C*a*b)/(1+C*u)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def inter(a,b,c,d):
 v,w=sub(b,a),sub(d,c);s=cross(sub(c,a),w)/cross(v,w);return add(a,scale(v,s))
anc=[inter(x(i,F(0)),x((i+1)%3,f(i,F(0))),x(i,F(1)),x((i+1)%3,f(i,F(1))))for i in range(3)]
W=[[x(i,t+F(i,10**6)) for i in range(3)]for t in (F(2,5),F(3,5))]
assert all(W[0][i]!=W[1][i]for i in range(3))
def floats(X):return [tuple(map(float,q))for q in X]
Wf=list(map(floats,W))
w=F(1,10**11)
# guard bounds: v=+-w, u=.3/.7. choose pairs of rational parameters.
guards=[(i,d,t)for i in range(3)for d,t in ((0,-w),(0,w),(1,F(3,10)),(1,F(7,10)))]
def safe_pair(A,B):
 # genuine fixed-row and no sign changes between state witnesses
 return all(sgn(det(A,B,u))==sgn(det(A,B,v))!=0 for u,v in zip(*W))
def good_single(A):
 return all(sgn(det(A,W[0][i],W[0][j]))==sgn(det(A,W[1][i],W[1][j]))!=0 for i,j in combinations(range(3),2))
def exact_good(S,A,B):
 return A not in S and B not in S and A!=B and good_single(A) and good_single(B) and safe_pair(A,B) and all(safe_pair(a,A)and safe_pair(a,B)for a in S)and all(det(a,b,c)!=0 for a,b in combinations(S,2)for c in(A,B))and all(det(a,A,B)!=0 for a in S)
R=random.Random(839951)
print('anc',[[str(z)for z in q]for q in anc],flush=True)
assert all(safe_pair(A,B)for A,B in combinations(anc,2))
assert all(good_single(A)for A in anc) and sgn(det(*W[0]))==sgn(det(*W[1]))!=0
assert all(F(3,10)<u<F(7,10) for u in [F(2,5),F(3,5)])
# Each pair clustered on same guard side, with small random cluster separation.
def cand(i,d,t):
 u=F(R.randrange(-1000,1001),10)
 v=u+F(R.randrange(1,101),1000)*(1 if R.randrange(2) else -1)
 if not d:return x(i,u,t),x(i,v,t)
 else:return x(i,t,u),x(i,t,v)
best=0;tt=time.monotonic()
for trial in range(10000):
 S=anc[:];G=guards[:];R.shuffle(G);chosen=[];fail=False
 for i,d,t in G:
  for j in range(1000):
   A,B=cand(i,d,t)
   if exact_good(S,A,B):break
  else:fail=True;break
  chosen.append([i,d,str(t),len(S),len(S)+1]);S.extend((A,B))
  if len(chosen)>best:
   best=len(chosen);print('BEST',best,'trial',trial,'elapsed',time.monotonic()-tt,flush=True)
 if not fail:
  z={'old':[[str(v)for v in q]for q in S],'witnesses':[[[str(v)for v in q]for q in Y]for Y in W],'guards':chosen}
  (P/'stock.json').write_text(json.dumps(z,indent=2)+'\n');print('SUCCESS',trial,time.monotonic()-tt,flush=True);break

from pathlib import Path
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
from math import lcm,ceil
import json
P=Path(__file__).resolve().parent
R=Random(389027)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,r):return tuple(r*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def per(a):return (-a[1],a[0])
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sg(x):return (x>0)-(x<0)
def anchors(C,E):return [sub(scale(C[i],2),C[j])for i,j in E]
def center_ok(C,E):
 A=anchors(C,E);m=len(C)
 if len(set(C))!=m or len(set(A))!=len(E):return False
 if any(cross(c,d)==0 or dot(c,sub(d,c))==0 or dot(d,sub(c,d))==0 for c,d in combinations(C,2)):return False
 if any(det(a,b,c)==0 for a,b,c in combinations(C,3)):return False
 if any(cross(c,a)==0 or dot(c,sub(a,c))==0 for c in C for a in A):return False
 if any(det(a,b,c)==0 for a,b in combinations(A,2)for c in C):return False
 if any(det(a,b,c)==0 for a,b,c in combinations(A,3)):return False
 if any(det(C[i],C[j],a)==0 for k,a in enumerate(A)for i,j in combinations(range(m),2)if {i,j}!=set(E[k])):return False
 return True
def pos(C,i,s,t):return add(scale(C[i],s),scale(per(C[i]),t))
def lim(C,E,Q):
 X=anchors(C,E);G=[None]*len(E)
 for i,q in enumerate(Q):
  X.extend(pos(C,i,s,0)for s in q[:4]);G.extend([(i,0)]*4)
  X.extend(pos(C,i,1,t)for t in q[4:]);G.extend([(i,1)]*4)
 return X,G
def generic(C,E,Q):
 m=len(C);X,G=lim(C,E,Q)
 if len(X)!=len(set(X)):return False
 for i,j in combinations(range(len(X)),2):
  if G[i] is not None and G[i]==G[j]:continue
  if any(det(X[i],X[j],c)==0 for c in C):return False
 for i,j,k in combinations(range(len(X)),3):
  if G[i] is not None and G[i]==G[j]==G[k]:continue
  if not det(X[i],X[j],X[k]):return False
 for j,p in enumerate(X):
  for a,b in combinations(range(m),2):
   if j<len(E)and {a,b}==set(E[j]):continue
   if not det(C[a],C[b],p):return False
 return True
def old(C,E,Q,d,eta,U,shift):
 A=anchors(C,E);K=[];lo=F(1,1+U*d);hi=F(1,1+d)
 for t,(i,j)in enumerate(E):
  v=sub(C[j],C[i]);D=cross(C[i],C[j]);k=ceil(F(4*abs(D),dot(v,v)))+1;K.append(k)
  if shift:A[t]=add(A[t],scale(per(v),sg(D)*k*d))
 for i,q in enumerate(Q):
  A.extend(pos(C,i,s,eta)for s in q[:2]);A.extend(pos(C,i,s,-eta)for s in q[2:4]);A.extend(pos(C,i,lo,t)for t in q[4:6]);A.extend(pos(C,i,hi,t)for t in q[6:])
 return A,K
def table(X):return {W:sg(det(*(X[i]for i in W)))for W in combinations(range(len(X)),3)}
def topo(I,E):
 U=set(I);A=[]
 while U:
  r=next((u for u in sorted(U)if not any(a in U and b==u for a,b in E)),None)
  if r is None:return None
  A.append(r);U.remove(r)
 return A
def facets(m,E):
 K={b:topo([i for i in range(m)if b>>i&1],E)for b in range(1<<m)};V={b:x for b,x in K.items()if x is not None}
 return V,{b:x for b,x in V.items()if all((b|1<<i)not in V for i in range(m)if not b>>i&1)}
def run(m,E):
 assert all(a!=b for a,b in E)and len({frozenset(t)for t in E})==len(E);n=8*m+len(E);K,F0=facets(m,E);print('FACETS',m,len(E),len(K),len(F0),sorted(F0),flush=True)
 while True:
  C=[(R.randrange(-100,101),R.randrange(-100,101))for i in range(m)]
  if center_ok(C,E):break
 for r in range(1000):
  Q=[[F(a,100)for a in sorted(R.sample(range(200,10000),4))+sorted(R.sample(range(200,10000),4))]for i in range(m)]
  if generic(C,E,Q):break
 else:raise RuntimeError('guards')
 print('GENERIC',m,C,r,flush=True);U=3**(m+1)
 for e in range(10,46):
  d=F(1,1<<e);eta=d*d/100;P0,Ashift=old(C,E,Q,d,eta,U,False);P1,_=old(C,E,Q,d,eta,U,True);M0=table(P0);M1=table(P1)
  if 0 in M0.values()or M0!=M1:continue
  H=[pos(C,i,F(1,1+2*d),0)for i in range(m)];S=table(P1+H)
  if 0 in S.values():continue
  ok=True;W0=[]
  for b,I in F0.items():
   Z={i:pos(C,i,F(1,1+F(3,2)*d*3**k),0)for k,i in enumerate(I)};L=sorted(I);A=P0+[Z[i]for i in L];B=table(A);J=list(range(n))+[n+i for i in L]
   if any(s!=S[tuple(J[i]for i in T)]for T,s in B.items()):ok=False;break
   W0.append({'mask':b,'order':I,'labels':L,'new':[Z[i]for i in L]})
  if not ok:continue
  M=max(abs(v)for c in C for v in c);Dmin=min(abs(cross(C[i],C[j]))for i,j in E);err=(16*M*M*eta+2*M*M*eta*eta)*(1+U*d)**2/Dmin
  if err>=d:continue
  N=lcm(*(F(v).denominator for p in P0+P1+H+[p for r in W0 for p in r['new']]for v in p));cv=lambda X:[[int(v*N)for v in p]for p in X]
  z={'m':m,'edges':E,'centers':C,'parameters':[[str(a)for a in q]for q in Q],'delta':str(d),'eta':str(eta),'U':U,'anchor_shift':Ashift,'scale':N,'old0':cv(P0),'old1':cv(P1),'full_new':cv(H),'facets':[{'mask':r['mask'],'order':r['order'],'labels':r['labels'],'new':cv(r['new'])}for r in W0]}
  (P/f'case{m}.json').write_text(json.dumps(z,separators=(',',':'))+'\n');print('FOUND',m,'old',n,'delta exponent',e,'scale bits',N.bit_length(),flush=True);return
 raise RuntimeError('failed')
if __name__=='__main__':
 run(5,[(0,1),(1,2),(2,0),(2,3),(3,4),(4,2)])
 run(6,[(0,1),(1,2),(2,0),(1,3),(3,4),(4,5),(5,1),(2,4),(5,0)])

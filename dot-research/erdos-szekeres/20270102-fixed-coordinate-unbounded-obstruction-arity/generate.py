from pathlib import Path
from fractions import Fraction as F
from itertools import combinations,product
from random import Random
from math import lcm,atan2,ceil
import json
P=Path(__file__).resolve().parent
R=Random(614893)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,r):return tuple(r*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def per(a):return (-a[1],a[0])
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sg(x):return (x>0)-(x<0)
def anchors(C):return [sub(scale(C[i],2),C[(i+1)%len(C)])for i in range(len(C))]
def center_ok(C):
 m=len(C);A=anchors(C)
 if not all(cross(C[i],C[(i+1)%m])>0 for i in range(m)):return False
 if len(set(C))!=m or len(set(A))!=m:return False
 if any(cross(c,d)==0 or dot(c,sub(d,c))==0 or dot(d,sub(c,d))==0 for c,d in combinations(C,2)):return False
 if any(det(a,b,c)==0 for a,b,c in combinations(C,3)):return False
 if any(cross(c,a)==0 or dot(c,sub(a,c))==0 for c in C for a in A):return False
 if any(det(a,b,c)==0 for a,b in combinations(A,2)for c in C):return False
 if any(det(a,b,c)==0 for a,b,c in combinations(A,3)):return False
 if any(det(C[i],C[j],a)==0 for k,a in enumerate(A)for i,j in combinations(range(m),2)if {i,j}!={k,(k+1)%m}):return False
 return True
def get_centers(m):
 while True:
  C=sorted(set((R.randrange(-100,101),R.randrange(-100,101))for i in range(m)),key=lambda x:atan2(x[1],x[0]))
  if len(C)==m and center_ok(C):return C
def pos(C,i,s,t):return add(scale(C[i],s),scale(per(C[i]),t))
def limit(C,Q):
 m=len(C);X=anchors(C);G=[None]*m
 for i,q in enumerate(Q):
  X.extend(pos(C,i,s,0)for s in q[:4]);G.extend([(i,0)]*4)
  X.extend(pos(C,i,1,t)for t in q[4:]);G.extend([(i,1)]*4)
 return X,G
def generic(C,Q):
 m=len(C);X,G=limit(C,Q)
 if len(X)!=len(set(X)):return False
 for i,j in combinations(range(len(X)),2):
  if G[i] is not None and G[i]==G[j]:continue
  if any(det(X[i],X[j],c)==0 for c in C):return False
 for i,j,k in combinations(range(len(X)),3):
  if G[i] is not None and G[i]==G[j]==G[k]:continue
  if not det(X[i],X[j],X[k]):return False
 for j,p in enumerate(X):
  for a,b in combinations(range(m),2):
   if j<m and {a,b}=={j,(j+1)%m}:continue
   if not det(C[a],C[b],p):return False
 return True
def make_old(C,Q,d,eta,U,shift):
 m=len(C);s0=F(1,1+U*d);s1=F(1,1+d);A=anchors(C);K=[]
 for i in range(m):
  v=sub(C[(i+1)%m],C[i]);k=ceil(F(4*cross(C[i],C[(i+1)%m]),dot(v,v)))+1;K.append(k)
  if shift:A[i]=add(A[i],scale(per(v),k*d))
 for i,q in enumerate(Q):
  A.extend(pos(C,i,s,eta)for s in q[:2]);A.extend(pos(C,i,s,-eta)for s in q[2:4]);A.extend(pos(C,i,s0,t)for t in q[4:6]);A.extend(pos(C,i,s1,t)for t in q[6:])
 return A,K
def sign_table(X):return {W:sg(det(*(X[i]for i in W)))for W in combinations(range(len(X)),3)}
def run(m):
 C=get_centers(m)
 for r in range(1000):
  Q=[[F(a,100)for a in sorted(R.sample(range(200,10000),4))+sorted(R.sample(range(200,10000),4))]for i in range(m)]
  if generic(C,Q):break
 else:raise RuntimeError('generic guards')
 print('GENERIC',m,C,'attempts',r,flush=True)
 U=3**m;n=9*m
 for e in range(10,45):
  d=F(1,1<<e);eta=d*d/100;P0,K=make_old(C,Q,d,eta,U,False);P1,_=make_old(C,Q,d,eta,U,True);s0=sign_table(P0);s1=sign_table(P1)
  if 0 in s0.values()or s0!=s1:continue
  H=[pos(C,i,F(1,1+2*d),0)for i in range(m)];A=sign_table(P1+H)
  if 0 in A.values():continue
  ok=True;W0=[]
  for j in range(m):
   I=[(j+i+1)%m for i in range(m-1)];Z={i:pos(C,i,F(1,1+F(3,2)*d*3**k),0)for k,i in enumerate(I)};L=sorted(I);X=P0+[Z[i]for i in L];B=sign_table(X);J=list(range(n))+[n+i for i in L]
   if any(s!=A[tuple(J[i]for i in T)]for T,s in B.items()):ok=False;break
   W0.append({'deleted':j,'labels':L,'new':tuple(Z[i]for i in L)})
  if not ok:continue
  M=lcm(*(F(v).denominator for p in P0+P1+H+[p for r in W0 for p in r['new']]for v in p));cv=lambda X:[[int(v*M)for v in p]for p in X]
  Z={'m':m,'centers':C,'parameters':[[str(a)for a in q]for q in Q],'delta':str(d),'eta':str(eta),'U':U,'anchor_shift':K,'scale':M,'old0':cv(P0),'old1':cv(P1),'full_new':cv(H),'proper_witnesses':[{'deleted':r['deleted'],'labels':r['labels'],'new':cv(r['new'])}for r in W0]}
  (P/f'case{m}.json').write_text(json.dumps(Z,separators=(',',':'))+'\n');print('FOUND',m,'e',e,'old',n,'bitlength',M.bit_length(),flush=True);return
 raise RuntimeError('failed small delta')
if __name__=='__main__':
 for m in (3,4,5):run(m)

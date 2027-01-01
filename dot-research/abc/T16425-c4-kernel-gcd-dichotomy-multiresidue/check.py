from fractions import Fraction as Q
from itertools import product,combinations
from math import prod,gcd,lcm,isqrt,ceil,floor
from random import Random
import json

def xgcd(a,b):
 if b==0:return (a,1,0)
 g,x,y=xgcd(b,a%b);return g,y,x-(a//b)*y
def bezout(S):
 z=[];g=0
 for s in S:
  gg,a,b=xgcd(g,s)
  z=[a*v for v in z]+[b];g=gg
 assert g==1 and sum(s*x for s,x in zip(S,z))==1
 return sum(abs(x)for x in z)
def adj(I):
 E=sum(i+1 in I for i in I)
 runs=[]
 for i in sorted(I):
  if not runs or i!=runs[-1][-1]+1:runs.append([i])
  else:runs[-1].append(i)
 alpha=sum((len(r)+1)//2 for r in runs)
 return E,alpha,len(I)-alpha
def pts(origin,G):
 x=[origin]
 for a in G:x.append(x[-1]+a)
 return x
def av(X,i,S,w):return sum(v*X[i+s]for s,v in zip(S,w))
def cell():
 rng=Random(96315);stocks=windows=assertions=0
 for d in range(2,5):
  for k in range(7,13):
   for h in range(30):
    S=[0,2,3]if h%2 else [0,2,5];L=bezout(S);lam=Q(L,L+1);F=lam**d+(1-lam)**d;w=[Q(2,7),Q(1,7),Q(4,7)]
    A=[];T=[];V=[];BS=[]
    for j in range(d):
     I={i for i in range(k-max(S)-1)if rng.randrange(3)>0}
     if not I:I={0}
     B={i+s for i in I for s in S}
     E,a,t=adj(I);assert len(I.symmetric_difference({i+1 for i in I}))==2*(len(I)-E)
     assert len(I)-E<=L*(len(B)-len(I)) and a<=lam*len(B)
     G=[Q(rng.randrange(1,4))if i in B else Q(rng.randrange(5,20))for i in range(k-1)]
     X=pts(Q(0),G);V.append([(av(X,i,S,w),av(X,i+1,S,w))for i in sorted(I)]);A.append(a);T.append(t);BS.append(len(B))
    W=sorted((sum(r for l,r in pair),sum(l for l,r in pair))for pair in product(*V))
    P=0;prev=None
    for r,l in W:
     if prev is None or l>=prev:P+=1;prev=r
    assert P<=prod(A)+prod(T)<=F*prod(BS)
    stocks+=1;windows+=len(W);assertions+=4*d+1
 return dict(actual_cell_stocks=stocks,actual_windows=windows,assertions=assertions)
def patt(S,h,I):
 B={ (i+s)%h for i in I for s in S}
 assert 0 in I and 0 in B
 free=[]
 for a,b in zip(I,I[1:]+[h]):
  t=next((j for j in range(a,b)if j%h not in B),None);assert t is not None
  free.append(t)
 assert len(free)==len(I);return B,free
def patterns():
 n=0
 for m in range(2,201):
  h=2*m+1;S=[0,2,h];I=list(range(0,2*m,2));B,F=patt(S,h,I)
  assert len(B)==m+1 and len(I)==m and Q(len(B),len(I))==1+Q(1,m)
  assert gcd(2,h)==1
  L=m+1;lam=Q(L,L+1)
  for d in range(2,7):assert (lam**d+(1-lam)**d)*(Q(m+1,m)**d)>1
  n+=1
 return n
def groups():
 n=0;endpoints=0;stocks=[]
 for h,S,I,w0 in [(5,[0,2,5],[0,2],[2,3,4]),(7,[0,2,7],[0,2,4],[2,7,5]),(10,[0,2,4,5],[0,2,5],[3,1,8,2]),(10,[0,2,3,4,5,6],[0,2],[1,2,3,4,5,6])]:
  B,F=patt(S,h,I);w=[Q(a,sum(w0))for a in w0]
  for ell in (2,3,5):
   u=max(S)//h;N=h*(ell+u+1);chosen=[j*h+a for j in range(ell)for a in I]
   free=[next(t for t in range(i,j)if t%h not in B)for i,j in zip(chosen,chosen[1:])]
   M=[[Q(0)for v in free]for t in free];pos={v:i for i,v in enumerate(free)}
   for j,(i1,i2)in enumerate(zip(chosen,chosen[1:])):
    for a in range(i1,i2):
     for s,v in zip(S,w):
      if a+s in pos:M[j][pos[a+s]]+=v
    assert M[j][j]>=w[0] and all(M[j][i]==0 for i in range(j))
   G=[Q(1,3)if i%h in B else Q(10**50)for i in range(N)]
   X=pts(Q(0),G);Y=[av(X,i,S,w)for i in chosen]
   target=[Q(17*(floor(q/17)+1))for q in Y];D=[target[j+1]-target[j]-(Y[j+1]-Y[j])for j in range(len(free))]
   ch=[Q(0)]*len(free)
   for j in range(len(free)-1,-1,-1):ch[j]=(D[j]-sum(M[j][k]*ch[k]for k in range(j+1,len(free))))/M[j][j]
   for p,v in zip(free,ch):G[p]+=v
   X=pts(Q(0),G);shift=target[0]-av(X,chosen[0],S,w);X=[x+shift for x in X]
   for i,v in zip(chosen,target):assert av(X,i,S,w)==v and av(X,i+1,S,w)-v==Q(1,3);endpoints+=2
   assert all(a==Q(1,3)if j%h in B else a>Q(1,3)for j,a in enumerate(G))
   n+=1
   stocks.append(dict(h=h,S=S,I=I,ell=ell,actual_guards=len(chosen),narrow_original_gaps=sum(g==Q(1,3)for g in G)))
 return dict(groups=n,endpoint_checks=endpoints,records=stocks)
if __name__=='__main__':print(json.dumps(dict(cell=cell(),gcd_one_patterns=patterns(),groups=groups()),sort_keys=True))

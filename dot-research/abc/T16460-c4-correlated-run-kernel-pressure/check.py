from fractions import Fraction as Q
from itertools import combinations,product
from math import prod,lcm,gcd,isqrt,ceil,floor
import json

def prime(n):return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def pr(n):
 while True:
  if prime(n):yield n
  n+=1
def crt(a,m,b,n):
 assert gcd(m,n)==1
 return (a+m*((b-a)*pow(m,-1,n)%n))%(m*n),m*n
def coords(origin,g):
 x=[origin]
 for v in g:x.append(x[-1]+v)
 return x
def av(x,i,S,w):return sum(v*x[i+s]for s,v in zip(S,w))

def bank(d,r,S,w0,h,A,ell,m0,groups,L,m):
 w=[Q(v,sum(w0))for v in w0];u=(max(S)+ell-1)//h+1
 B0={(a+j+s)%h for a in A for j in range(ell)for s in S}
 I0=[g*h+a for g in range(m0)for a in A];free=[]
 for a,b in zip(I0,I0[1:]):free.append(next(j for j in range(a,b)if j%h not in B0))
 assert all(any(i%h not in B0 for i in range(a,b))for a,b in zip(A,A[1:]+[h]))
 p=len(I0);N0=len(B0)*(m0+u+1);L0=h*(m0+u+1);P0=L0-N0
 M=[[Q(0)]*len(free)for _ in free];where={t:i for i,t in enumerate(free)}
 for j,(a,b)in enumerate(zip(I0,I0[1:])):
  for z in range(a,b):
   for t,v in zip(S,w):
    if z+t in where:M[j][where[z+t]]+=v
  assert M[j][j]>=w[0] and all(M[j][i]==0 for i in range(j))
 J=list(combinations(range(r),d));P={I:p0 for I,p0 in zip(J,pr(5))}
 BJ={I:p0 for I,p0 in zip(J,pr(max(P.values())+1))}
 AP=[lcm(*(P[I]for I in J if i in I))for i in range(r)]
 AB=[lcm(*(P[I]*BJ[I]for I in J if i in I))for i in range(r)]
 H=[AP[i]*prod(BJ[I]for I in J if i in I)for i in range(r)]
 delta=[Q(i+1,ell*(r*d+1))for i in range(r)]
 assert all(ell*sum(delta[i]for i in I)<P[I]for I in J)
 s=[p*g for g in groups];T=[];X=[];ix=[];Y=[];checks=0;gaps=0
 for i in range(r):
  N=groups[i]*N0;B=L-N;ex=B-groups[i]*P0;assert ex>=groups[i]
  ext=[ex//groups[i]+(j<ex%groups[i])for j in range(groups[i])]
  t=AB[i]*ceil(Q(10**45*L*(H[i]+sum(T)+1),AB[i]));T.append(t);G=(t-N*delta[i])/B
  base=Q(0);blocks=[];targetall=[]
  for g in range(groups[i]):
   orig=[delta[i]if j%h in B0 else G for j in range(L0)];x=coords(base,orig)
   YY=[av(x,j,S,w)for j in I0];tar=[]
   for j,v in enumerate(YY):
    phase=g*p+j;z,K=0,AP[i]
    for I in J:
     if i in I:z,K=crt(z,K,phase*prod(s[t0]for t0 in I if t0<i)%BJ[I],BJ[I])
    assert K==H[i]
    a=z+floor((v-z)/K+Q(1,2))*K;assert a%AP[i]==0 and abs(a-v)<=Q(K,2)
    tar.append(Q(a));checks+=2
   D=[tar[j+1]-tar[j]-(YY[j+1]-YY[j])for j in range(len(free))]
   ch=[Q(0)]*len(free)
   for j in range(len(free)-1,-1,-1):ch[j]=(D[j]-sum(M[j][l]*ch[l]for l in range(j+1,len(free))))/M[j][j]
   v=list(orig)
   for j,a in zip(free,ch):v[j]+=a
   xx=coords(base,v);shift=tar[0]-av(xx,I0[0],S,w);xx=[a+shift for a in xx]
   assert all(a0==delta[i]if j%h in B0 else a0>delta[i]for j,a0 in enumerate(v))
   for j,a in enumerate(I0):
    for u0 in range(ell):
     assert av(xx,a+u0,S,w)==tar[j]+u0*delta[i]
     assert av(xx,a+u0+1,S,w)-av(xx,a+u0,S,w)==delta[i];checks+=2
   blocks.append(xx);targetall.extend(tar);base=x[-1]+ext[g]*G
  assert base==t
  x=[blocks[0][0]];ind=[]
  for g,xx in enumerate(blocks):
   assert x[-1]==xx[0];ind.extend(len(x)-1+j for j in I0);x.extend(xx[1:])
   end=blocks[g+1][0]if g+1<len(blocks)else blocks[0][0]+t
   a=(end-x[-1])/ext[g];assert a>delta[i]
   for j in range(ext[g]):x.append(x[-1]+a)
  assert len(x)==L+1 and x[-1]-x[0]==t
  Gs=[b-a for a,b in zip(x,x[1:])];assert min(Gs)==delta[i] and sum(z==delta[i]for z in Gs)==N
  gaps+=len(Gs)
  full=list(x)
  for z in range(1,m):full.extend(a+z*t for a in x[1:])
  ids=[z*L+j for z in range(m)for j in ind];X.append(full);ix.append(ids);Y.append(targetall)
  for z in range(m):
   for j,idx in enumerate(ind):
    for a in range(ell):
     assert av(full,z*L+idx+a,S,w)==z*t+targetall[j]+a*delta[i];checks+=1
 windows=0;run_count=0
 for I in J:
  table={}
  for phase in product(*(range(s[i])for i in I)):
   z=sum(p0*prod(s[h0]for h0 in I if h0<i)for i,p0 in zip(I,phase))%BJ[I];table.setdefault(z,phase)
  assert len(table)==min(prod(s[i]for i in I),BJ[I])
  W=[]
  for ph,zs in product(table.values(),product(range(m),repeat=d)):
   base=sum(av(X[i],ix[i][z*s[i]+ph0],S,w)for i,z,ph0 in zip(I,zs,ph));assert base.denominator==1 and base.numerator%P[I]==0
   run_count+=1
   for j in range(ell):
    a=sum(av(X[i],ix[i][z*s[i]+ph0]+j,S,w)for i,z,ph0 in zip(I,zs,ph))
    b=sum(av(X[i],ix[i][z*s[i]+ph0]+j+1,S,w)for i,z,ph0 in zip(I,zs,ph))
    assert a==base+j*sum(delta[i]for i in I) and b-a==sum(delta[i]for i in I)
    W.append((a,b))
  W.sort();assert all(a[1]<=b[0]for a,b in zip(W,W[1:]));windows+=len(W)
 return dict(d=d,S=S,h=h,A=A,ell=ell,m0=m0,required_residue_count=len(B0),run_count=run_count,actual_windows=windows,endpoint_checks=checks,gap_checks=gaps)

if __name__=='__main__':
 z=[bank(2,4,[0,1,2,3,4],[1,3,5,7,2],9,[0],4,2,[2,1,1,1],100,2),bank(3,4,[0,2,7],[1,4,2],12,[0],2,3,[2,1,1,1],150,2),bank(2,4,[0,1],[2,7],9,[0,4],2,2,[2,1,1,1],100,3)]
 print(json.dumps(dict(cases=z,actual_windows=sum(c['actual_windows']for c in z),endpoint_checks=sum(c['endpoint_checks']for c in z),gap_checks=sum(c['gap_checks']for c in z)),sort_keys=True))

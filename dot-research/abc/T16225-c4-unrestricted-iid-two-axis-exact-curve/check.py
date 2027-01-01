from fractions import Fraction as Q
from itertools import product
import random,json

def physical():
 rng=random.Random(311840);n=windows=retained=assertions=0;positive=0;rowpairs=0;all_rows=0
 for k in range(3,15):
  for h in range(180):
   A=Q(rng.randrange(4,100));C=A/k;m=k-1
   e=Q(rng.randrange(1,5),10)
   ds=[Q(rng.randrange(1,20),rng.randrange(1,12))*Q(2)**rng.randrange(-14,15)for j in range(2)]
   ds.sort(reverse=True);D,Y=ds
   G=[];X=[]
   for j in range(2):
    a=[ds[j]]+[ds[j]*(1+(A-1)*Q(rng.randrange(21),20))for _ in range(m-1)]
    rng.shuffle(a);G.append(a)
    z=[Q(0)]
    for v in a:z.append(z[-1]+v)
    X.append(z)
   b=1-X[0][-1]/(A*D*k);c=1-X[1][-1]/(A*Y*k)
   V=sorted((X[0][i+1]+X[1][j+1],X[0][i]+X[1][j],i,j)for i,j in product(range(m),repeat=2))
   W=[];prev=None
   for r,l,i,j in V:
    if prev is None or l>=prev:W.append((l,r,i,j));prev=r
   P=len(W);W2=[(l,r,i,j)for l,r,i,j in W if G[0][i]<e*A*D]
   assert Q(P,k*k)<=C*(1-min(b,c))
   assert P-len(W2)<=2*k/e
   assert len(W2)<=P;assertions+=3;windows+=len(V);n+=1
   if not W2:continue
   U=len(set(i for l,r,i,j in W2));z=Q(U,k);p=Q(len(W2),k*k);theta=Q(len(W2),U*k)
   T=sum(G[1][j]/(A*Y)for l,r,i,j in W2)/(U*k)
   a=A*Y/D;mu=1-c
   assert z<=b/(1-e) and theta<=Q(1,2)
   assert 0<=T<=theta and T>=theta-c
   assert theta+a*T<=a*mu+C*e
   assert p+a*z*T<=C*(1-b)+C*(Y/D)*(1-c)
   assertions+=6;retained+=len(W2);positive+=1;all_rows+=U
   if theta>C*e:
    assert 0<=T<mu
    cap=C*(1-b)+C*(Y/D)
    assert p<=cap*(1-T/mu)+C*e
    assert p<=C*(1-b)*(1-max(theta-c,0)/mu)+C*(Y/D)+C*e
    assertions+=3;rowpairs+=1
 return dict(stocks=n,actual_windows=windows,retained_actual_windows=retained,positive_retained_stocks=positive,nontrivial_row_tradeoffs=rowpairs,occupied_fixed_rows=all_rows,assertions=assertions)

def targeted():
 rng=random.Random(116714);n=windows=retained=assertions=nontrivial=0
 for k in (24,36,50,72):
  for C in (Q(1,8),Q(1,4),Q(2,5)):
   for h in range(12):
    A=C*k;e=Q(2,A);m=k-1;D=Q(1);Y=Q(rng.randrange(1,10),3)/A
    if Y>D:Y=D/2
    ds=[D,Y];G=[];X=[]
    for j in range(2):
     a=[ds[j]]
     for i in range(1,m):
      r=Q(1)if i%2==0 else 1+(A-1)*Q(rng.randrange(1,11),10)
      if j==1 and i%5==1:r=1+(A-1)*Q(rng.randrange(1,6),10)
      a.append(ds[j]*r)
     rng.shuffle(a);G.append(a);x=[Q(0)]
     for v in a:x.append(x[-1]+v)
     X.append(x)
    b=1-X[0][-1]/(A*D*k);c=1-X[1][-1]/(A*Y*k)
    V=sorted((X[0][i+1]+X[1][j+1],X[0][i]+X[1][j],i,j)for i,j in product(range(m),repeat=2))
    W=[];prev=None
    for r,l,i,j in V:
     if prev is None or l>=prev:W.append((l,r,i,j));prev=r
    W2=[(l,r,i,j)for l,r,i,j in W if G[0][i]<e*A*D];n+=1;windows+=len(V)
    if not W2:continue
    U=len(set(i for l,r,i,j in W2));z=Q(U,k);p=Q(len(W2),k*k);theta=Q(len(W2),U*k)
    T=sum(G[1][j]/(A*Y)for l,r,i,j in W2)/(U*k);a=A*Y/D;mu=1-c
    assert theta<=Q(1,2) and z<=b/(1-e)
    assert theta-c<=T<=theta and theta+a*T<=a*mu+C*e
    assert p+a*z*T<=C*(1-b)+C*Y/D*(1-c)
    retained+=len(W2);assertions+=5
    if theta>C*e:
     assert T<mu
     assert p<=C*(1-b)*(1-max(theta-c,0)/mu)+C*Y/D+C*e
     assertions+=2;nontrivial+=1
 return dict(actual_subcritical_stocks=n,actual_windows=windows,retained_windows=retained,nontrivial_slice_tradeoffs=nontrivial,assertions=assertions)

def algebra():
 n=0;lo=0;mix=0
 for j in range(1,50):
  x=Q(j,100);C=x*x/(1-x)
  v=[Q(i,50)*x for i in range(51)];h=[x+Q(i,50)*(1-x)for i in range(51)]
  for b in v:
   for c in v+h:
    t=x-b;s=c-x
    den=b*(1-c)*(1-x)+x*x*(1-b);N=b*x*x*(1-b);F=N/den
    assert (x*x+x*b*s)*den-N==x*(t+b*s)*(x*t-b*(1-x)*s)
    assert F>=0;n+=2
    if c<=x:
     KL=x*min(b*(x-c),c*(x-b))
     assert max(min(b*c,C*(1-min(b,c))),F)<=x*x-KL;lo+=1
    else:
     G=min(C*(x-b),x*b*(c-x))
     assert max(min(b*c,C*(1-b)),min(F,C*(1-b)))<=x*x+G;mix+=1
 return dict(factor_and_sign_controls=n,low_low_bounds=lo,mixed_bounds=mix)
def tails():
 rng=random.Random(19212);n=0
 for j in range(600):
  x=Q(rng.randrange(1,50),100);C=x*x/(1-x)
  B=[Q(rng.randrange(101),100)for _ in range(rng.randrange(3,14))]
  # include endpoints and exact x in some laws
  if j%5==0:B.extend([Q(0),x,Q(1)])
  W=[rng.randrange(1,30)for b in B];p=[Q(w,sum(W))for w in W]
  L=[i for i,b in enumerate(B)if b<=x];H=[i for i,b in enumerate(B)if b>x]
  def KL(i,j):return x*min(B[i]*(x-B[j]),B[j]*(x-B[i]))
  def KH(i,j):return C*(min(B[i],B[j])-x)
  def G(i,j):return min(C*(x-B[i]),x*B[i]*(B[j]-x))
  r={i:x*B[i]/C for i in L if B[i]>0}
  U={i:C*(x-B[i])/r[i]for i in r}
  V={i:C*(B[i]-x)for i in H}
  DL=sum(p[i]*p[j]*KL(i,j)for i in L for j in L)
  DH=sum(p[i]*p[j]*KH(i,j)for i in H for j in H)
  gain=sum(p[i]*p[j]*G(i,j)for i in L for j in H)
  DL2=sum(p[i]*p[j]*r[i]*r[j]*min(U[i],U[j])for i in r for j in r)
  DH2=sum(p[i]*p[j]*min(V[i],V[j])for i in H for j in H)
  gain2=sum(p[i]*p[j]*r[i]*min(U[i],V[j])for i in r for j in H)
  assert DL==DL2 and DH==DH2 and gain==gain2
  # Integrate literal step functions independently of pair-sum formula.
  z=sorted(set([Q(0)]+list(U.values())+list(V.values())));a=b=c=Q(0)
  for q,t in zip(z,z[1:]):
   w=(q+t)/2
   f=sum(p[i]*r[i]for i in r if U[i]>w);g=sum(p[i]for i in H if V[i]>w)
   a+=(t-q)*f*f;b+=(t-q)*g*g;c+=(t-q)*f*g
  assert (a,b,c)==(DL,DH,gain)
  assert gain**2<=DL*DH and x*x-DL-DH+2*gain<=x*x;n+=6
 return dict(probability_laws=600,exact_weighted_tail_checks=n)
if __name__=='__main__':print(json.dumps(dict(physical=physical(),targeted=targeted(),algebra=algebra(),tails=tails()),sort_keys=True))

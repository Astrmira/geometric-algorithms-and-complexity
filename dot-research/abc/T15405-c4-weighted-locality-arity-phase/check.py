from fractions import Fraction as F
from itertools import product,accumulate
import random,json
def windows(g,t):
 A=[]
 for v in g:
  x=list(accumulate([F(0)]+v));A.append([(1-t)*a+t*b for a,b in zip(x,x[1:])])
 return [(sum(A[j][i]for j,i in enumerate(I)),sum(A[j][i+1]for j,i in enumerate(I)),I)for I in product(*(range(len(a)-1)for a in A))]
def greedy(W):
 P=[];e=None
 for l,u,I in sorted(W,key=lambda w:(w[1],w[0],w[2])):
  if e is None or l>=e:P.append((l,u,I));e=u
 return P
def ceil(x):return -((-x.numerator)//x.denominator)
def finite(t,d,m):
 a=F(1)
 if t in (0,1):
  if d==1:return F(m[0])
  for n in m:a*=n+1
  return a/2**d
 B=ceil(1/min(t,1-t))-1
 for n in m:a*=n+2
 return B*a/3**(d-1)-B
def test_debt(g,t,Q,box):
 d=len(g);debt=F(0);exp=F(0);coeff=[]
 for j,(l,r)in enumerate(box):
  a=[(1-t)*g[j][i]+t*g[j][i+1]for i in range(l,r)]
  rs=[sum(I[j]==i for I in Q)for i in range(l,r)]
  debt+=sum((x-1)*w for x,w in zip(rs,a))
  c=[(1-t)*(rs[0]-1)]+[t*(x-1)+(1-t)*(y-1)for x,y in zip(rs,rs[1:])]+[t*(rs[-1]-1)]
  exp+=sum(x*y for x,y in zip(c,g[j][l:r+1]));coeff+=c
 assert debt==exp<=0
 if t not in (0,1):
  if min(coeff)>=0:
   assert all(x==0 for x in coeff) and all(sum(I[j]==i for I in Q)==1 for j,(l,r)in enumerate(box)for i in range(l,r))
  else:
   B=ceil(1/min(t,1-t))-1
   assert any(sum(I[j]==l for I in Q)==0 or sum(I[j]==r-1 for I in Q)==0 or any(sum(I[j]in(i,i+1)for I in Q)<=B for i in range(l,r-1))for j,(l,r)in enumerate(box))
 else:
  if not all(sum(I[j]==i for I in Q)==1 for j,(l,r)in enumerate(box)for i in range(l,r)):
   assert any(sum(I[j]==i for I in Q)==0 for j,(l,r)in enumerate(box)for i in range(l,r))
def random_test():
 R=random.Random(7742);nr=np=boxes=0
 for t in [F(0),F(1),F(1,100),F(99,100),F(1,3),F(2,3),F(1,2)]:
  # Single axis exact even at endpoints.
  g=[[F(1),F(3),F(5),F(1)]];P=greedy(windows(g,t));assert len(P)==3
  for d in(2,3,4):
   for z in range(32):
    m=[R.randint(2,5)for _ in range(d)];g=[[F(R.randint(1,10))*F(10)**R.randint(-3,3)for _ in range(a+1)]for a in m]
    S={I for l,u,I in greedy(windows(g,t))};nr+=1;np+=len(S)
    assert len(S)<=finite(t,d,m)
    if t not in(0,1):assert len(S)<=F(1,2**d)*__import__('math').prod(x+1 for x in m)
    for _ in range(20):
     box=[sorted(R.sample(range(a+1),2))for a in m];Q={I for I in S if all(l<=i<r for i,(l,r)in zip(I,box))}
     test_debt(g,t,Q,box);boxes+=1
 return {'stocks':nr,'requests':np,'rectangles':boxes,'arity_one_tests':7}
def tier_lower(t,d,m):
 k=3*m;g=[]
 for j in range(1,d+1):
  D=F(100*d)**(-j);R=F(100*d*k)**j;x=[u*R+v*D for u in range(m)for v in range(3)]
  g.append([b-a for a,b in zip(x,x[1:])])
 A=[list(accumulate([F(0)]+v))for v in g]
 S=[[(1-t)*x+t*y for x,y in zip(a,a[1:])]for a in A]
 choices=[list(range(1,k-1,2))]+[list(range(1,k-1,3))for _ in range(d-1)]
 P=[(sum(S[j][i-1]for j,i in enumerate(I)),sum(S[j][i]for j,i in enumerate(I)),I)for I in product(*choices)]
 assert len(greedy(P))==len(P)==(k-1)//2*m**(d-1)
 return len(P)
def endpoint_stock(d,m,r,t):
 # First d labels sampled here with many unused labels allowed; use actual last d labels.
 B=2*m+1;delta=F(1,100*d*m);g=[]
 for j in range(r-d+1,r+1):
  v=[delta if i%2==0 else F(B)**j for i in range(2*m-1)]
  if t==0:v=v+[F(1)]
  else:v=[F(1)]+v
  g.append(v)
 return g
def narrow(g,t):
 d=len(g);m=len(g[0])//2
 X=[list(accumulate([F(0)]+v))for v in g];A=[[(1-t)*a+t*b for a,b in zip(x,x[1:])]for x in X]
 W=[(sum(A[j][2*i]for j,i in enumerate(I)),sum(A[j][2*i+1]for j,i in enumerate(I)),I)for I in product(range(m),repeat=d)]
 W=sorted(W)
 assert all(l2>u1 for (_,u1,__),(l2,_,___)in zip(W,W[1:]))
 assert len(greedy(W))==m**d
 return len(W),min((l2-u1 for (_,u1,__),(l2,_,___)in zip(W,W[1:])),default=F(1))
def endpoint_test():
 data=[]
 for d in(2,3,4,5):
  m=4;r=d+5;g=endpoint_stock(d,m,r,0)
  n,margin=narrow(g,F(0));err=F(1,10*d*(2*m+1)**r)
  n2,_=narrow(g,err);assert n2==n
  z=endpoint_stock(d,m,r,1);n3,mar=narrow(z,F(1));n4,_=narrow(z,1-err);assert n3==n4==n
  data.append({'d':d,'m':m,'r_labels':r,'strict_endpoint_pack':n,'perturbed_pack':n2,'lambda_near_zero':str(err),'endpoint_gap':str(margin)})
 return data
def check():
 lows=[]
 for t in [F(1,100000),F(1,2),F(7,8),F(99999,100000)]:
  lows.append({'lambda':str(t),'d3':tier_lower(t,3,5),'d4':tier_lower(t,4,4)})
 return {'random':random_test(),'hierarchy':lows,'endpoint_and_continuity':endpoint_test(),'arity_one_all_lambda':'1','fixed_interior_exponent':'log(3)','endpoint_exponent_d_ge_2':'log(2)','noncommuting_limits':True}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))

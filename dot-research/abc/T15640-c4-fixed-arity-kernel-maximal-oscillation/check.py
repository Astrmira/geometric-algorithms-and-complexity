from fractions import Fraction as F
from itertools import product
from math import prod,ceil
import random,json

def xfrom(g):
 x=[F(0)]
 for z in g:x.append(x[-1]+z)
 return x
def guards(x,S,weights,q=None):
 q=max(S)+1 if q is None else q
 y=[sum(w*x[i+s]for w,s in zip(weights,S))for i in range(len(x)-q+1)]
 V=list(zip(y,y[1:]));assert all(a<b for a,b in V);return V
def packing(V):
 E=[]
 for a in product(*(range(len(v))for v in V)):
  L=sum(v[i][0]for v,i in zip(V,a));R=sum(v[i][1]for v,i in zip(V,a))
  E.append((L,R,a))
 E.sort(key=lambda x:x[1]);P=[];end=None
 for L,R,a in E:
  if end is None or L>=end:P.append(a);end=R
 return P
def finite_uniform():
 rng=random.Random(918230);boxes=requests=neg=clipped=full=matching=0
 for p,d in product((2,3,4,6,8),(2,3,4)):
  for repeat in range(28):
   S=list(range(p));w=[F(1,p)]*p;V=[]
   for j in range(d):
    m=rng.randrange(2,8);gs=[F(rng.randrange(1,60),rng.randrange(1,6))for _ in range(m+p-1)]
    V.append(guards(xfrom(gs),S,w))
   for trial in range(7):
    if trial==0:B=V
    else:
     B=[]
     for v in V:
      n=len(v);a=rng.randrange(n-1);b=rng.randrange(a+2,n+1);B.append(v[a:b])
    P=packing(B);n=[len(v)for v in B];boxes+=1;requests+=len(P)
    assert len(P)<=F(prod(t+p for t in n),(p+1)**(d-1))-(p-1)
    R=[[sum(a[j]==i for a in P)for i in range(n[j])]for j in range(d)]
    debt=sum((r-1)*(b-a)for A,v in zip(R,B)for r,(a,b)in zip(A,v));assert debt<=0
    witness=[]
    for j,r in enumerate(R):
     for t in range(len(r)+p-1):
      i0=max(0,t-p+1);i1=min(t+1,len(r));T=r[i0:i1];ell=len(T);assert ell
      if sum(T)<ell:
       witness.append((j,i0,i1,ell))
       assert sum(T)<=ell-1
       if i0 and i1<len(r):assert ell==p
    if witness:
     neg+=1;j,u,v,l=witness[0]
     if l<p:clipped+=1
     else:full+=1
    else:
     assert all(x==1 for r in R for x in r)
     matching+=1
 assert clipped and full
 return dict(contiguous_boxes=boxes,packed_requests=requests,negative_sep_boxes=neg,clipped_witnesses=clipped,full_witnesses=full,matching_boxes=matching)

def support(p,M):
 return tuple(range(p))+tuple(range(p+1,p+2*M,2))
def symbols():
 tests=0
 for p in range(2,21):
  for M in range(1,33):
   S=support(p,M);q=p+2*M
   W=[any((i+s)%q==0 for s in S)for i in range(q)]
   assert W.count(False)==M
   r=sum(W[i-1]and not W[i]for i in range(q))
   assert r==M
   tests+=1
 # Explicit near maximal jumps at each d.
 examples=[]
 for d in range(2,9):
  xi=F(1,2**d*100);p=2
  while F(1,(p+1)**(d-1))>=xi:p+=1
  M=p
  while F(1,2)*F(M,p+2*M)**(d-1)<=F(1,2**d)-xi:M*=2
  assert F(1,(p+1)**(d-1))<xi and F(1,2)*F(M,p+2*M)**(d-1)>F(1,2**d)-xi
  examples.append(dict(d=d,p=p,M=M,xi=str(xi),zero_upper=str(F(1,(p+1)**(d-1))),positive_lower=str(F(1,2)*F(M,p+2*M)**(d-1))))
 return tests,examples

def physical():
 banks=windows=narrow=zero_checks=0
 for p,M,d,k in [(2,2,2,19),(3,3,3,24),(3,4,4,29),(4,5,3,35),(2,5,4,32)]:
  S=support(p,M);q=p+2*M
  for eps in (F(1,2),F(1,1000000),F(1,10**12)):
   ws=[(1-eps)/p]*p+[eps/M]*M;mu=min(ws)
   base=ceil(F(100*d*k,1)/mu)+1
   V=[]
   for j in range(d):
    delta=F(1,(100*d)**(j+1));R=F(base**(j+1));gs=[R if i%q==0 else delta for i in range(k-1)]
    x=xfrom(gs);W=guards(x,S,ws)
    # Zero declared span is exactly truncating the corresponding reduced stock.
    W0=guards(x,tuple(range(p)),[F(1,p)]*p,q)
    Wshort=guards(x[:k-q+p],tuple(range(p)),[F(1,p)]*p)
    assert W0==Wshort;zero_checks+=len(W0)
    n=[not any((i+s)%q==0 for s in S)for i in range(k-q)]
    if j==0:inds=list(range(0,len(W),2))
    else:
     inds=[i for i in range(1,len(W))if n[i] and not n[i-1]]
     assert all(W[i][1]-W[i][0]==delta for i in inds)
     if len(inds)>1:assert all(W[b][0]-W[a][0]>=mu*R for a,b in zip(inds,inds[1:]))
     narrow+=len(inds)
    assert inds
    V.append([W[i]for i in inds])
   E=[(sum(a for a,b in A),sum(b for a,b in A))for A in product(*V)]
   E.sort();assert all(a<b for a,b in E)and all(E[i][1]<E[i+1][0]for i in range(len(E)-1))
   windows+=len(E);banks+=1
 return dict(physical_banks=banks,strictly_disjoint_sum_windows=windows,exact_narrow_intervals=narrow,zero_padding_guard_identities=zero_checks)

def topology():
 examples=[];dust=act=moment=0
 for w in ([F(1)],[F(1,3),F(2,3)],[F(0),F(1,5),F(0),F(4,5)],[F(1,7),F(0),F(2,7),F(0),F(4,7)]):
  p=len(w);assert sum(w)==1 and w[-1]>0
  S0=tuple(i for i,a in enumerate(w)if a>0)
  for M in (p,3*p,20*p):
   S1=tuple(range(p+1,p+2*M,2));S=S0+S1;q=p+2*M
   V=[any((i+s)%q==0 for s in S)for i in range(q)]
   assert sum(V[i-1]and not V[i]for i in range(q))>=M
   for eps in (F(1,30),F(1,10**12)):
    full=[(1-eps)*w[i]if i<p else eps/M if i in S1 else F(0)for i in range(q)]
    assert sum(full)==1 and sum(abs(a-(w[i]if i<p else 0))for i,a in enumerate(full))==2*eps
    act+=1
  for N in (p+1,2*p+3,10*p+11,200):
   if N<=p:continue
   for eps in (F(1,7),F(1,21),F(1,300)):
    v=[(1-eps)*(w[i]if i<p else 0)+eps/N for i in range(N)]
    assert all(t>0 for t in v) and sum(v)==1 and min(v)==eps/N
    assert sum(abs(t-(w[i]if i<p else 0))for i,t in enumerate(v))<=2*eps
    B=ceil(1/min(v))-1
    for d in range(3,9):
     assert F(B,(N+1)**(d-1))<=F(N,(N+1)**(d-1))/eps
     dust+=1
  # Rational exponent examples use dyadic N so all powers below remain integral.
  for d in range(3,9):
   for alpha in (F(0),F(d-2,2),F(d-2)-F(1,4)):
    b=(alpha+d-2)/2;den=__import__('math').lcm(alpha.denominator,b.denominator)
    previous=None
    for k in (1,2,4,8):
     N=2**(k*den);eps=F(1,2**int(k*den*b));Nalpha=2**int(k*den*alpha)
     # weighted norm upper uses p^ceil(alpha) for original kernel.
     bound=eps*(p**ceil(alpha)+Nalpha)
     coefficient=F(N,(N+1)**(d-1))/eps
     assert eps*Nalpha==F(1,2**int(k*den*(b-alpha)))
     assert coefficient<=F(1,2**int(k*den*(d-2-b)))
     if previous is not None:assert bound<previous
     previous=bound;moment+=1
 return dict(sparse_activations=act,full_dust_upper_checks=dust,dyadic_moment_decay_checks=moment)

def check():
 tests,examples=symbols()
 assert F(2,11)<F(1,5)
 return dict(uniform=finite_uniform(),cyclic_support_controls=tests,near_maximal_fixed_d_examples=examples,physical=physical(),topology=topology(),small_three_tap_jump='1/55')
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))

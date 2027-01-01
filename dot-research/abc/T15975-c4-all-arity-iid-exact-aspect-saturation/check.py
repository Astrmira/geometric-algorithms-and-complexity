from fractions import Fraction as F
from itertools import combinations,product
from math import prod,gcd,lcm,comb,ceil
import random,json

def inv(V):
 n=len(V);A=[[F(x)for x in a]+[F(i==j)for j in range(n)]for i,a in enumerate(V)];det=F(1)
 for j in range(n):
  k=next(i for i in range(j,n)if A[i][j])
  if k!=j:A[k],A[j]=A[j],A[k];det=-det
  s=A[j][j];det*=s;A[j]=[v/s for v in A[j]]
  for i in range(n):
   if i==j:continue
   s=A[i][j];A[i]=[x-s*y for x,y in zip(A[i],A[j])]
 return [row[n:]for row in A],int(det)
def mul(V,x):return [sum(a*b for a,b in zip(row,x))for row in V]
def detI(I,sig):return abs(prod(j-i for i,j in combinations(I,2))*prod(sig[i]for i in I))
def setup(d,r):
 t=d-1;sig={}
 for k in range(1,r+1):
  sig[k]=lcm(*(detI(I,sig)for I in combinations(range(1,k),t)))if k>t else 1
 D=lcm(*(detI(I,sig)for I in combinations(range(1,r+1),t)))
 Den=lcm(*(abs(prod(j-i for i,j in combinations(I,2)))for I in combinations(range(1,r+1),t)))
 return sig,D,Den
def interp(I,z):
 V=[[i**h for h in range(len(I))]for i in I];a,det=inv(V);p=mul(a,[z[i]for i in I])
 assert all(x==int(x)for x in p);return list(map(int,p))
def ev(p,x):return sum(a*x**h for h,a in enumerate(p))
def val(n,p):
 if n==0:return 10**9
 n=abs(n);r=0
 while n%p==0:n//=p;r+=1
 return r
def isprime(n):
 if n<2:return False
 return all(n%p for p in range(2,int(n**.5)+1))
def strip(n,SM):
 for p in SM:
  while n%p==0:n//=p
 return n
def crt(x,M,a,N):
 g=gcd(M,N);assert (a-x)%g==0
 q=(a-x)//g*pow(M//g,-1,N//g)%(N//g) if N//g>1 else 0
 return (x+M*q)%lcm(M,N),lcm(M,N)
def build(d,r):
 t=d-1;sig,D,Den=setup(d,r)
 # For nodes 1..r all determinant primes are <=r; include every p needed in the proof.
 SM=[p for p in range(2,max(r,comb(r-1,t),2)+1)if isprime(p)]
 K={p:val(Den,p)+max(val(a,p)for a in sig.values())+3 for p in SM}
 z={};P={};IP={};attempts=0
 for k in range(1,r+1):
  vv={p:val(Den,p)+(r-k+1)*K[p]for p in SM}
  base=prod(p**v for p,v in vv.items());q=max(1,ceil(F(10**5*(1+sum(z.values())),base)))
  Is=list(combinations(range(1,k),t));W={I:interp(I,z)for I in Is};b={I:ev(W[I],k)for I in Is}
  assert len(set(b.values()))==len(b)
  while True:
   attempts+=1
   if all(q%p for p in SM):
    value=base*q
    new={I+(k,):sig[k]*(value-b[I])for I in Is}
    allp=list(new.values())
    if all(v>0 for v in allp) and all(strip(gcd(x,y),SM)==1 for x,y in combinations(allp,2)) and all(strip(gcd(x,y),SM)==1 for x in allp for y in P.values()):
     z[k]=value
     for I,p0 in W.items():
      J=I+(k,);P[J]=new[J];IP[J]=p0
      for p in SM:
       assert val(P[J],p)==val(sig[k],p)+vv[p]
       assert all(val(c,p)>=val(P[J],p)for c in p0)
     break
   q+=1
   assert attempts<1000000
 c={i:sig[i]*z[i]for i in z};coeff=[]
 for h in range(t):
  x,M=0,1
  for J,PJ in P.items():x,M=crt(x,M,IP[J][h],PJ)
  coeff.append(x)
  assert all((x-IP[J][h])%PJ==0 for J,PJ in P.items())
 A={i:lcm(*(v for J,v in P.items()if i in J))for i in z}
 assert all((c[i]-sig[i]*ev(coeff,i))%A[i]==0 for i in z)
 for J,PJ in P.items():
  k=J[-1];assert PJ==sig[k]*(z[k]-ev(IP[J],k))
  assert F(99,100)*sum(c[i]for i in J)<PJ
  assert F(sum(c[i]for i in J[:-1]),c[k])<F(1,100)
  V=[[sig[i]*i**h for i in J[:-1]]for h in range(t)]
  W,det=inv(V);lam=mul(W,[sig[k]*k**h for h in range(t)])
  assert all(x==int(x)for x in lam) and c[k]>2*sum(abs(x)*c[i]for x,i in zip(lam,J[:-1]))
 return c,A,P,coeff,sig,D,Den,attempts,SM

def crt_controls():
 cases=[];char_tests=relations=lift_checks=0;rng=random.Random(669302)
 for d,r in [(2,4),(3,4),(3,5),(4,5)]:
  t=d-1;c,A,P,f,sig,D,Den,attempts,SM=build(d,r);AA=lcm(*A.values())
  V={i:[sig[i]*i**h for h in range(t)]for i in c}
  # Test exact Fourier polynomial criterion at a large integer coprime to all fixed constants;
  # the asymptotic unit availability uses prime m in the proof.
  chars=[]
  for J in combinations(range(1,r+1),d):
   I=J[:-1];k=J[-1];W,det=inv([[V[i][h]for i in I]for h in range(t)])
   lam=mul(W,V[k]);assert all(x==int(x)for x in lam)
   U={i:-int(z)*A[i]for i,z in zip(I,lam)};U[k]=A[k]
   g=gcd(*map(abs,U.values()));U={i:v//g for i,v in U.items()}
   assert all(sum(U.get(i,0)*F(V[i][h],A[i])for i in c)==0 for h in range(t))
   assert sum(F(U.get(i,0)*c[i],A[i])for i in c).denominator==1
   chars.append(U);relations+=1
  chars += [{i:rng.randrange(-9,10)for i in c}for _ in range(12)]
  for U in chars:
   beta=[sum(U.get(i,0)*(AA//A[i])*D**(t-1-h)*V[i][h]for i in c)for h in range(t)]
   m=AA*D*(2+sum(map(abs,beta)))+1;M=m**t
   a={i:sum(D**(t-1-h)*V[i][h]*m**h for h in range(t))for i in c}
   R=sum(U.get(i,0)*pow(A[i],-1,M)*a[i]for i in c)%M
   assert (R==0)==all(b==0 for b in beta)
   # Exact step lift congruence regardless of closeness at this arbitrary unit q.
   q=1
   for i in c:
    ri=q*pow(A[i],-1,M)*a[i]%M
    ni=round(F(c[i],A[i])-F(ri,M))
    T=A[i]*(ri+ni*M)
    assert T%A[i]==0 and (T-q*a[i])%M==0
    assert F(T-c[i]*M,A[i]*M)==F(ri,M)+ni-F(c[i],A[i])
    lift_checks+=1
   char_tests+=1
  cases.append(dict(d=d,r=r,CRT_moduli=len(P),search_attempts=attempts,spacing_factor_digits=max(len(str(x))for x in P.values()),target_lcm_digits=len(str(AA)),small_prime_count=len(SM)))
 return dict(construction_cases=cases,character_polynomial_checks=char_tests,primitive_relation_target_checks=relations,exact_step_lift_identities=lift_checks)

def near_collision():
 rng=random.Random(447711);stocks=tuples=cert=collision=0
 for d,r,m in [(2,4,101),(3,4,31),(3,4,61),(4,5,11)]:
  t=d-1;sig,D,Den=setup(d,r);M=m**t
  assert gcd(m,D)==1
  V={i:[sig[i]*i**h for h in range(t)]for i in sig}
  # Synthetic real leading hierarchy exercises conditional-column carry mechanism independently.
  c={i:10**i for i in sig}
  a={i:sum(D**(t-1-h)*V[i][h]*m**h for h in range(t))for i in sig}
  T={i:M*c[i]+a[i]%M for i in sig}
  for J in combinations(range(1,r+1),d):
   I=J[:-1];k=J[-1];W,det=inv([[V[i][h]for i in I]for h in range(t)])
   lam=mul(W,V[k]);assert all(x==int(x)for x in lam)
   seen={};first={};keys={}
   for U in product(range(m),repeat=d):
    x=sum(T[i]*u for i,u in zip(J,U));old=seen.get(x,0);seen[x]=old+1;collision+=old
    if old==0:first[x]=U
    elif cert<10000:
     delta=[u-v for u,v in zip(U,first[x])]
     q=0;rhs=[]
     for h in range(t):
      rhs.append(-D*q);v=sum(V[i][h]*z for i,z in zip(J,delta));assert (v+D*q)%m==0
      q=(v+D*q)//m
     e0=mul(W,rhs);assert all(x==int(x)for x in e0)
     n=[F(z-int(y)+int(l)*delta[-1],m)for z,y,l in zip(delta[:-1],e0,lam)]
     assert all(x==int(x)for x in n)
     key=(tuple(rhs),tuple(map(int,n)))
     if key in keys:assert delta[-1]==keys[key]
     else:keys[key]=delta[-1]
     cert+=1
   tuples+=m**d;stocks+=1
 return dict(carry_tuple_histograms=tuples,collision_pairs=collision,actual_carry_conditional_certificates=cert,label_subset_stocks=stocks)

def small_orbit_geometry():
 # A compact literal interpolation-compatible triple; finite controls use extra padding.
 d=3;t=2;sig,D,Den=setup(d,3);c={1:2,2:6,3:202};PJ=192 # p(X)=4X−2 gives p(3)=10, z3=202
 A={i:PJ for i in c};V={i:[sig[i]*i**h for h in range(t)]for i in c}
 # D=2, p integer; all targets c_i modulo PJ agree with common p=4X−2.
 assert all((c[i]-(4*i-2))%PJ==0 for i in c)
 m=257;M=m*m;assert gcd(m,PJ*D)==1
 a={i:sum(D**(t-1-h)*V[i][h]*m**h for h in range(t))for i in c}
 H=[pow(PJ,-1,M)*a[i]%M for i in c];best=None
 for q in range(1,M):
  if q%m==0:continue
  R=[q*h%M for h in H];N=[round(F(c[i],PJ)-F(v,M))for i,v in zip(c,R)]
  T=[PJ*(v+n*M)for v,n in zip(R,N)]
  if min(T)<=0:continue
  err=max(abs(F(t,M)-c[i])for t,i in zip(T,c))
  if best is None or err<best[0]:best=(err,q,T)
 assert best is not None
 err,q,T=best;assert all(t%PJ==0 and (t-q*a[i])%M==0 for t,i in zip(T,c))
 delta=[F(9,10)*z for z in c.values()];assert sum(delta)<PJ
 k=2*m
 while max(F(t,w)for t,w in zip(T,delta))>F(k,2)**2:k+=1
 Vw=[]
 for Ti,w in zip(T,delta):
  x=[u*Ti+b for u in range(m)for b in (F(0),w)]
  while len(x)<k:x.append(x[-1]+w)
  g=[b-a for a,b in zip(x,x[1:])];assert min(g)>0 and max(g)/min(g)<=F(k,2)**2
  Vw.append([(x[2*u],x[2*u+1])for u in range(m)])
 U=list(range(20))+list(range(m-20,m));E={};first={};seen={};keys={};cert=collisions=0
 V=[[sig[i]*i**h for i in (1,2)]for h in range(t)];W,det=inv(V);lam=mul(W,[sig[3]*3**h for h in range(t)])
 assert all(x==int(x)for x in lam)
 for tup in product(U,repeat=3):
  L=sum(v[i][0]for v,i in zip(Vw,tup));R=sum(v[i][1]for v,i in zip(Vw,tup));E[L]=R
  old=seen.get(L,0);seen[L]=old+1;collisions+=old
  if old==0:first[L]=tup
  else:
   Delta=[u-v for u,v in zip(tup,first[L])];assert sum(t*v for t,v in zip(T,Delta))==0
   qh=0;rhs=[]
   for h in range(t):
    rhs.append(-D*qh);v=sum(sig[i]*i**h*z for i,z in zip(c,Delta));assert (v+D*qh)%m==0
    qh=(v+D*qh)//m
   e0=mul(W,rhs);assert all(x==int(x)for x in e0)
   n=[F(z-int(y)+int(l)*Delta[-1],m)for z,y,l in zip(Delta[:-1],e0,lam)];assert all(x==int(x)for x in n)
   key=(tuple(rhs),tuple(map(int,n)))
   if key in keys:assert Delta[-1]==keys[key]
   else:keys[key]=Delta[-1]
   cert+=1
 K=sorted(E.items());assert all(K[i][1]<K[i+1][0]for i in range(len(K)-1))
 return dict(prime_m=m,orbit_unit=q,leading_error=str(err),critical_budget_k=k,real_sample_tuples=len(U)**3,strict_distinct_windows=len(K),actual_collision_pairs=collisions,exact_conditional_carry_certificates=cert,actual_steps=T)
def check():return dict(CRT_torus=crt_controls(),near_uniqueness=near_collision(),literal_orbit_geometry=small_orbit_geometry())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))

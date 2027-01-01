from fractions import Fraction as F
from itertools import combinations,product
from math import prod,gcd,lcm,comb,ceil
import random,json

def detV(J):return prod(b-a for a,b in combinations(J,2))
def inverse(V):
 n=len(V);A=[[F(x)for x in v]+[F(i==j)for j in range(n)]for i,v in enumerate(V)]
 for j in range(n):
  h=next(i for i in range(j,n)if A[i][j]);A[h],A[j]=A[j],A[h]
  s=A[j][j];A[j]=[a/s for a in A[j]]
  for i in range(n):
   if i==j:continue
   s=A[i][j];A[i]=[a-s*b for a,b in zip(A[i],A[j])]
 return [v[n:]for v in A]
def carry():
 total=collisions=checked=primitive=0;out=[]
 for t,r,ms in [(2,4,(41,101,503,1009)),(3,4,(13,31,61)),(3,5,(13,31,61)),(4,5,(7,13,19))]:
  labels=tuple(range(1,r+1));JS=list(combinations(labels,t));D=lcm(*(abs(detV(J))for J in JS))
  for m in ms:
   while gcd(m,D)!=1:m+=1
   M=m**t;A={i:sum(D**(t-1-h)*i**h*m**h for h in range(t))for i in labels}
   assert all(gcd(a,M)==1 for a in A.values());primitive+=r
   worst=0;maxgap=0;mindis=1.0
   for J in JS:
    V=[[i**h for i in J]for h in range(t)];inv=inverse(V)
    assert all(x*D==int(x*D)for row in inv for x in row)
    # Uniform carry bound when m>=2D; otherwise exact actual carries are checked regardless.
    E=ceil(max(sum(abs(x)for x in row)*D*2*t*r**(t-1)for row in inv))
    seen={};first={};pairs=0;capped=0
    steps=[A[i]for i in J]
    for U in product(range(m),repeat=t):
     x=sum(a*u for a,u in zip(steps,U))%M
     old=seen.get(x,0);pairs+=old;seen[x]=old+1
     if old==0:first[x]=U
     elif capped<100:
      delta=[u-v for u,v in zip(U,first[x])]
      assert any(delta)
      assert sum(a*b for a,b in zip(steps,delta))%M==0
      q=0;rhs=[]
      for h in range(t):
       rhs.append(-D*q);v=sum(i**h*z for i,z in zip(J,delta))
       assert (v+D*q)%m==0
       q=(v+D*q)//m
       if m>=2*D:assert abs(q)<=2*t*r**(t-1)
      e=[sum(x*y for x,y in zip(row,rhs))for row in inv]
      assert all(a==int(a) and (z-int(a))%m==0 for z,a in zip(delta,e))
      if m>=2*D and m>2*E:
       assert all(abs(a)<=E for a in e)
       # Integer expression zero test for bounded differences at sufficiently large m.
       if all(abs(z)<=E for z in delta):
        assert not (sum(abs(a)*E for a in steps)<M and all(D**(t-1-h)*t*r**h*E<m for h in range(t)))
       else:assert max(map(abs,delta))>=m-E
      checked+=1;capped+=1
    total+=M;collisions+=pairs
    worst=max(worst,pairs);maxgap=max(maxgap,M-len(seen))
   out.append(dict(t=t,r=r,m=m,D=D,tuple_count_per_subset=M,max_collision_pairs=worst,max_missing_residues=maxgap))
 return dict(primitive_labels=primitive,full_tuple_controls=total,collision_pairs=collisions,carry_certificates=checked,cases=out)

def tilings():
 exact=tests=0
 for m,t in [(2,2),(3,2),(4,2),(5,2),(2,3),(3,3),(2,4)]:
  M=m**t
  for A in combinations(range(1,M),t):
   if any(M//gcd(a,M)<m for a in A):continue
   E={sum(i*a for i,a in zip(u,A))%M for u in product(range(m),repeat=t)}
   tests+=1
   if len(E)==M:
    assert sum(M//gcd(a,M)==m for a in A)==1;exact+=1
 indicators=good=0
 for d in range(3,6):
  R=d+2
  for S in product((0,1),repeat=R):
   count=sum(sum(S[i]for i in J)==1 for J in combinations(range(R),d-1))
   assert count==sum(S)*comb(R-sum(S),d-2) if R-sum(S)>=d-2 else count==0
   assert count<comb(R,d-1)
   good+=count;indicators+=1
 return dict(cyclic_exact_tests=tests,exact_factorizations=exact,indicator_families=indicators,good_subsets=good)

def gcd_obstruction():
 tests=0
 rng=random.Random(90025)
 for z in range(1000):
  a=rng.randrange(2,80);b=rng.randrange(2,80)
  if gcd(a,b)!=1:continue
  H=rng.randrange(1,20)
  U=rng.randrange(1,80);V=rng.randrange(1,80)
  if gcd(U,a)!=1 or gcd(V,b)!=1:continue
  Tk=H*a*b;Ti=H*b*U;Tj=H*a*V
  assert Tk//gcd(Ti,Tk)==a and Tk//gcd(Tj,Tk)==b
  assert gcd(Ti,Tj)==H*gcd(U,V)
  tests+=1
 for n in range(100,142):
  c=F(n,100)
  if c*c<2:assert c*c*(c-1)<1
 mass=alliso=0
 for r in range(3,8):
  for d in range(2,r+1):
   A=[(tuple(i for i in range(r)if p>>i&1),1+(p%5))for p in range(1,1<<r)]
   L=sum(len(X)*w for X,w in A)
   total=0
   for J in combinations(range(r),d):
    S=set(J)
    for j in J:
     total+=sum(w for X,w in A if (set(X)&S)==S-{j})
   assert total==sum((r-len(X))*comb(len(X),d-1)*w for X,w in A)
   f=max(F((r-a)*comb(a,d-1),a*comb(r-1,d-1))for a in range(1,r+1))
   assert F(total,d*comb(r,d))<=f*F(L,r)
   mass+=1
 primes=[11,13,17,19,23,29,31]
 for r in range(2,8):
  T=[prod(primes[j]for j in range(r)if i!=j)for i in range(r)]
  for d in range(2,r+1):
   for J in combinations(range(r),d):
    G=gcd(*(T[i]for i in J))
    mods=[gcd(*(T[h]for h in J if h!=i))//G for i in J]
    assert mods==[primes[i]for i in J]
    delta=F(G,d)
    assert all(F(T[i],1)/delta>=d*10**(d-1)for i in J)
    alliso+=1
 return dict(gcd_identity_controls=tests,membership_mass_controls=mass,all_index_prime_designs=alliso)
def check():return dict(near_cyclic=carry(),exact_factorization=tilings(),strategy_obstruction=gcd_obstruction())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))

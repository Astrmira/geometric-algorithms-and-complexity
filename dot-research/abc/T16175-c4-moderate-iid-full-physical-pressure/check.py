from fractions import Fraction as Q
from itertools import combinations,product
from math import prod,lcm,gcd,ceil,floor,isqrt
from collections import defaultdict
import random,json

def prime(x):return x>=2 and all(x%d for d in range(2,isqrt(x)+1))
def primes_from(n):
 while True:
  if prime(n):yield n
  n+=1

def factors(n):
 n=abs(n);out=[];p=2
 while p*p<=n:
  if n%p==0:
   out.append(p)
   while n%p==0:n//=p
  p+=1
 if n>1:out.append(n)
 return out

def vp(x,p):
 v=0
 while x%p==0:x//=p;v+=1
 return v

def vand(I):return prod(j-i for i,j in combinations(I,2))
def pmul(a,b):
 z=[Q(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z

def lagrange(I):
 Z=[]
 for i in I:
  a=[Q(1)]
  for j in I:
   if j!=i:a=pmul(a,[Q(-j-1,i-j),Q(1,i-j)])
  Z.append(a)
 return Z

def ev(a,x):return sum(v*x**h for h,v in enumerate(a))
def pol(I,Z,z):return [sum(Z[j][h]*z[i]for j,i in enumerate(I))for h in range(len(I))]
def qm(x,p):return x.numerator*pow(x.denominator,-1,p)%p

def crt(a,m,b,n):
 g=gcd(m,n);assert (b-a)%g==0
 k=((b-a)//g*pow(m//g,-1,n//g))%(n//g) if n//g>1 else 0
 M=lcm(m,n);return (a+m*k)%M,M

def reserve_code(d,r,start):
 rng=random.Random(49216+d+r+start)
 t=d-1;labels=range(r);J=list(combinations(labels,d));Is=list(combinations(labels,t))
 lag={I:lagrange(I)for I in Is}
 den=lcm(*(x.denominator for v in lag.values()for a in v for x in a))
 sigma=[]
 for i in labels:sigma.append(lcm(*(vand(I)*prod(sigma[k]for k in I)for I in combinations(range(i),t))) if i>=t else 1)
 # All possible nonzero evaluation factors and low matrices are included in the small set.
 small=set(p for p in range(2,len(J)+4)if prime(p))
 for v in [den]+sigma+[vand(I)for I in Is]:small.update(factors(v))
 forms={}
 for I in J:
  a=[Q(0)]*r;a[I[-1]]=Q(1)
  for j,h in enumerate(I[:-1]):a[h]=-ev(lag[I[:-1]][j],I[-1]+1)
  assert all(a[h]!=0 for h in I)
  forms[I]=a
  for v in a:
   if v:small.update(factors(v.numerator));small.update(factors(v.denominator))
 PP=primes_from(max(start,max(small)+1,len(J)+2))
 B={I:next(PP)for I in J};assert all(b not in small for b in B.values())
 fixed=[(0,1)for i in labels];checks=0;tries=0
 def lm(a,z,m):return sum(qm(v,m)*x for v,x in zip(a,z))%m
 for I in J:
  b=B[I];a=forms[I]
  while True:
   u=[rng.randrange(b)for _ in labels]
   u[I[-1]]=0;u[I[-1]]=(-lm(a,u,b))%b;tries+=1
   assert lm(a,u,b)==0
   if all(lm(v,u,b)!=0 for H,v in forms.items()if H!=I):break
  u[I[-1]]=(u[I[-1]]+(b-lm(a,u,b*b)))%(b*b)
  assert lm(a,u,b*b)==b
  assert all(lm(v,u,b)!=0 for H,v in forms.items()if H!=I)
  for i in labels:fixed[i]=crt(*fixed[i],u[i],b*b);checks+=1
 val={}
 for p in sorted(small):
  K=vp(den,p)+max(vp(s,p)for s in sigma)+2
  for i in labels:
   v=vp(den,p)+(r-i)*K;val[p,i]=v;fixed[i]=crt(*fixed[i],p**v,p**(v+1))
 z=[];moduli={};pp={}
 def strip(x):
  for p in small:
   while x%p==0:x//=p
  return x
 # Hierarchy can be huge but every coefficient remains exactly rational/integer.
 attempts=0
 for i in labels:
  u,M=fixed[i];base=10**8*(1+sum(z));n=max(0,ceil(Q(base-u,M)))
  while True:
   zz=u+(n+rng.randrange(1,100000))*M;attempts+=1
   zzs=z+[zz];fresh={};data={}
   for I in J:
    if I[-1]!=i:continue
    f=pol(I[:-1],lag[I[:-1]],zzs);assert all(v.denominator==1 for v in f)
    pp0=sigma[i]*(zz-ev(f,i+1));assert pp0.denominator==1 and pp0>0
    fresh[I]=int(pp0);data[I]=list(map(int,f))
   if all(strip(gcd(a,b))==1 for (H,a),(I,b) in combinations(list(fresh.items()),2)) and all(strip(gcd(a,b))==1 for a in fresh.values()for b in moduli.values()):
    z.append(zz);moduli.update(fresh);pp.update(data);break
   n+=100001
   assert attempts<100000
  assert all(vp(z[-1],p)==v for (p,h),v in val.items() if h==i)
 P={}
 for I,M in moduli.items():
  for H,b in B.items():
   assert vp(M,b)==int(I==H);checks+=1
  P[I]=M//B[I]
  for p in small:
   assert all(v%p**vp(M,p)==0 for v in pp[I]);checks+=1
 for I,H in combinations(J,2):
  g=gcd(moduli[I],moduli[H]);assert all((u-v)%g==0 for u,v in zip(pp[I],pp[H]));checks+=t
 f=[]
 for h in range(t):
  x,M=0,1
  for I in J:x,M=crt(x,M,pp[I][h]%moduli[I],moduli[I])
  f.append(x)
 for I in J:assert all((f[h]-pp[I][h])%moduli[I]==0 for h in range(t))
 AP=[lcm(*(P[I]for I in J if j in I))for j in labels]
 AB=[lcm(*(moduli[I]for I in J if j in I))for j in labels]
 assert all(gcd(a,b)==1 for a in AP for b in B.values())
 c=[sigma[i]*z[i]for i in labels]
 assert all((c[i]-sigma[i]*ev(f,i+1))%AB[i]==0 for i in labels)
 return dict(d=d,r=r,J=J,B=B,P=P,AP=AP,AB=AB,c=c,controls=dict(residual_pairs=len(J)**2,prime_vectors=tries,integer_hierarchy_attempts=attempts,crt_and_gcd_checks=checks,max_integer_bits=max(v.bit_length()for v in moduli.values())))

def physical(code,s,L,m):
 d,r,J,B,P,AP,AB,c=(code[k]for k in ['d','r','J','B','P','AP','AB','c'])
 bb=[max((B[I]for I in J if I[-1]==i),default=max(B.values()))for i in range(r)]
 delta=[Q(9,10)*c[i]/bb[i]for i in range(r)]
 assert all(sum(delta[i]for i in I)<P[I]for I in J)
 T=[];X=[];Y=[];idx=[];checks=0
 k=m*L+1+2
 for i in range(r):
  H=AP[i]*prod(B[I]for I in J if i in I)
  # Huge simplified steps, to reproduce actual physical phase construction exactly.
  t=AB[i]*ceil(Q(100*L*(H+sum(T)+delta[i]+1),AB[i]));T.append(t)
  pp=L-s[i];p=[pp//s[i]+(h<pp%s[i])for h in range(s[i])]
  assert min(p)>=1 and sum(p)==pp
  y=[0]
  for h in range(1,s[i]):
   a,M=0,AP[i]
   for I in J:
    if i not in I:continue
    R=prod(s[j]for j in I if j<i)
    a,M=crt(a,M,h*R%B[I],B[I])
   assert M==H
   target=Q(t*sum(p[:h]),pp);n=floor((target-a)/M+Q(1,2));u=a+n*M
   assert u%AP[i]==0 and abs(u-target)<=Q(H,2)
   for I in J:
    if i in I:assert u%B[I]==h*prod(s[j]for j in I if j<i)%B[I];checks+=1
   y.append(u)
  y.append(t);assert all(a<b for a,b in zip(y,y[1:]));Y.append(y)
  site=[Q(0)];ii=[]
  for u in range(m):
   for h in range(s[i]):
    assert site[-1]==u*t+y[h];ii.append(len(site)-1);site.append(site[-1]+delta[i])
    g=(y[h+1]-y[h]-delta[i])/p[h];assert g>delta[i]
    for _ in range(p[h]):site.append(site[-1]+g)
  assert len(site)==m*L+1
  while len(site)<k:site.append(site[-1]+delta[i])
  G=[b-a for a,b in zip(site,site[1:])]
  assert min(G)==delta[i] and max(G)<=Q(t,pp)+H+delta[i]
  X.append(site);idx.append(ii);checks+=len(G)
 phases=windows=0;trunc=nontrunc=0
 for I in J:
  table={}
  for h in product(*(range(s[i])for i in I)):
   value=sum(h0*prod(s[j]for j in I if j<i)for i,h0 in zip(I,h));z=value%B[I]
   table.setdefault(z,h)
  assert len(table)==min(prod(s[i]for i in I),B[I]);phases+=len(table)
  if prod(s[i]for i in I)>B[I]:trunc+=1
  else:nontrunc+=1
  out=[]
  for h,u in product(table.values(),product(range(m),repeat=d)):
   a=sum(X[i][idx[i][u0*s[i]+h0]]for i,u0,h0 in zip(I,u,h))
   b=sum(X[i][idx[i][u0*s[i]+h0]+1]for i,u0,h0 in zip(I,u,h))
   assert a==sum(u0*T[i]+Y[i][h0]for i,u0,h0 in zip(I,u,h))
   assert a.denominator==1 and a.numerator%P[I]==0 and b-a==sum(delta[i]for i in I)<P[I]
   out.append((a,b))
  out.sort();assert all(a[1]<b[0]for a,b in zip(out,out[1:]));windows+=len(out)
 return dict(d=d,r=r,s=s,L=L,m=m,site_count_per_label=k,phase_count=phases,retained_real_windows=windows,actual_gap_and_crt_checks=checks,prime_truncated_tuples=trunc,full_product_tuples=nontrunc)

def check():
 cases=[]
 for d,r,z,s,L,m in [(2,4,17,[6,5,3,1],12,3),(3,5,19,[7,6,4,2,1],14,2),(4,5,23,[6,5,4,3,2],12,2)]:
  bank=reserve_code(d,r,z)
  cases.append(dict(arithmetic=bank['controls'],physical=physical(bank,s,L,m)))
 return dict(cases=cases,arithmetic_controls=sum(c['arithmetic']['crt_and_gcd_checks']for c in cases),physical_windows=sum(c['physical']['retained_real_windows']for c in cases),physical_gap_crt_controls=sum(c['physical']['actual_gap_and_crt_checks']for c in cases))
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))

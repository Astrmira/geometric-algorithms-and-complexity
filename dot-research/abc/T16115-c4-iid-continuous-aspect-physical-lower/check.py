from fractions import Fraction as Q
from itertools import combinations, product
from math import prod,gcd,lcm,ceil,floor
from collections import defaultdict
import json,random

def bank(d,r,s,m,b):
 J=list(combinations(range(r),d));B=s**d
 V=[[pow(i+1,h)for i in range(r)]for h in range(d)]
 def detvand(I):return prod(j-i for i,j in combinations(I,2))
 D=lcm(*(detvand(I)for I in J));assert gcd(D,s)==1
 a=[sum(D**(d-1-h)*V[h][i]*s**h for h in range(d))%B for i in range(r)]
 # Pairwise different tuple factors, uniformly coprime to phase prime.
 P={};v=2
 for I in J:
  while v%s==0 or any(v%h==0 for h in range(2,int(v**.5)+1)):v+=1
  P[I]=v;v+=1
 A=[lcm(*(P[I]for I in J if i in I))for i in range(r)]
 assert all(gcd(B,z)==1 for z in A)
 # Simplified block code: strictly superincreasing steps, divisible by each A_i.
 # This is a finite composition control, not a near-optimal asymptotic code.
 U=[]
 for i in range(r):U.append(A[i]*(10+m*sum(U)))
 T=[B*u for u in U];delta=[Q(i+1,r*d+1)for i in range(r)]
 Ps=ceil(b*s);p=[Ps//s+(h<Ps%s)for h in range(s)]
 assert min(p)>=1 and sum(p)==Ps
 X=[];Y=[];idx=[];gapcheck=0;phasecheck=0
 k=m*(s+Ps)+1+3
 for i in range(r):
  y=[0]
  for h in range(1,s):
   R=A[i]*(h*a[i]*pow(A[i],-1,B)%B)
   target=Q(T[i]*sum(p[:h]),Ps)
   n=floor((target-R)/(A[i]*B)+Q(1,2))
   z=R+n*A[i]*B
   assert z%A[i]==0 and z%B==h*a[i]%B and abs(z-target)<=Q(A[i]*B,2)
   y.append(z);phasecheck+=1
  y.append(T[i]);assert all(a<b for a,b in zip(y,y[1:]));Y.append(y)
  site=[Q(0)];I=[]
  for u in range(m):
   for h in range(s):
    assert site[-1]==u*T[i]+y[h]
    I.append(len(site)-1);site.append(site[-1]+delta[i])
    g=(y[h+1]-y[h]-delta[i])/p[h];assert g>delta[i]
    for _ in range(p[h]):site.append(site[-1]+g)
  assert len(site)==m*(s+Ps)+1
  while len(site)<k:site.append(site[-1]+delta[i])
  G=[b-a for a,b in zip(site,site[1:])];assert min(G)==delta[i]
  aspect=max(G)/min(G)
  bound=(Q(T[i],Ps)+A[i]*B+delta[i])/delta[i]
  assert aspect<=bound
  X.append(site);idx.append(I);gapcheck+=len(G)
 full=0;uniquephase=0;collisions=0;carry=0;realchecks=0;maxphase=0
 rng=random.Random(66432+d+r+s+m)
 for I in J:
  table={}
  for h in product(range(s),repeat=d):
   z=sum(h0*a[i]for h0,i in zip(h,I))%B
   if z in table:
    w=table[z];Dlt=[u-v for u,v in zip(h,w)]
    v0=[sum(V[h0][i]*x for i,x in zip(I,Dlt))for h0 in range(d)]
    c0=0
    for v1 in v0:
     assert (v1+D*c0)%s==0
     c0=(v1+D*c0)//s;carry+=1
    collisions+=1
   else:table[z]=h
  full+=s**d;uniquephase+=len(table);maxphase=max(maxphase,len(table))
  phases=list(table.values())
  blocks=list(product(range(m),repeat=d))
  assert len({sum(u*U[i]for i,u in zip(I,w))for w in blocks})==m**d
  selected=[]
  if len(phases)*len(blocks)<=120000:
   candidates=product(phases,blocks)
  else:
   candidates=((phases[z],blocks[u])for z,u in sorted(set((rng.randrange(len(phases)),rng.randrange(len(blocks)))for _ in range(18000))))
  for h,u in candidates:
   start=sum(X[i][idx[i][u0*s+h0]]for i,u0,h0 in zip(I,u,h))
   stop=sum(X[i][idx[i][u0*s+h0]+1]for i,u0,h0 in zip(I,u,h))
   assert start==sum(u0*T[i]+Y[i][h0]for i,u0,h0 in zip(I,u,h))
   assert start.denominator==1 and start.numerator%P[I]==0 and stop-start==sum(delta[i]for i in I)<P[I]
   selected.append((start,stop))
  selected.sort();assert all(a[1]<b[0]for a,b in zip(selected,selected[1:]))
  realchecks+=len(selected)
 return dict(d=d,r=r,s=s,m=m,b=str(b),phase_full=full,phase_unique=uniquephase,phase_collisions=collisions,carry_equalities=carry,physical_stock_count=r,sites_per_stock=k,gap_checks=gapcheck,crt_position_checks=phasecheck,real_sum_windows_checked=realchecks,cycle_broad_gaps=Ps,cycle_broad_counts=p)

def check():
 z=[bank(2,4,7,4,Q(3,2)),bank(2,5,11,3,Q(9,5)),bank(3,4,7,3,Q(7,3)),bank(3,5,11,2,Q(6,5)),bank(4,5,7,2,Q(3,2)),bank(4,6,11,2,Q(13,4)),bank(5,6,7,2,Q(11,5))]
 return dict(cases=z,**{f:sum(c[f]for c in z)for f in ['phase_full','phase_unique','phase_collisions','carry_equalities','physical_stock_count','gap_checks','crt_position_checks','real_sum_windows_checked']})
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))

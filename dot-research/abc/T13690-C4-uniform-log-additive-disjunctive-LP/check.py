#!/usr/bin/env python3
from fractions import Fraction as F
from math import prod
import random
r=random.Random(172340)
count=0;ties=0;bad=0;checks=0
for k in range(2,11):
 for _ in range(170):
  a=[r.randint(1,10**r.randint(0,6)) for j in range(k)]
  s=[F(x,sum(a)) for x in a]
  q=r.randint(k+1,80+k)
  p=[-(-((q-k)*x).numerator//((q-k)*x).denominator) for x in s]
  assert min(p)>0 and sum(p)<=q
  p[0]+=q-sum(p)
  assert sum(p)==q and all(F(j,q)>=F(q-k,q)*x for j,x in zip(p,s))
  assert max(x/F(j,q) for x,j in zip(s,p))<=F(q,q-k)
  assert any(x>=F(j,q) for x,j in zip(s,p))
  z=F(q,q-k)+F(1,10**5)
  # For any strictly excessive left side, all chosen disjuncts fail.
  assert all(z>q*x/j for x,j in zip(s,p))
  m=max(range(k),key=lambda i:s[i]);w=[int(q*x) for x in s];w[m]=q-sum(w[i] for i in range(k) if i!=m)
  assert sum(w)==q and min(w)>=0
  assert all(F(w[i],q)<=s[i] for i in range(k) if i!=m)
  assert F(w[m],q)<=s[m]+F(k-1,q) and s[m]>=F(1,k)
  # Exponentiated KL bound checked exactly (q times logarithmic inequality).
  v=prod((F(w[i],q)/s[i])**w[i] for i in range(k) if w[i])
  assert v<=F(q+k*(k-1),q)**q
  count+=1;checks+=2*k+11
  ties+=sum(s[i]==F(p[i],q)for i in range(k))
print("UNIFORM LOG-ADDITIVE COVER EXACT MATCH",count,"stocks",checks,"checks","ties",ties)

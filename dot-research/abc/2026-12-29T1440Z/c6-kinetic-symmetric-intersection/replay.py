#!/usr/bin/env python3
from fractions import Fraction as F
from collections import Counter
from itertools import combinations
import random,json
rng=random.Random(114519)
A=Counter()
def edges(B,T,a,b):
 R=[x*x-T*p+T*T*q for x,p,q in zip(B,a,b)]
 E=[]
 for i,j in combinations(range(len(B)),2):
    if all((B[j]-B[i])*R[k]-(B[j]-B[k])*R[i]-(B[k]-B[i])*R[j]>0 for k in range(len(B)) if k not in (i,j)):E.append((i,j))
 return E
for k in range(80):
 m=8+k%6
 B=[F(0)]
 for j in range(m-1):B.append(B[-1]+rng.choice([F(1,3),F(1),F(3)]))
 if k%4==0:a=[F(rng.randint(-50,50)) for _ in B];b=[F(rng.randint(-50,50)) for _ in B]
 elif k%4==1:a=[F(rng.randint(-200,200)) for _ in B];b=[-x*x+F(rng.randint(-5,5)) for x in B]
 elif k%4==2:a=[F(rng.randint(-10,10)) for _ in B];b=[x*x+F(rng.randint(-10,10)) for x in B]
 else:a=[x*x*x for x in B];b=[x**4/4 for x in B]
 P=set();N=set()
 T=[F(2)**q for q in range(-10,11)]+[F(k,13) for k in range(1,40)]
 for t in T:
    pp=edges(B,t,a,b);nn=edges(B,-t,a,b)
    P.update(pp);N.update(nn);A['sampled_times']+=2
 I=P&N
 for i,j in I:
    for k in range(i+1,j):
        g0=(B[j]-B[i])*B[k]**2-(B[j]-B[k])*B[i]**2-(B[k]-B[i])*B[j]**2
        g2=(B[j]-B[i])*b[k]-(B[j]-B[k])*b[i]-(B[k]-B[i])*b[j]
        assert g0<0<g2
        A['forced_triple_residuals']+=1
 for (a0,b0),(c0,d0) in combinations(I,2):
    assert not (a0<c0<b0<d0 or c0<a0<d0<b0)
    A['intersection_pair_checks']+=1
 A['banks']+=1;A['positive_edges']+=len(P);A['negative_edges']+=len(N);A['intersection_edges']+=len(I)
print(json.dumps(A,indent=2))

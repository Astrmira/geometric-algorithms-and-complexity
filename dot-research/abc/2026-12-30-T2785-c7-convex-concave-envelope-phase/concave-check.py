from fractions import Fraction as F
from math import comb
import json
def val(p,t):return ((p[0]*t+p[1])*t+p[2])*t+p[3]
# Simple rational 8-symbol strict word on a fixed concave coefficient curve.
W=[0,1,0,2,0,2,1,2]
P0=[(F(0),)*4,(F(1),-F(63,10),F(73,10),-F(1)),(F(2),-F(20),F(64),-F(65))]
K=F(444,5);T=-F(11,30);scale=F(24)/K**3
Q=[]
for a,b,c,d in P0:
    # scale * P(Kt+T) plus a common polynomial; no approximate arithmetic.
    Q.append((scale*a*K**3-49,scale*K*K*(3*a*T+b)+7,
              scale*K*(3*a*T*T+2*b*T+c)-100,
              scale*(a*T**3+b*T*T+c*T+d)-100))
assert [q[:2] for q in Q]==[(F(-49),F(7)),(F(-25),F(5)),(F(-1),F(1))]
assert all(q[2]<0 and q[3]<0 for q in Q)
X=[(F(i)-T)/K for i in range(len(W))]
def margin(P,X,W):
    return min(val(P[i],t)-val(p,t) for t,i in zip(X,W) for j,p in enumerate(P) if j!=i)
assert margin(Q,X,W)>0
# Inverse reciprocal is exactly original C7 port form, coefficient kappa=1.
P=[tuple(reversed(q)) for q in Q];X0=[1/t for t in reversed(X)];W0=list(reversed(W))
assert all(c==-b*b for a,d,b,c in P) and margin(P,X0,W0)>0
def copy(P,s):return [(a/s,d,s*b,s*s*c) for a,d,b,c in P]
for N in (2,3,5):
    exp=4
    while True:
        scales=[F(1,2**(exp*i)) for i in range(N)]
        stocks=[p for s in scales for p in copy(P,s)]
        Xs=[s*t for s in reversed(scales) for t in X0]
        Ws=[i+3*j for j in reversed(range(N)) for i in W0]
        mm=margin(stocks,Xs,Ws)
        if all(x<y for x,y in zip(Xs,Xs[1:])) and mm>0:break
        exp*=2
    assert all(c==-b*b and a<0 and d<0 and b>0 for a,d,b,c in stocks)
    newQ=[tuple(reversed(p)) for p in stocks];Ts=[1/t for t in reversed(Xs)];Vs=list(reversed(Ws))
    assert all(a==-b*b and b>0 for a,b,c,d in newQ)
    mm2=margin(newQ,Ts,Vs);assert mm2>0
    assert all(val(newQ[i],t)==t**3*val(stocks[i],1/t) for t in Ts for i in range(len(stocks)))
    print(json.dumps(dict(copies=N,labels=len(stocks),strict_samples=len(Ts),minimum_scale_exponent=exp,forward_comparisons=len(Ts)*(len(stocks)-1),reciprocal_comparisons=len(Ts)*(len(stocks)-1),reciprocal_identities=len(Ts)*len(stocks),min_reciprocal_gap=str(mm2))))

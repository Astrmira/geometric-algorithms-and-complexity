#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def det3(A):
    x,y,z=A
    return x[0]*(y[1]*z[2]-y[2]*z[1])-x[1]*(y[0]*z[2]-y[2]*z[0])+x[2]*(y[0]*z[1]-y[1]*z[0])
def row(x):
    s=norm(x)
    return tuple(2*a for a in x)+(s-1,s+1)
out=dict(banks=0,physical_sites=0,ray_addresses=0,relative_radius_ratio_checks=0,designated_facets=0,physical_power_signs=0,literal_s3_signs=0,contact_affine_det=0,plane_memberships=0,pole_signs=0,closed_ball_radius_checks=0)
for q,m,B in [(6,1,0),(6,5,0),(7,4,0),(8,4,2),(11,3,5),(12,6,0),(13,4,80),(19,3,17),(24,5,9),(31,4,1)]:
    rho=F(1,2**B); T=F(100*m*(q+1)**2)/rho
    D=4*(q+1)**2;t=(T,T,T)
    a=q//2;b=q-a
    A=[(F(i),F(0),F(0)) for i in range(1,a+1)]
    B0=[(F(0),F(j),F(1)) for j in range(1,b+1)]
    P0=[tuple(u+v for u,v in zip(x,t)) for x in A+B0]
    Q=[1+rho*F(l,m) for l in range(m)]
    X=[tuple(s*x for x in p) for s in Q for p in P0]
    rays={tuple(x/x0[0] for x in x0) for x0 in X}
    assert len(rays)==q;out["ray_addresses"]+=len(rays)
    out["banks"]+=1;out["physical_sites"]+=len(X)
    mx=max(map(norm,X));mn=min(map(norm,X))
    assert mx<(1+2*rho)**2*mn;out["relative_radius_ratio_checks"]+=1
    for l in range(m):
        for i in range(a):
            assert det3([P0[0],P0[1],X[l*q+i]])==0;out["plane_memberships"]+=1
        for j in range(b):
            assert det3([P0[a],P0[a+1],X[l*q+a+j]])==0;out["plane_memberships"]+=1
    rows=list(map(row,X))
    for l,i,j in product(range(m),range(1,a),range(1,b)):
        s=Q[l];u=F(2*i+1,2);v=F(2*j+1,2);w=(u*u-v*v+1)/2
        C0=(u,v,w);r0=F(1,4)+v*v+w*w
        assert norm(C0)<= F(D,2)**2 and r0<=F(D,2)**2;out["closed_ball_radius_checks"]+=1
        C=tuple(s*(x+y) for x,y in zip(C0,t));rr=s*s*r0;S=norm(C)-rr
        h=tuple(-x for x in C)+((1-S)/2,(1+S)/2)
        J={l*q+i-1,l*q+i,l*q+a+j-1,l*q+a+j}
        ids=sorted(J)
        assert det3([tuple(x-y for x,y in zip(X[k],X[ids[0]])) for k in ids[1:]])!=0
        out["contact_affine_det"]+=1
        for k,x in enumerate(X):
            power=norm(tuple(y-z for y,z in zip(x,C)))-rr
            assert (power==0 if k in J else power>0)
            out["physical_power_signs"]+=1
            assert dot(h,rows[k])==power
            out["literal_s3_signs"]+=1
        assert h[3]+h[4]==1;out["pole_signs"]+=1
        out["designated_facets"]+=1
print(json.dumps(out,indent=2,sort_keys=True))

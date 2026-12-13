from fractions import Fraction as F
from itertools import product,permutations
from math import prod
import json
U=list(product(range(3),repeat=3))
def id(k,u):
    return k*27+9*u[0]+3*u[1]+u[2]
def literal(A,B):
    assert len(A)==len(B)==5 and A[0]==B[4]==0
    return [(k,tuple(A[i] if i<=k else B[i] for i in (1,2,3)))
            for k in range(5) if A[k]==B[k]]
motifs={}
for i,j in permutations((1,2,3),2):
    r=6-i-j
    edges=[]; endpoints=set()
    for a,b in product((1,2),repeat=2):
        A=[0]*5;B=[0]*5
        B[i]=a;A[j]=b
        m=literal(A,B)
        assert [k for k,u in m]==[0,r,4] and len(m)==3
        endpoints.add((m[0][1],m[2][1]))
        edges.append([id(k,u) for k,u in m])
    assert len(endpoints)==4 and len({x for x,y in endpoints})==len({y for x,y in endpoints})==2
    motifs[f'{i}->{j}']={'middle_layer':r,'edges':edges,'sites':len(set(sum(edges,[])))}
assert motifs['1->3']['sites']==5
e=F(1,10**5)
def digit(u):a,b,c=u;return a+3*b+9*c
L={u:(F(digit(u)),e*u[1],e*u[2]) for u in U}
R={u:(e*u[1],F(digit(u)),1+e*u[2]) for u in U}
assert len(set(L.values())|set(R.values()))==54
dets=(e*e,-e*e)
def sd(c,p):return sum((x-y)**2 for x,y in zip(c,p))
margin=None;n=0
for u,v in product(U,repeat=2):
    x,y=F(digit(u)),F(digit(v))
    z=(1+x*x-y*y)/2
    center=x,y,z;rad2=y*y+z*z+F(1,2)
    for role,f in ((0,L),(1,R)):
        for w,p in f.items():
            h=rad2-sd(center,p)
            if w!=(u,v)[role]:h=-h
            assert h>0
            margin=h if margin is None else min(h,margin)
            n+=1
assert n==39366 and margin>F(47,100)
print(json.dumps({'cross_axis_K22_motifs':motifs,
                  'endpoint_sites':54,'all_pair_only_strict_bounded_balls':729,
                  'exact_squared_signs':n,'affine_grid_determinants':list(map(str,dets)),
                  'smallest_exact_squared_slack':str(margin)},indent=2,sort_keys=True))

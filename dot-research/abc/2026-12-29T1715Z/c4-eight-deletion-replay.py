#!/usr/bin/env python3
"""Exact seven-deletion extension obstruction for the C4 remaining orbit."""
from itertools import combinations as C, permutations
from collections import Counter

tris=sorted(C(range(7),3),key=lambda t:(t[2],t[0]))
tn={t:i for i,t in enumerate(tris)}
# Pinned source replay-atlas.json orbits 21 and 30, canonical ID 35619836.
W=32748077310
MIRROR_REP=30063723377
def sign(code,t):
    return ((code>>tn[tuple(sorted(t))])&1) ^ (sum(a>b for a,b in C(t,2))%2)
def labeled_orbit():
    out=set()
    for p in permutations(range(7)):
        v=sum(sign(W,tuple(p[i] for i in t))<<j for j,t in enumerate(tris))
        out.add(v);out.add(v^((1<<35)-1))
    assert len(out)==10080 and W in out and MIRROR_REP in out
    # Independent recovery of the source canonical identity, which reverses bit order.
    canon=min(int(f"{v:035b}"[::-1],2) for v in out)
    assert canon==35619836
    return out

def main():
    orbit=labeled_orbit()
    ps=list(C(range(7),2));pn={t:i for i,t in enumerate(ps)}
    allowed=[];masks=[]
    for d in range(7):
        S=[i for i in range(7) if i!=d]+[7]
        fixed=[(k,sign(W,tuple(S[i] for i in t))) for k,t in enumerate(tris) if 6 not in t]
        var=[(k,pn[tuple(S[i] for i in t if i!=6)]) for k,t in enumerate(tris) if 6 in t]
        mask=sum(1<<j for k,j in var)
        assert mask.bit_count()==15 and len(fixed)==20
        st={sum(((v>>k)&1)<<j for k,j in var) for v in orbit if all((v>>k)&1==z for k,z in fixed)}
        allowed.append(st);masks.append(mask)
    assert [len(x) for x in allowed]==[1,2,4,12,12,4,2]
    assert allowed[0]=={1760640} and allowed[1]=={264192,1726482}
    b=pn[(3,4)]
    assert b==15 and masks[0]&(1<<b) and masks[1]&(1<<b)
    assert all(x>>b&1==1 for x in allowed[0])
    assert all(x>>b&1==0 for x in allowed[1])
    common=masks[0]&masks[1]
    assert common==2095104
    assert {x&common for x in allowed[0]}=={1759232}
    assert {x&common for x in allowed[1]}=={264192,1726464}
    # Also enumerate the six unassigned bits after the first constraint.
    missing=[j for j in range(21) if not(masks[0]>>j&1)]
    cnt=[0]*7
    for x0 in allowed[0]:
        for bits in range(1<<len(missing)):
            x=x0+sum(((bits>>i)&1)<<j for i,j in enumerate(missing))
            for d in range(7):
                if (x&masks[d]) not in allowed[d]:break
                cnt[d]+=1
    assert cnt==[64,0,0,0,0,0,0]
    print("canonical ID",35619836,"labeled orientations including mirror",len(orbit))
    print("seven deletion pattern counts",[len(x) for x in allowed])
    print("delete 0",sorted(allowed[0]),"delete 1",sorted(allowed[1]))
    print("forced sign (3,4,7)",1,0,"contradiction; first two constraints suffice")
    print("prefix extension counts",cnt)
if __name__=="__main__":main()

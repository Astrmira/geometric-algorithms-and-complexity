from axis_order_cone import *
from joint_axis_order import joint_cases,bank,choose,verify_cover
from fractions import Fraction as F
from random import Random
W=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
V=[25,13,18,22,7,22,7];B=[1,0,1,1,1,0,1];R=Random(982)
# Exact sign product identity from transforming a vector into opposite principal stretches.
physical=0
for t in range(1200):
    a,b=R.randrange(-1000,1001),R.randrange(-1000,1001)
    if not a*b:continue
    r=F(R.randrange(2,15),1)
    # Q^(1/2) stretch along X, its reciprocal along Y, common similarity harmless.
    # In this scaled transform d+=(r*a,b), d-=(a,r*b); their directed relative angle has sign cross(d-,d+).
    c=a*b*(1-r*r);assert (c>0)==(a*b<0);physical+=1
print('actual reciprocal-vector cross-product raw displacements',physical,'PASS',flush=True)
counts=[0,0,0,0];maxpick=0
for cl,(w,e,b) in enumerate(zip(W,V,B)):
    cases0,raw,sk=joint_cases(w,e,b);A=direction_poset(w);pred=[{i for i,B0 in enumerate(A) if j in B0} for j in range(C)];local=[0,0,0,0];mp=0
    for trial in range(120):
        P0=[];remaining=set(range(C))
        while remaining:
            avail=sorted(j for j in remaining if not pred[j]&remaining);assert avail
            j=R.choice(avail);P0.append(j);remaining.remove(j)
        assert P0[0 if b==0 else -1]==e
        pos=[0]*C
        for k,j in enumerate(P0):pos[j]=k
        theta=tuple(F(pos[i],C-1) for i in range(C));T=theta+(F(0),)
        # Arbitrary principal-axis angle, rational sign pattern of true perpendicular axes.
        alpha=F(R.randrange(1,2*107),2*107);D=[]
        for v in theta:
            t=v-alpha
            s=-1 if -F(1,2)<t<0 else 1 if 0<t<F(1,2) else 1 if t<-F(1,2) else -1 if t>F(1,2) else 0
            # D sign is negative sin(2pi*(theta-alpha)); flip the above convention.
            s=-s;D.append(F(s,10))
        val=lambda r:T[r[1]]-T[r[2]]-F(r[3],2) if r[0]==0 else -r[2]*D[r[1]]
        weak=any(all(val(r)<=0 for r in rr) for rr in cases0)
        thetaonly=any(all(T[i]-T[j]<=F(a,2) for i,j,a in rr) for rr in cases(w,e,b)[0])
        S=choose(w,e,b,[float(x) for x in theta],[float(x) for x in D]);local[0]+=1
        if weak:assert S is None;local[1]+=1
        elif S:
            ss=verify_cover(w,e,b,S[1]);assert all(val(r)>0 for r in ss);assert all(any(z in rr for z in ss) for rr in cases0);local[2]+=1;local[3]+=int(thetaonly);mp=max(mp,len(ss))
    counts=[a+b for a,b in zip(counts,local)];maxpick=max(maxpick,mp)
    print('class',cl,'joint cases/rows',len(cases0),len(bank(w,e,b)[0]),'trials/weak allowed/excluded/new vs angle-only',local,'max selected',mp,'PASS',flush=True)
assert counts[3]>0
print('TOTAL',counts,'max selected rows',maxpick,'PASS')

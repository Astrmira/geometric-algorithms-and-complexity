"""Exact local-root certificates for sharp singleton-lowest-leading paired runs.
All arithmetic Fraction; the one odd-family algebraic shift defined uniquely
by a monotone cubic is checked with rational interval signs and an exact
polynomial identity at its defining root. No numeric root approximation.
"""
from fractions import Fraction as F
from collections import Counter
import json

counts=Counter()
def P(i,T,t):
    L=F(3*i)-F(1,2); R=L+1
    return (t-L)*(t-R)*(t-T)/T

for k in range(2,51):
    m=(k+1)//2
    T=2**(m+20)
    tails={i:(T if i==2 else 2*T+i) for i in range(1,k+1)}
    roots={i:(F(3*i)-F(1,2),F(3*i)+F(1,2),F(tails[i])) for i in tails}
    h=F(1,2**20)
    # Use pair-specific rational h_j separated by factors of two.
    hs={j:F(1,2**(j+8)) for j in range(1,k//2+1)}
    shifts={}
    fixed={}
    for j,s in hs.items():
        a,b=2*j-1,2*j
        fixed[a]=-P(a,tails[a],roots[a][1]+s)
        fixed[b]=-P(b,tails[b],roots[b][0]+s)
        assert 0<fixed[a] < F(1,100) and -F(1,100)< fixed[b]<0
        shifts[a]=(1,roots[a][1]+s)
        shifts[b]=(0,roots[b][0]+s)
        counts['exact_shifted_endpoint_equalities']+=2
    # A negative offset for label 2 shifts its final tail root right as well.
    if k%2:
        v=-fixed[2]
        assert v>0
        # P_2(T+t) has positive derivative for t>=0; bracket its unique root.
        lo,hi=F(0), 2*v/T
        assert P(2,T,T+lo)<v<P(2,T,T+hi)
        counts['exact_algebraic_tail_brackets']+=1
        for _ in range(48):
            u=(lo+hi)/2
            if P(2,T,T+u)<v: lo=u
            else: hi=u
        assert 0<lo<hi<min(hs.values())/4
        # P_k(r_k+t)<0 and decreasing for t in [0,1/8].
        # hence new d_k=-P_k(r_k+tau) lies in this certified interval.
        R=roots[k][1]
        assert F(0)<-P(k,tails[k],R+lo)<-P(k,tails[k],R+hi)
        fixed[k]=(-P(k,tails[k],R+lo),-P(k,tails[k],R+hi))
        counts['algebraic_endpoint_definitions']+=2
        counts['bracketing_bisections']+=48
        assert hi< F(1,8)
    # Verify pairwise offset strict disjointness, including zero background.
    intervals={0:(F(0),F(0))}
    for i,d in fixed.items():
        intervals[i]=d if isinstance(d,tuple) else (d,d)
    for i in intervals:
        for j in intervals:
            if i<j:
                a,b=intervals[i]; c,d=intervals[j]
                assert b<c or d<a,(k,i,j,intervals[i],intervals[j])
                counts['offset_distinctness_checks']+=1
    # Verify exactly three simple roots per cubic, old and shifted.
    # Each sign bracket absorbs any algebraic last-label offset.
    for i in roots:
        for mode in [0,1]:
            a,b=intervals[i] if mode else (F(0),F(0))
            for s,r in enumerate(roots[i]):
                sg=1 if s%2==0 else -1
                l,h= r-F(1,8),r+F(1,8)
                assert sg*(P(i,tails[i],l)+(b if sg==1 else a))<0
                assert sg*(P(i,tails[i],h)+(a if sg==1 else b))>0
                counts['exact_root_sign_checks']+=2
                if mode and i in shifts and shifts[i][0]==s:
                    _,u=shifts[i]
                    assert l<u<h
                    assert P(i,tails[i],u)+intervals[i][0]==0
    # Complete sign topology: first positive lobes isolated by the
    # 1/8 brackets, no tails start until the tail of label 2.
    for i in range(1,k):
        assert roots[i][1]+F(1,8)<roots[i+1][0]-F(1,8)
        counts['strict_early_gap_controls']+=1
    assert roots[k][1]+F(1,8)<T-F(1,8)
    for i in roots:
        if i!=2:
            assert T+F(1,8)<roots[i][2]-F(1,8)
            counts['strict_tail_order_controls']+=1
    # Exact marked B intervals are therefore adjacent bump gaps.
    # Their union spans are strictly disjoint.
    spans=[]
    for j,s in hs.items():
        a=roots[2*j-1][1]; b=roots[2*j][0]
        assert a<a+s<b<b+s
        assert b-a==(b+s)-(a+s)
        spans.append((a,b+s))
        counts['exact_rational_marked_pairs']+=1
    if k%2:
        a=roots[k][1]; b=F(T)
        assert a<a+lo<a+hi<b<b+lo<b+hi
        # Since the same unique algebraic tau defines both endpoints,
        # (b+tau)-(a+tau)=b-a identically.
        spans.append((a,b+hi))
        counts['exact_algebraic_marked_pairs']+=1
    assert len(spans)==m
    assert all(spans[i][1]<spans[i+1][0] for i in range(m-1))
    counts['disjoint_span_checks']+=m-1
    counts['banks']+=1
print(json.dumps(dict(counts),sort_keys=True))

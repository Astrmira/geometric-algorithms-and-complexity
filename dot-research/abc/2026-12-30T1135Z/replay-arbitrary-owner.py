"""Exact rational replay: max number of marks with a prescribed owner,
including a common shift for all marks and arbitrary cubic leading ranks."""
from fractions import Fraction as F
from collections import Counter
import json
C=Counter()
def P(roots,t,scale=F(1)):
    a,b,c=roots
    return scale*(t-a)*(t-b)*(t-c)

for k in range(2,61):
    m=k//2
    h=F(1,64)
    Delta=F(6*m-1)
    A=Delta+10
    B=A-3*h
    s=A+B
    roots=(F(0),A,s); rnew=(h,A-2*h,s+h)
    d=-P(roots,h,-1/(A*s))
    assert d>0
    # Exact cubic coefficient checks: elementary symmetric sums and constant.
    assert sum(roots)==sum(rnew)
    assert sum(roots[i]*roots[j] for i in range(3) for j in range(i+1,3))==sum(rnew[i]*rnew[j] for i in range(3) for j in range(i+1,3))
    assert P(roots,F(0),-1/(A*s))+d==P(rnew,F(0),-1/(A*s))
    for t in rnew:
        assert P(roots,t,-1/(A*s))+d==0
    C['exact_base_coefficient_and_root_equalities']+=6
    # Signs of base cubics completely known from roots.
    assert 0<Delta<A<A+Delta<s<s+Delta
    assert h<Delta+h<A-2*h<A+Delta-2*h<s+h<s+Delta+h
    C['exact_base_root_orderings']+=2
    # Additional bumps, odd lowered then even raised.
    tail=2*s+Delta+100
    offsets=[F(0),d,-d]
    before=[]; after=[]
    for i in range(1,2*m-1):
        L=F(3*i)-F(1,2); R=L+1
        roots_i=(L,R,tail)
        raw_scale=1/tail
        sign=1 if i%2==0 else -1
        endpoint=R if sign==1 else L
        target=F(sign)*d/(i+1)
        base_offset=-P(roots_i,endpoint+h,raw_scale)
        scale=target/base_offset
        assert scale>0
        assert P(roots_i,endpoint+h,raw_scale*scale)+target==0
        offsets.append(target)
        for j,r in enumerate(roots_i):
            sg=1 if j%2==0 else -1
            for b,sig in [(r-F(1,8),-sg),(r+F(1,8),sg)]:
                assert sig*P(roots_i,b,raw_scale)>0
                assert sig*(P(roots_i,b,raw_scale)+base_offset)>0
                C['exact_bump_bracket_signs']+=2
        assert L-F(1,8)>h and R+F(1,8)<Delta
        if before: assert before[-1][1]+F(1,8)<L-F(1,8)
        assert tail-F(1,8)>s+Delta+h
        before.append((L,R)); after.append((endpoint+h,sign))
        C['exact_bump_endpoint_equalities']+=1
    # If k is odd, add one never-active constant, giving the same optimum.
    if k%2:
        extra=F(2)*d
        offsets.append(extra)
        old_const=-1-abs(extra)
        assert old_const<0 and old_const+extra<0
        C['inactive_padding_checks']+=1
    assert len(offsets)==k+1 and len(set(offsets))==k+1
    C['offset_distinctness_checks']+=len(offsets)*(len(offsets)-1)//2
    # Old marks are the gaps ending at odd added bump entrances, followed
    # by the gap ending at the entrance of translated base label 2.
    starts=[F(0)]+[before[i][1] for i in range(1,len(before),2)]
    ends=[before[i][0] for i in range(0,len(before),2)]+[Delta]
    assert len(starts)==m==len(ends)
    spans=[]
    for a,b in list(zip(starts,ends))+[(s,s+Delta)]:
        assert a<a+h<b<b+h
        assert (b+h)-(a+h)==b-a
        spans.append((a,b+h))
        C['exact_common_shift_marked_pairs']+=1
    assert len(spans)==(k+2)//2
    assert all(x[1]<y[0] for x,y in zip(spans,spans[1:]))
    C['disjoint_span_checks']+=len(spans)-1
    C['banks']+=1
print(json.dumps(dict(C),sort_keys=True))

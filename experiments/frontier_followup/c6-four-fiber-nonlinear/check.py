from fractions import Fraction as F
from itertools import combinations
from math import floor

A=(19,-4,2,13,-19,9)
B=(-5,-17,-10,-13,3,10)
X=(F(-21,4),F(-319,120),F(-81,920),F(123,104))
records=[]
for x in X:
    vals=[a+x*b for a,b in zip(A,B)]
    order=tuple(sorted(range(6),key=vals.__getitem__))
    assert len(set(vals))==6
    for i in range(6):
        for j in range(i,6):
            mask=sum(1<<k for k in order[i:j+1])
            if mask==63:continue
            l=(vals[order[i-1]]+vals[order[i]])/2 if i else vals[order[i]]-1
            r=(vals[order[j]]+vals[order[j+1]])/2 if j<5 else vals[order[j]]+1
            for sig,m in [(-1,mask),(1,63^mask)]:
                q=lambda p:sig*(p-l)*(p-r)
                vals_q=[q(v) for v in vals]
                assert all((v>0)==bool(m>>k&1) and v!=0 for k,v in enumerate(vals_q))
                # q(u) = sum alpha_t (t-u)^2, t=0,1,2.
                al2=(sig*l*r-sig*(l+r)/2)/2
                al1=sig*(l+r)/2-2*al2
                al0=sig-al1-al2
                assert all(al0*v*v+al1*(1-v)**2+al2*(2-v)**2==q(v) for v in vals)
                ratio=max(abs(F(2)*v-l-r)/(2*abs(q(v))) for v in vals)
                records.append((m,x,ratio))
best={m:min(row[2] for row in records if row[0]==m) for m in range(1,63)}
worst=max(best.values())
R=floor(worst)+1
assert worst==F(275,566) and R==1
print('orders',*[tuple(sorted(range(6),key=lambda i:A[i]+x*B[i])) for x in X])
print('masks',len(best),'exact uniform ratio',worst,'scale',R)
print('triple antipodal dichotomies',len(list(combinations(range(6),3)))//2,
      'maximum per base',3)

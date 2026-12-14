from itertools import product
from collections import defaultdict, Counter

def peel(d,a,b):
    # Give every vertical prefix preceding the active window a copy;
    # horizontal and vertical suffixes not involved in any level are implicit.
    rows=[]
    through=defaultdict(list)
    for s,t in product(range(2**a),range(2**(d-1))):
        row=[]
        for h in range(1,a+1):
            A=s>>(a-h); j=d-h
            w=t>>(d-1-j)
            if A%2==0 and w%2==0:
                item=(h,A,w)
                row.append(item); through[item].append(len(rows))
        rows.append(row)
    live=set(through)
    assert len(live)==a*2**(d-2)
    assert all(len(v)==2**(a-1) for v in through.values())
    counts=[len(live)]
    while True:
        sizes=[sum(item in live for item in row) for row in rows]
        keep={w for w in live if 2*sum(sizes[i]>=b for i in through[w])>=len(through[w])}
        states=defaultdict(set)
        for item in through:
            h,A,w=item
            states[h,A,w%(2**(a-h+1))].add(item in keep)
        assert all(len(st)==1 for st in states.values())
        if len(live)==len(keep):break
        live=keep; counts.append(len(live))
    assert len(live)>=a*2**(d-2)-2*b*2**d
    print('toy depth,width,threshold,live per round',d,a,b,counts)
for aa in [4,5,6,7]:
    peel(aa+3,aa,2)

# Exact power-of-two thresholds at evenly spaced integer exponents.
for t in [2,3,4,6,8,12,16]:
    L=3*(t-1)*((4096*t*t+3*(t-1)-1)//(3*(t-1)))
    a=L//(64*t*t)
    for trim in [3,4]:
        M=1
        ds=[]
        for i in range(t):
            e=L*(2*(t-1)-i)//(3*(t-1))
            p=((1<<(L-e))//M).bit_length()-8
            d=p if i==0 else 4*a*(t-i)
            if ds:assert ds[-1]-a-1>=2*a+d
            assert 4*a<=d<=p
            ds.append(d)
            W=M<<p
            assert 1<<(L-e-8)<W<=1<<(L-e-7)
            M=W*a*trim//16
            assert (a//64)*(1<<(L-e))>=8*M
        assert sum(ds)<=L+4*t
        assert M<1<<(L-1)
    print('growing t',t,'L',L,'a',a,'min depth',min(ds))

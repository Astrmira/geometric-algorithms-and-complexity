from itertools import combinations
n=0
for gamma in combinations(range(1,10),3):
    M=1; N=2**10000; total=0; prev=None
    for e in reversed(gamma):
        k=2**(1000*e)
        p=(N//(M*k)).bit_length()-8
        d=p if prev is None else min(prev//2,p)
        a=d//8; c=1<<(p-d)
        if prev:assert prev-prev//8-1>2*a+d
        assert M*c*2**d==M*2**p
        assert N//256<M*c*(2**d)*k<=N//128
        total+=M*c*(2**d)*k
        M*=c*a*2**(d-2)
        prev=d
    assert 64*total<=3*(N//M)*M
    n+=1
print('power triples',n)

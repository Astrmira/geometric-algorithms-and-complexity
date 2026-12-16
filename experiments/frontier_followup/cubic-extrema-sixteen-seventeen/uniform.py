import json
from pathlib import Path
from math import isqrt


def rank_uniform(w,n):
    p=1000003
    assert all(p%q for q in range(2,isqrt(p)+1))
    rows={}
    k=4*(n-1)
    for t,(x,y) in enumerate(zip(w,w[1:]),1):
        v=[0]*k
        for a,s in ((x,1),(y,-1)):
            j=4*(ord(a)-66)
            if j>=0:v[j:j+4]=[s*pow(t,k,p)%p for k in range(4)]
        for j in range(k):
            u=v[j]
            if not u:continue
            if j not in rows:
                z=pow(u,-1,p);rows[j]=[z*t%p for t in v];break
            v=[(a-u*b)%p for a,b in zip(v,rows[j])]
    return len(rows)


if __name__=='__main__':
    cases=json.loads(Path(__file__).with_name('WITNESSES.json').read_text())['cases']
    words=Path(__file__).with_name('ABSTRACT16.txt').read_text().splitlines()[1:]
    n=16
    assert len(words)==len(set(words))==29
    assert set(words)=={W['word']for W in cases if W['n']==16}
    assert all(rank_uniform(w,n)==4*(n-1) for w in words)
    print('16 labels: all 29 maximizers have rank 60 at uniform switches (prime 1000003)')

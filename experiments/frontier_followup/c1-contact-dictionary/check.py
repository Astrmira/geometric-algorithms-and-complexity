"""Exact controls: run with python3 -B check.py from this directory.
Pass the path to note 49's verify_congruent_balls.py as argv[1] if outside the tree."""
from pathlib import Path
from importlib.util import spec_from_file_location,module_from_spec
import sys
src=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[3]/'experiments/verify_congruent_balls.py'
spec=spec_from_file_location('unit',src)
unit=module_from_spec(spec)
spec.loader.exec_module(unit)
for d,K in [(4,256),(5,1024),(6,4096)]:
    Q=2**d
    rows,tests,r=unit.grid(d,K)
    centers=dict(tests)
    raw={(i,x,y):p for (i,x,y),p,_ in rows if x//(2**i)%2==0 and y//(Q>>i)%2==0}
    assert len(raw)==(d+3)*Q//4
    hits={a:set() for a in centers}
    no_pay=pay=0
    for L,p in raw.items():
        i,x,y=L
        profits={a:r*r-sum((b-c)**2 for b,c in zip(p,z)) for a,z in tests}
        vals=[v for v in profits.values() if v>0]
        low,high=min(vals),max(vals)
        for (s,t),v in profits.items():
            same=x<=s<x+2**i
            assert (v>0)==(same and y<=t<y+(Q>>i))
            if v>0:
                hits[s,t].add(L)
                continue
            assert v<0
            good=i>0 and same and t>>(d-i)==((y>>(d-i))^1)
            if good:
                assert -v<32*low
                pay+=1
            else:
                assert -v>32*high
                no_pay+=1
        if i>0:
            s=x+int(format((y>>(d-i))^1,'0%db'%i)[::-1],2)
            t=int(format(s,'0%db'%d)[::-1],2)
            assert 0 < -profits[s,t] < 32*low
    heavy={a:h for a,h in hits.items() if len(h)>=2}
    for (s,t),h in heavy.items():
        other=(0 if s>=Q//2 else Q//2,1)
        assert len(heavy[other])>=d-1 and not h&heavy[other]
        path=[(s,t),(s&~1,t&~1),(0,t&~1),(0,0)]
        assert all(heavy[a]&heavy[b] for a,b in zip(path,path[1:]))
    # For every possible nongrid sphere verify the controlling level spacing.
    for i in range(d+1):
        spacing=sorted(p[0] for (j,x,y),p in raw.items() if j==i and y==0)
        for a,b in zip(spacing,spacing[1:]):
            maxgain=max(r*r-sum((v-c)**2 for v,c in zip(p,z))
                        for (j,x,y),p in raw.items() if j==i and y==0 and p[0]==a
                        for (s,t),z in tests if x<=s<x+2**i and t<Q>>i)
            assert (b-a)**2>4*32*maxgain
    print(f'd={d}, K={K}, heavy cutoff=2, heavy cells={len(heavy)}, paid={pay}, unpaid={no_pay}')
for d in range(1,4):
    Q=2**d
    labels=[(i,u,v) for i in range(d+1) for u in range(0,Q>>i,2) for v in range(0,1<<i,2)]
    for mask in range(1<<len(labels)):
        S={e for j,e in enumerate(labels) if mask>>j&1}
        def mark(i,u,v):
            return bool((u^v)&1)==((i,u&~1,v&~1) in S)
        seen=[]
        for s in range(Q):
            if not mark(0,s,0):continue
            t=0
            for i in range(1,d+1):
                t*=2
                assert mark(i,s>>i,t)!=mark(i,s>>i,t+1)
                if not mark(i,s>>i,t): t+=1
            path=[(i,s>>i,t>>(d-i)) for i in range(d+1)]
            assert all(mark(*e) for e in path)
            seen.extend(e for e in path if e in labels)
        assert sorted(seen)==sorted(set(labels)-S)
    print(f'd={d}, exhaustive path partitions={1<<len(labels)}')

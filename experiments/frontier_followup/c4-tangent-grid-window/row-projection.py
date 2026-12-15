"""Exact finite checks for the parity-preserving restriction lemma."""
from math import comb

def profiles(rows,d):
    if not rows:
        return {}
    if d == 0:
        return {():rows}
    left,right = [profiles([r for r in rows if ((r>>(d-1))&1)==b],d-1)
                  for b in (0,1)]
    out = left | right
    for key in left.keys() & right.keys():
        out[key+(d-1,)] = left[key]+right[key]
    return out

def check(d):
    n = 1<<d
    total = labels = nonconsecutive = 0
    for mask in range(1,1<<n):
        U = [i for i in range(n) if (mask>>i)&1]
        P = profiles(U,d)
        assert len(P) == len(U)
        pos,rows = max(P.items(),key=lambda item:(len(item[0]),item[0]))
        l = len(pos)
        assert len(rows) == 1<<l
        assert len(U) <= sum(comb(d,i) for i in range(l+1))
        nonconsecutive += pos != tuple(range(l))
        J = pos+(d,)
        cols = [sum(((s>>(l-i))&1)<<(d-J[i]) for i in range(1,l+1))
                for s in range(1<<l)]
        for i,j in enumerate(J):
            for axis,p,q in ((rows,i,j),(cols,l-i,d-j)):
                for u in range(0,len(axis),2<<p):
                    v = axis[u]>>q
                    assert not (v&1)
                    assert all(((t>>q)==v) == (u<=h<u+(1<<p))
                               for h,t in enumerate(axis))
                    labels += 1
        total += 1
    print(f'd={d} subsets={total} shifted_or_skipped={nonconsecutive} '
          f'even_axis_traces={labels}')

if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('run without -O')
    for depth in range(1,5):
        check(depth)

from itertools import combinations
def toggle(out, q):
    if q in out: out.remove(q)
    else: out.add(q)
def bd(q): return {q^(1<<j) for j in range(q.bit_length()) if q>>j&1}
def subsets(b,n):
    for ids in combinations(range(b),n): yield sum(1<<j for j in ids)
for k in range(1,7):
    b=2*k+2; B=(1<<b)-1; X,Y,Z=(1<<(b+j) for j in range(3))
    L={X|Y,Y|Z,Z|X}
    assert not (bd(X|Y)^bd(Y|Z)^bd(Z|X))
    openings=set()
    for A in subsets(b,k):
        for edge in L:
            for face in bd(A|edge): toggle(openings,(B^A,face))
    def chain(r):
        return {(F,D|edge) for D in subsets(b,r) for F in bd(B^D) for edge in L}
    assert openings==chain(k-1)
    for r in range(k-1,0,-1):
        moved=set()
        for D in subsets(b,r):
            for edge in L:
                for face in bd(D|edge): toggle(moved,(B^D,face))
        assert moved==chain(r-1)
    print(f'k={k}: {len(openings)} opening terms; all {k} boundary reductions agree')

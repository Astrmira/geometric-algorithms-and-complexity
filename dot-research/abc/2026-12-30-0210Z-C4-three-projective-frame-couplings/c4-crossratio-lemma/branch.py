
"""Pure exact cross-projective branch forms.

Input pairs are in arbitrary endpoint order.  The caller supplies a verified
strict projective order relation, the existing sparse row constructors, and
frame offsets.  The returned eight rows have the same <=0 convention as the
monograph's angular checker.  No floating arithmetic occurs.
"""
def match_rows(M,N,off0,off1,permutation,complement,flip,known_less,diff,times,one,form):
    assert len(M)==len(N)==2
    U=[i for edge in M for i in edge];V=[i for edge in N for i in edge]
    assert len(set(U))==len(set(V))==4 and set(U)==set(V)
    assert sorted(permutation)==list(range(4))
    assert len(complement)==4 and all(z in (0,1) for z in complement)
    assert flip in (0,1) and off0!=off1
    def gap(e,off):
        i,j=e
        assert known_less(i,j) != known_less(j,i)
        if not known_less(i,j):i,j=j,i
        return diff(off+j,off+i)
    A=[gap(e,off0) for e in M]+[gap(e,off1) for e in N]
    B=[gap(e,off0) for e in N]+[gap(e,off1) for e in M]
    if flip:A,B=B,A
    rows=[]
    for i,alpha in enumerate(A):
        beta=B[permutation[i]]
        if complement[i]:beta=one+times(beta)
        rows.append(form(alpha,times(beta)))
        rows.append(form(one,times(alpha),times(beta)))
    return rows


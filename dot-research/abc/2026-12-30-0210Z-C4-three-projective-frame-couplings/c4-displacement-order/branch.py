
"""Pure exact displacement branch forms, <=0 convention from C4."""
def displacement_rows(off0,off1,C,sg,known_less,diff,times,form):
    assert len(C) in (3,4) and len(set(C))==len(C)
    assert all(known_less(C[i],C[j]) for i in range(len(C)) for j in range(i+1,len(C)))
    assert sg in (-1,1)
    # For sg=+1 rule out (+,-,+) or high-low-high-low.
    h=[times(diff(off1+i,off0+i),sg) for i in C]
    if len(C)==3:return [form(h[0]),form(times(h[1])),form(h[2])]
    return [form(h[i],times(h[j])) for i in (0,2) for j in (1,3)]



def raw_wedge_children(i,R,unit,diff,times,one,form):
 assert type(i)==int and 0<=i<28 and R>1
 U=diff(28+i,i)+diff(87,84)
 V=diff(56+i,i)+diff(87,85)
 A=form(U,times(V,R));B=form(times(V),times(U,-R))
 return [[A,B],[tuple(-v for v in A),tuple(-v for v in B)]]


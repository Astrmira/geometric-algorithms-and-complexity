
# The support function is the independently verified pure routine in replay.py.
from replay import support
WEIGHTS=((1,1),(1,2),(2,1),(1,4),(4,1),(1,8),(8,1),(2,3),(3,2))
def raw_support_rows(R,unit,diff,times,one,form):
 out=[]
 for i in range(28):
    U=diff(28+i,i)+diff(87,84);V=diff(56+i,i)+diff(87,85)
    for l,m in WEIGHTS:
       w=times(U,l)+times(V,-m);H=support(R,l,m)
       out.append(form(w,times(one,-H)))
       out.append(form(times(w),times(one,-H)))
 return out


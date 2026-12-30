
"""Exact reciprocal-middle angular branch rows, with <=0 convention."""
from fractions import Fraction as F
def mid_sign_rows(i,s,unit,diff,times,one,form):
 assert s in (-1,1)
 z=unit(i);S=unit(28+i)+unit(56+i)+times(one)
 return [form(times(z+times(one,F(-1,2)),s)),form(times(S,-s))]
def mid_side_rows(i,s,unit,diff,times,one,form):
 assert s in (-1,1)
 z=unit(i)
 return [form(times(z+times(one,F(-1,2)),s)),form(times(diff(28+i,i),-s)),form(times(diff(56+i,i),-s))]
def mid_fold_rows(C,t,s,known_less,unit,times,one,form):
 assert len(C)==3 and len(set(C))==3 and s in (-1,1) and t in (-1,1)
 assert all(known_less(C[i],C[j]) for i in range(3) for j in range(i+1,3))
 e=C[0 if t>0 else 2];rr=[form(times(unit(e)+times(one,F(-1,2)),t))]
 for i,sg in zip(C,(s,-s,s)):
    H=unit(28+i)+unit(56+i)+times(unit(i),-2)
    rr.append(form(times(H,sg)))
 return rr


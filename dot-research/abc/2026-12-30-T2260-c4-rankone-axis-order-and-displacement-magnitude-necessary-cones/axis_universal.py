from functools import lru_cache
from joint_axis_order import joint_cases
@lru_cache(None)
def universal(code,vertical,bound):
    R,_,_=joint_cases(code,vertical,bound)
    S=set(R[0]).intersection(*map(set,R[1:]));assert S
    return tuple(sorted(S))

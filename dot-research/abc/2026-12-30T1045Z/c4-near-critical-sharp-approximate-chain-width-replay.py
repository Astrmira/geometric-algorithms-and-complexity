#!/usr/bin/env python3
"""Exact pair obstruction / jump repair / local loss budgets along near-critical affine laws."""
from fractions import Fraction as F
def axes(m,q,j=1):
    return q**((2*m-1)*j),q**((4*m-1)*j)
def opening_tip_sq(A,B,r=F(1)):
    assert 0<r<=1<=A<=B
    if B*r<=A*A:return (B-r)**2
    return (B*B-A*A)*(A*A-r*r)/(A*A)
def support_opening_at_least(A,B,u,target):
    # Exact (1+y u)>= target sqrt(A^2+(B^2-A^2)u^2) in tip branch;
    # in tangent branch original ellipse support is preserved exactly.
    uc2=A*A*(A*A-1)/(B*B-A*A)
    if u*u<=uc2:return True
    y2=opening_tip_sq(A,B);H2=A*A+(B*B-A*A)*u*u
    D=target*target*H2-1-y2*u*u
    return D<=0 or D*D<=4*y2*u*u
for m,k,N in [(1,100,31),(2,200,41),(4,400,51),(8,800,61)]:
    E=F(1,m);delta=E*E/F(100000*k);r=1-delta
    q=1+F(1,k)
    for j in range(1,N):
        A,B=axes(m,q,j)
        assert B*r>A*A
        assert r*B>1
        assert (r*B-1)**2>opening_tip_sq(A,B,r)
        # the rational support deficit lower bound
        kap=q**j
        lb=B*(1-1/kap)**2/(2*A*A*(B-1))
        assert lb>3*delta
    # One large gap: exact opening loss <= δ/16 along long tip;
    # previous shape support contribution <=δ/4 by all directions.
    J=40
    A,B=axes(m,1+F(1,m),J)
    kappa=(1+F(1,m))**J
    ub=B*(1-1/kappa)**2/(A*A*(B-1))
    assert ub<delta/16 and 1/A<F(1,4)
    for j in range(101):
        assert support_opening_at_least(A,B,F(j,100),1-delta/16)
    # Local repair from valid differential envelope:
    # alpha<=E² and support loss <= alpha(1−1/max_axis_ratio).
    L=16*m*100000*k
    Al,Bl=axes(m,1+F(1,L))
    assert E*E*(1-1/Bl)<delta/4
    print("E",E,"delta",delta,"forbidden_pair_gaps",N-1,"actual_pairwise_incomparable_stock_size",N,"opening_direction_controls",101,"local_budget_ok")
print("All exact quantitative near-outer chain-width controls passed.")

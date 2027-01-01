# A seven-point canonical D=2 counterexample to universal head-poor mass and actual overlap caps

This is a genuine ordinary ES geometric table counterexample to two tempting intermediate bounds, NOT to D2 weighted inequality or the ES conjecture. Consider P_i=(i,y_i) for zero-based i=0,...,6 with
  y=(7,6,6,0,2,3,9),
  E=(0,1,2,2,3,3,3), F=(2,2,2,2,2,1,0),
  t=E+F-2=(0,1,2,2,3,2,1).
Every ordered triple determinant is nonzero. Some disjoint secants are parallel, which commute in the descending scan; the true point geometry is GP. The following exact literal ranks (entries below the diagonal omitted) certify legality and the canonical table:
```
U
0 1 2 1 2 2 3
  0 1 1 2 2 3
    0 1 2 2 3
      0 1 1 2
        0 1 2
          0 1
            0
C
0 1 1 2 2 2 1
  0 1 2 2 2 1
    0 1 1 1 1
      0 1 2 1
        0 1 1
          0 1
            0
```
Thus u=(0,1,2,1,2,2,3), v=(2,2,1,2,1,1,0), and all E>=u,F>=v, F_i+E_j>=U_ij+C_ij+1. Singleton i=0 of fee zero and v_0=2 already gives D_W>=2; the table gives <=2. Moreover the exact forward DP d_i=max(u_i,max_{h<i}(d_h+U_hi+C_hi-1-t_h)) is precisely E, so this is also the minimal-E canonical potential choice.

Run the actual descending secants and reverse the decreases. Its final coordinates and reverse unit words W_i from those coordinates to (E_i,F_i) are
```
i   r s   W
0   0 2   empty
1   0 1   HV
2   0 1   HHV
3   1 0   VVH
4   1 0   VHVH
5   2 0   VH
6   3 0   empty
```
The strict comparisons at each actual edge and the full U,C counts are checked independently in the native script. A head-poor label reaches M=(1,1) after the first reverse unit, hence actual sorted-head tails T for L={1,2}, R={3,4} are respectively V,HV and VH,HVH. There are exactly two prefix collisions: 1--3, 2--4. G itself is the full K2,2 on those labels. In each of the two collision components the longer cylinder is contained in the shorter, so the exact duplicated dyadic mass is 2^-t3+2^-t4=1/4+1/8=3/8. This exceeds the proposed global cap 1/4 (which is true in the narrower complete-bipartite two-zero-anchor min-fee subclass of the previous packet). The total head-poor mass is 1/2+1/4+1/4+1/8=9/8>1, refuting another possible shortcut to D2. The global whole-table mass is 23/8, below three; no conjectural bound is violated.

At N=3, A=3 the exact collision coefficient is 2 (one copy from each longer label), whereas the globally proposed cap binom(N-2,A-2)=1. Equivalently at any N>=3 the overlap polynomial is z^2(1+z)^(N-2)+z^3(1+z)^(N-3). This sharpens the counterexample from a uniform excess to an every-padding coefficient excess. The unique zero fee is the leftmost anchor E0=0,F0=2; the rightmost j is not zero. Thus merely allowing one positive-fee terminal beyond a zero anchor invalidates the universal overlap bound.

For comparison, if the overlap-leaf stock {3,4} is given shifted ranks E_i-2,F_i-2, its residual ranks are (0,0),(1,0); this violates the ordinary local cap bound of one at the first point. Its shortened words after deleting one H,V are the empty prefix and H, which cannot both be in a prefix-free code. Thus both the proposed universal induced-stock rank and arbitrary one-H-one-V deletion strategy for overlap leaves also fail, on this same seven-point example.

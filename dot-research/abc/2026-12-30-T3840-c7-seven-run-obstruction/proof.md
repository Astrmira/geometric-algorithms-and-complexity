# A quantitative obstruction to collapsing the seven-run core of four 24-label targets

This is a method limitation and a useful positive control, not a global
nonrealizability theorem. The four target words are 121-letter, 24-label
abstract descendants of the longer 26/27 targets, reachable from the two
new exact 23-label banks. Reverse time and relabel when needed. In all four
targets, there are four distinguished labels D,Q,R,W with the same projected
word (consecutive equal projected labels compressed):

    D Q D R D R Q W Q W R W.

The first seven letters occur as a consecutive local block in the full
word. The later Q between two W's is within the first W-run of the R/W
projection R W R W, with an actual R sample afterward. The exact positions
for every full word are recorded and checked.

## 1. A general compact degeneration obstruction

Suppose a sequence of actual finite cubic banks realizes these strict
samples. Assume the coefficients converge to finite values, the seven
local sample times converge to one real x, and the later WQW event and
a later R sample have finite limiting times y,z>x (possibly y=z).
Assume only the R/W projected four-run signs remain strict in the limit,
including the two W samples bracketing the later Q event. The other old
pairwise signs may degenerate.

Then the family cannot exist. Both pairwise differences p_R-p_D and
p_Q-p_D have three distinct real roots in the local interval, because
their projections there are DRDR and DQDQ respectively. Their limits
are scalar multiples of (t-x)^3, possibly zero, by the cubic factorization
with all three roots converging to x. Thus p_Q-p_R in the limit is also
a scalar multiple of (t-x)^3. At the later Q time y, the weak limiting
sign is p_Q>=p_R; at the later R time z it is p_R>=p_Q. Since both y,z>x,
the multiplier must be zero. Therefore p_Q=p_R identically in the limit.
But the strict RWRW projection forces exactly three roots of p_W-p_R,
one strictly between each consecutive pair of runs, and no other roots.
Consequently p_W>p_R throughout the closed interval between the two
bracketing W samples in the first W-run. The limit Q sample lies in
this interval and requires p_Q>=p_W. Contradiction.

This rules out any outer-scale clone of R into R,Q with all those parent
strict signs retained, including the simple two-scale method in which
D/R have a triple contact and Q/R differ by a vanishing perturbation.
It also covers simultaneous D/R and D/Q collapse without assuming either
pair has a nonzero limiting leading coefficient. It does not exclude
finite width or a different simultaneous degeneration that loses one
of the R/W strict signs.

## 2. Quantitative finite-span form

Let all seven local samples belong to [x-e,x+e], e>0. Let y be the later
Q sample inside the first W-run, and z>=y the later R sample. Write
d=y-x>0 and B=z-x>=d. Suppose e<=d/2. Define
M=|a_Q-a_D|+|a_R-a_D|>0 for the cubic leading coefficients, and
mu=p_W(y)-p_R(y)>0 (the RWRW projected signs imply positivity throughout
the first W-run). Then necessarily

    e >= 2 mu d / (27 M B^3).

Indeed the two local four-run differences have three simple roots in
[x-e,x+e], so they are leading coefficient times a monic three-factor
product. For s=t-x>=d,
the difference between the product and s^3 is at most
3e(s+e)^2 by telescoping one factor at a time. Thus
p_Q-p_R=(a_Q-a_R)s^3+E(t), |E(t)|<=3Me(s+e)^2.
Q beats R at y and R beats Q at z, hence
|a_Q-a_R|<= (27/4)Me/d using e<=d/2.
At y,
mu <= p_Q(y)-p_R(y)
   <= (27/4)Me B^3/d + (27/4)Me B^2
   <= (27/2)Me B^3/d.
This proves the bound. In particular no normalized family can arbitrarily
collapse just the seven-run cluster while maintaining a fixed positive
R/W gap and macroscopic far-time separation.

## 3. Independent true physical controls

The obstruction is not a forbidden four-label word. The stored explicit
rational four-cubic bank realizes the full literal 12-letter projected
word ABACACBDBDCD on the entire real line. Integer sample checks give
36 strict comparisons. Exact rational isolation finds 16 simple pairwise
roots, with one shared rational root, hence 15 distinct root positions
and 16 cells. The exact cell winners reproduce all 12 runs; no hidden
additional run. A rational projective time reparametrization
t' = t/(1-3t/4), with the compensating positive homogeneous cubic
denominator, supplies an actual finite-bank test satisfying e<=d/2 and
the quantitative inequality in section 2.

A local cubic/quadratic model for the 7-run block alone also exists:
R=0, D=-u^3+3u^2/2+u-3/4, Q=29u^2/8-47u/8-57/4. At integer
u=-3,...,3 the upper winners are DQDRDRQ with minimum strict gap 3/4.
Thus the problem is the coupling to a distant old four-run pair, not a
failure of this local three-label pattern.

Run `python check.py` (SymPy) for the explicit real geometric controls,
including all four label mappings. These results are separate from any
search failure on the full 24-label words.

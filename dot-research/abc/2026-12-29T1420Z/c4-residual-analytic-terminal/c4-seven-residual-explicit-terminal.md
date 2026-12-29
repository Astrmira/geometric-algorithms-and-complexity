# Explicit boundary descent in the compressed residual geometry

This is a stronger and simpler terminal certificate for the **formal compressed necessary model** of the A=H residual type. It replaces the five-dimensional implicit continuation by explicit formulas and applies directly after t-normalization, with no need to reconstruct t or v. It does not yet prove that all surviving global candidate boxes meet its terminal hypotheses.

Use compressed variables (C,U,x,z,p,F6,A,Lc,D_H,W), with A=Bp−1>0,Lc=Dz−1>0, as in `c4-seven-residual-234.md`. Here set V_6=F6 q6,L and P=z−2U+C/z. Near the limiting optimum z≥(C+1)/2. The exact compressed necessary constraints can then be written as five nonnegative slacks, plus nonnegative A,Lc:
```
c1=1−D_H,
c2=1+C−z−C/z−Lc P,
c3=F6 q6,H−B q0,H,
c4=B q0,L−(1+ell)F6 q6,L−ell D q1,L,
c5=E−V_6,
B=(1+A)/p, D=(1+Lc)/z, ell=(p+x)/(z−x),
E=x(C−1)−2C+2U.
```
They are the same actual residual slacks in the formal t=v=1 chart, not an assumption that a physical t<1 can be set equal to 1 while preserving actual sites. Their necessity after compression was proved separately. Choose free variables **C,U,x**.

## Explicit recovery of the dependent variables

For given free variables and seven nonnegative slack/open inputs (c1,...,c5,A,Lc) define
```
D_H=1−c1,
a_z=1+Lc, B_z=C−1+2Lc(C−U)+c2,
A_z=C[c2+Lc(C+1−2U)],
δ=C−z = 2 A_z/[B_z+sqrt(B_z²−4 a_z A_z)],
z=C−δ.
```
This is the smaller δ root of the exact quadratic obtained by multiplying c2 by z. It is the correct root when z>sqrt(C), since the product of the two z roots is C. In the terminal free box below x>sqrt(C) and physical z>x ensure that branch. Unlike the naive z quadratic expression, this formula gives δ=0 exactly when the two associated inputs vanish.

Next
```
V_6=E−c5, F6=V_6/(x²−2Ux+C), P=z−2U+C/z,
T=x(C−1)−2C+z+C/z−c5+Lc P,
B1=T/(z−x),
a_p=1+A−B1,
b_p=2UA+2C−x(C−1)+c5−c4−xB1,
c_p=(1+A)C,
p=2 c_p/[−b_p+sqrt(b_p²−4 a_p c_p)].
```
The last identity is the unique positive root of the quadratic a_p p²+b_p p+c_p=0 obtained from the c4 equality, whenever a_p<0. The displayed coefficient simplifications cancel the shear term exactly. Finally
```
W=[F6(x²+D_H)−(1+A)(p+D_H/p)−c3]/
                           [2(F6 x+1+A)].
```
This is simply the c3 equation solved linearly. These explicit formulas recover every actual compressed state satisfying the slacks and the stated root/positivity conditions.

At zero slack/open inputs they simplify to
```
D_H=1, z=C,
p=(C−x)/(C x−2C+1),
F6=[x(C−1)−2C+2U]/(x²−2Ux+C),
W=[F6(x²+1)−p−1/p]/[2(F6 x+1)].
```
For the p identity, the zero-input quadratic after multiplication by C−x factors exactly as
```
−(C+p)(C p x−2C p−C+p+x)=0.
```
These are exactly the source boundary-family equality equations identified in `c4-seven-residual-boundary-transfer.md`. Consequently the explicit interpolating path from the actual slack vector to all-zero is an admissible algebraic equality-solving path, not a merely implicit local continuation.

## Certified terminal box

The exact rational interval free center enclosures are
```
C in [49981863/10000000,19992747/4000000],
U in [39294659/50000000,15717867/20000000],
x in [79816527/25000000,63853237/20000000].
```
Expand all three by ±1/1000. Allow each of the **seven** slack/open inputs independently in [0,1/1000]. The checker constructs the explicit formulas in standard-library Fraction interval automatic differentiation, using outward integer square-root bounds. For the entire product box it verifies valid discriminants, a_p<0, positive denominators, z−x>0, p,F6, D_H and both metric determinants positive. In this free box x²>C uniformly, hence the physical z>x selects the correct quadratic branch.

The exact derivatives of F=(C+D_H−2UW)²/[(C−U²)(D_H−W²)] in each of the seven inputs have strictly positive outward intervals:
| input | lower | upper |
|---|---:|---:|
| c1 | 3.36755089 | 4.18969299 |
| c2 | 0.50291316 | 0.97658266 |
| c3 | 0.36533040 | 0.49304613 |
| c4 | 0.05732072 | 0.09477345 |
| c5 | 0.13621819 | 0.28815972 |
| A | 0.01385834 | 0.53591192 |
| Lc | 2.68142402 | 5.15195997 |

Decreasing all seven nonnegative inputs proportionally to zero while holding free C,U,x fixed stays within this validated box and decreases F strictly if any input is positive. At the all-zero endpoint, the displayed explicit equality solution maps to the source family. The replay also proves its strict admissible domain inequalities 0<k<M<1, u=k−w²>0, Z>M, metric positivity, by direct rational interval substitution across the free box. Thus F_endpoint≥F_circle by the source stationary minimum theorem. For an actual distinct-point residual configuration A,Lc>0, giving F>F_circle.

This establishes a **terminal prune for any global compressed candidate interval** whose free variables fit the three free box bounds and whose physical slacks/open inputs are bounded above by 1/1000, even if individual dependent coordinates do not fit the older small inner box. It is not necessary to prove separately that the physical t and v are near 1, or reconstruct a tiny full twelve-dimensional neighborhood.

Exact replay: `python3 c4-seven-residual-explicit-terminal-replay.py`; independently executed exit 0. A global exterior interval proof can use this validated terminal condition at G equal to any rational upper enclosure of g_circle, while claiming exclusion only of actual g≤g_circle. The remaining global task is certifying that every surviving compressed state satisfies (or is eliminated outside) this terminal box.

**Expanded terminal certificate:** exact adaptive subdivision of the three free-variable intervals enlarged to ±1/200=0.005 (same seven-input [0,1/1000] bounds) closes on 128 leaves, depth 7. All seven derivative lower bounds remain positive, including the smallest A-derivative >0.00959063. The source-domain test is performed on each leaf separately. Run `python3 c4-seven-residual-explicit-terminal-expanded-replay.py 1/200 1/1000`; complete compact tree and derivative intervals in `c4-seven-residual-explicit-terminal-expanded-005-result.json`. This enlarges the certified terminal free domain fivefold.

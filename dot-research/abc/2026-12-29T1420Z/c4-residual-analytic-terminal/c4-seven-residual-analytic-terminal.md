# Analytic signs enlarge the explicit residual terminal region to free ±0.05, slacks/openings ≤0.01

Use the same explicit seven-input compressed physical graph and free variables C,U,x of `c4-seven-residual-explicit-terminal.md`. Instead of enclosing nine derivative expressions by automatic differentiation, the following exact scalar signs factor the physical descent. They allow an order-of-magnitude larger terminal box.

Write D=D_H, L=1+Lc, A_b=1+A, V=F6 q6,L, P=z−2U+C/z, ell=(p+x)/(z−x), q0,H=p²+2Wp+D, etc. Let f=F6. The explicit root formulas ensure all five slack equalities, p>0,f>0,z>x, D>0 and metric positivity. Assume the following additional strict inequalities (all certified on every leaf below):
```
z²>C, p²<D, p²<C, P>0,
S_W=2UD−W(C+D)>0,
S_z=V+L[x−2U+2C/z−Cx/z²]>0,
S_A=C−D+(CW−DU)/p+(U−W)p>0,
S_D=C−D+2W²−2UW+2 W_D S_W>0,
W_D=(f−A_b/p)/(2(fx+A_b)).
```
The positive slack and opening effects now follow analytically.

The objective F_rel=(C+D−2UW)²/[(C−U²)(D−W²)] satisfies
```
∂_W log F_rel = −4U/(C+D−2UW)+2W/(D−W²)<0
```
precisely when S_W>0. With p,f fixed, the H slack equation gives
```
W_p = A_b(D/p²−1)/(2(fx+A_b))>0,
W_f = q6,H/(2(fx+A_b))>0,
W_A = −q0,H/[2p(fx+A_b)]<0,
W_{c3} = −1/[2(fx+A_b)]<0.
```
The partials hold other direct arguments fixed. The total W_D above is affine in D because p,f,z do not depend on c1=1−D. Direct differentiation gives the sign of d(log F_rel)/dD as the sign of
```
D−C−2W²+2UW−2 W_D S_W = −S_D<0.
```
Thus c1 and c3 strictly increase the objective.

For the p root, use the exact owner-16 equality
```
A_b (p+2U+C/p) = V+c4+ell(V+L P).
```
Its implicit negative p derivative (left minus right) is −g_p, with
```
g_p=A_b(C/p²−1)+(V+L P)/(z−x)>0.
```
Therefore p_{c4}=−1/g_p, p_f=−(1+ell) q6,L/g_p, and p_A=q0,L/(p g_p). The partial derivative p_z is positive because the derivative of (V+LP)/(z−x) has numerator −S_z. The compressed c2 equality has derivative −L(1−C/z²)<0 in z, so increasing c2 decreases z; increasing Lc decreases z as well and directly increases the right side of the p equation by ell P. Consequently p decreases under each of c2,c4,Lc; W decreases and F_rel strictly increases.

For A the total W derivative is negative iff
```
g_p q0,H > A_b (D/p²−1) q0,L.
```
This follows by the exact algebraic identity
```
(C/p²−1)q0,H − (D/p²−1)q0,L = 2 S_A.
```
The remaining positive term of g_p only helps. Thus the actual total A derivative makes W decrease and F_rel increase.

For f the total W derivative is positive iff
```
g_p q6,H > A_b (D/p²−1)(1+ell) q6,L.
```
But the exact nonnegative c3,c4 constraints give f q6,H≥B q0,H and B q0,L≥(1+ell) f q6,L, with B=A_b/p. Hence q6,H≥(1+ell)q6,L q0,H/q0,L. The preceding strict A inequality therefore implies this f inequality. Increasing c5 decreases f=(E−c5)/q6,L, so W decreases and F_rel strictly increases. This proves all seven monotonic signs using only the displayed scalar tests, without interval estimates on a small difference of derivatives.

## Exact enlarged terminal certificate

The standard-library Fraction replay uses the explicit dependent-variable formulas, including the rationalized delta-root and exact cancellation of U terms, to verify the above signs. Each free leaf is also independently checked for the admissible source domain at all-zero inputs. Expand the same three exact root free intervals by **±1/20=0.05**; allow each of the seven independent nonnegative slack/open inputs throughout **[0,1/100]=[0,0.01]**. Exact adaptive bisection of free variables alone proves every scalar sign strictly positive on 234 leaves (233 splits, max depth 11). Notably S_W≥72337/100000000>0, S_A≥17979/1250000>0, S_D≥29689709/50000000>0. All other positive-factor lower bounds are recorded in the JSON. Every square root is an outward rational integer-isqrt enclosure.

This region is ten times wider in free variables than the expanded AD terminal box and ten times wider in each slack/open input. For any actual compressed A=H state in it, proportionally decreasing the seven inputs to zero leaves the validated explicit branch, strictly decreases F_rel because A,Lc>0, and reaches the published admissible source family with F_rel≥F_circle. It is therefore a much larger exact terminal exclusion region for g≤g_circle, without any independent continuation argument.

Replay:
```
python3 c4-seven-residual-analytic-terminal-replay.py 1/20 1/100
```
The replay completed exit 0; full subdivision tree and signed scalar minima are in `c4-seven-residual-analytic-terminal-result.json`. This does **not** yet certify that every global surviving box lies in this terminal region. Its domain and signs can be applied directly by a global exact physical checker.

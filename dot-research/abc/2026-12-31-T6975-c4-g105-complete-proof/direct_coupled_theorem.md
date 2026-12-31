# Direct coupled reciprocal metric interval certificates

The exact rational direction-consistency criterion now yields finite rational-angle branch covers, not merely separate tangent windows. This packet checks the scale equality and directed quartic row alignment **directly**.

All chart angles are normalized in units of π. For a chord e choose sign σ∈{−1,1} and an open positive motion rectangle a∈(a_l,a_h), b∈(b_l,b_h), with a=−σu_e, b=σv_e and a_h+b_h<1/2. Membership entails the actual local opposite-sign conditions, so no separate sign assumption is hidden.

## Exact scale interval

Let P=tan(πa), Q=tan(πb), K=P/Q, Z=PQ. The exact scale invariant is

    C=r+1/r=(K+1/K+2Z)/(1−Z).

Monotonicity of tan on (0,1/2) normalized gives outward rational P,Q endpoint bounds. Product and ratio intervals for positive quantities give Z in [zl,zh]<1 and K in [kl,kh]. The minimum of K+1/K on that interval is 2 if it contains 1, else the lesser endpoint value; the maximum is the greater endpoint value. The displayed expression is increasing both in Z and in the value K+1/K, so this produces a rigorous enclosing interval for C. If the lower interval endpoint for one chord exceeds the upper endpoint for another, they cannot share a reciprocal scale. Also if one chord's lower endpoint exceeds R+1/R, it cannot occur under the bound r≤R.

## Direct directed-axis determinant/dot interval

For any nonaxis chord, the directed quartic row E is parallel with a positive proportionality factor to

    R(2π x_e) e_e,
    e_e=(-2σ sin(πa) sin(πb), sin(π(a−b))),

where x_e is its midpoint direction and σ=sign(v_e) is the selected motion sign. This follows exactly from the prior identity E=σC, with C direction R(2πx_e)(B,−A), A=sin(π(u+v)), B=2sin(πu)sin(πv). For two chords e,f, write δ=x_f−x_e, and let D=det(e_e,e_f), H=e_e·e_f. Their actual directed rows must satisfy

    det(e_e,R(2πδ)e_f)=cos(2πδ) D+sin(2πδ) H=0,
    e_e·R(2πδ)e_f=cos(2πδ) H−sin(2πδ) D>0.

Thus the verifier uses two positive motion rectangles and one δ interval in [−1,1], evaluates both expressions using ordinary outward rational interval arithmetic, and accepts the obstruction only if determinant interval excludes zero OR dot interval has nonpositive upper endpoint. This tests the genuine common axis including its orientation rather than testing only undirected rank 1; no independent axis guesses are used. It also avoids needing absolute direction-angle boxes (only their difference).

## Fully rational replay and exact linear prefix cover

Machin's identity with alternating rational arctan estimates proves π lies between 3141592653589793/10^15 and 3141592653589794/10^15. Rational Taylor evaluations at the midpoint of that π bracket use sine degree 47, cosine degree 46, Lagrange remainder bound |x|^48/48! or |x|^47/47!, and the additional global derivative bound 1 times pi rounding error. On the normalized interval [−1/2,1/2] sine is monotone, so use exact endpoint intervals. At general normalized values in [−2,2], center evaluation plus the derivative bound π_hi times half-width encloses the full interval. Tan is evaluated by positive cosine division. All intervals use only rational arithmetic.

A valid local scale contradiction has 4 strict box premises; common-scale separation has 8; common directed-axis separation has 10 (including two for δ). Each premise is a linear inequality in existing chart variables. Their strict conjunction is impossible. Prefix children impose the weak complement of the current premise and weak versions of all previous premises. They cover every real physical configuration, including all box boundaries; no floating computation is used in verification. The payload consists solely of chord indices, ± signs and rational box endpoints. This is a rigorous coupled refinement, not a substitute for actual point-stock and owner feasibility. Search may propose boxes numerically, but only these verified interval obstructions are admitted.

The independent replay evaluates actual common metrics at rational reciprocal scales, actual rational signed slopes, multiple exact rational-frame rotations, and independently checks that true C is contained and actual determinant/dot compatibility is never excluded. It additionally constructs genuine distinct scale, wrong axis, and orthogonal-axis swap negative cases. Strict finite certificate search performance is a separate empirical question.

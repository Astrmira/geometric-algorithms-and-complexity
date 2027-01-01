# 263. The critical reverse-bit trace already fails on every fixed affine image of its saddle stock (without re-embedding the abstract labels)

This is a genuine actual-ball obstruction at the *single* critical level, different from the multi-level abstract sign-rank obstruction (260). It concerns the natural geometric saddle data stock itself, not arbitrary physical re-embeddings of the reverse-bit label set. In particular it does not disprove the critical existential conjecture recorded with packet 262.

## 1. Statements

Fix a base b>1 and word length n. For each binary word w=(w_1,...,w_n) let

    X_w = sum_(i=1)^n w_i b^(-i),
    Y_w = sum_(i=1)^n w_i b^(-(n+1-i)),
    p_w=(X_w,Y_w,X_w Y_w) in R³.

The labels are distinct (for b>=2 the X reading alone is injective on finite words; for b>1 below 2 it need not be, but the argument below only uses specified finite configurations, and the labelled formulation is sufficient). We use the combinatorial critical signed-band query x=y=0...0. Its desired trace consists exactly of words with two ones in adjacent positions. Indeed if the first one is at i and the last one at k, then i+j=i+n+1-k=n iff k=i+1, and both mismatch data bits are one. The original base-eight annular slab/shell construction therefore has exactly this actual critical trace; for other b we use the explicitly prescribed combinatorial trace regardless of a shell gap.

**Theorem A.** For b=8 and every n>=6, no actual ordinary ball, open or closed, on the untransformed saddle stock p_w has this critical trace.

**Theorem B.** Fix any b>=2 and any fixed invertible affine map M p+t of the saddle stock into real three-space (M may be arbitrarily anisotropic). For every sufficiently large n, no actual ordinary ball on the affinely transformed stock has the specified critical trace. More generally the proof is an obstruction for any fixed b>1 with labelled points, whether or not all unused labels are distinct.

The required threshold in B may depend on b and M but not on the query sphere. The proof does not allow arbitrary n-dependent affine distortions of unbounded size, nor arbitrary nonlinear re-embeddings. The actual shell trace remains valid in the original base-eight geometry. Constructing a single ordinary critical ball table on a different stock is still open.

## 2. Genuine ball powers and reversal symmetry

On a finite stock any exact ordinary-ball trace can be strictified as in 260 (shrink an open ball slightly, expand a closed ball slightly). Both desired and undesired labels exist here. For the untransformed saddle the resulting ordinary ball power is

    F(X,Y)=a+b1 X+b2 Y+b3 v-(X²+Y²+v²), v=XY.

For the fixed affine transform P=M(X,Y,v)+t, the same power in latent variables is

    F(X,Y)=a+l·(X,Y,v) - (X,Y,v)^T Q (X,Y,v), Q=M^T M

with the linear and constant parts absorbing the translation and center. Q is positive definite and fixed for every possible query ball; only the linear/constant part can depend on the query.

The desired trace and the full label set are invariant under word reversal, which exchanges X,Y. Hence if an exact strict separator F existed, its reversal average

    F_sym(X,Y)=[F(X,Y)+F(Y,X)]/2

would retain every sign. We use this only as a necessary linear-separation condition; the averaged expression need not itself have been a physical ball in the fixed affine image. Its symmetric quadratic form has coefficient a0=(Q11+Q22)/2>0 on both X² and Y², a shared coefficient on Xv and Yv, and fixed positive coefficient on v². Write

    s=X+Y,   v=XY,
    q=s²+g s v+h v²,

where g is a real constant, h>0, depending only on Q. After dividing F_sym by a0, absorb the multiple of v arising from X²+Y²=s²-2v and the XY cross term into its linear coefficient. The averaged separator is then a linear functional with constant term on (s,v,q), with negative coefficient on q. For the identity transform g=0,h=1. Therefore if the convex hulls of the desired and undesired labelled features (s,v,q) intersect, no such exact actual ball can exist.

We construct an intersection using just three desired words and three undesired words plus their reversal partners. No test on a continuously filled Cartesian product is required.

## 3. Normalized feature coordinates and the excluded mixture

First take even n=2m. Put δ=b^-m and C=1+1/b. Use upper-case S=s/δ, V=v/δ² for normalized feature coordinates. Let e_i denote the word having a single one at position i. All the following words are actual labels in the non-Cartesian reverse-bit stock:

Desired adjacent pairs:

    A = e_m + e_(m+1):
        S_A=2C, V_*=C².
    B = e_(m-1) + e_m:
        S_B=C(b+1/b), V=V_*.
    F = e_1 + e_2:
        S_F=C(b^(m-1)+b^(-(m-1))), V=V_*.

Here m>=3 makes the three different, and S_A<S_B<S_F except equality of the last two possible at m=2, which is excluded. In particular S_F→infinity as m→infinity. Every adjacent pair has the same normalized product V_*.

Undesired words:

    U = e_m:
        S_0=C, V_0=1/b.
    U' = e_(m-1):
        S'_0=b+b^-2, V_0=1/b.
    Z = e_m + e_(m+2):
        S_2=(b+1)(1+b^-2)=S_B,
        V_2=b(1+b^-2)^2.

The gap-two pair exists for m>=2 and is not adjacent, so Z is truly outside; the singletons are also outside. The displayed coordinates follow by directly summing their one or two binary digits: for example Z has X/δ=1+b^-2,Y/δ=b+b^-1.

Set

    lambda = (V_*-V_0)/(V_2-V_0)
           = b/(b²-b+1) ∈ (0,1).

Indeed V_*-V_0=(b²+b+1)/b² and
V_2-V_0=(b²+b+1)(b²-b+1)/b³. The λ-mixture of Z with weight λ and U with weight 1−λ has mean V=V_*. It also has mean S exactly S_A, because

    S_2-S_0 = b+b^-2,
    lambda (S_2-S_0)=C.

These two simultaneous identities are the key mechanism: the centrally placed one-sided adjacent-pair branch and the neighboring forbidden branch share the same first two averaged symmetric coordinates.

Now fix a small constant t0∈(0,1), moving a fraction t0 of the singleton weight from U to U' while leaving Z weight unchanged. Use the excluded convex mixture E with weights

    U: (1-lambda)(1-t0),
    U':(1-lambda)t0,
    Z: lambda.

Its mean V is still V_*. Its mean S is

    Sbar = S_A + u,
    u = t0 (1-lambda)(S'_0-S_0) >0,

since S'_0-S_0=(b-1)(1-b^-2)>0. Write

    D0 = E[S²]-S_A²,
    C_sv = E[S V]-Sbar V_*,
    C_vv = E[V²]-V_*².

These are constants depending only on b and the chosen t0. At t0=0, u=0 and D0 is strictly positive: it is the variance of the distinct S_0,S_2 under a nontrivial mixture with mean S_A. By continuity choose t0 small enough that

    0<u<S_B-S_A,      D0>(S_A+S_B)u.                         (1)

The actual mean q of the excluded mixture, with g,h as in section 2, has the expression

    q_E = δ² E[S²] + g δ³ E[S V] + h δ⁴ E[V²].

## 4. Two desired mixtures bracket the excluded mean

Use the convex combination of A and B whose mean S is Sbar (possible by (1)), and likewise of A and F whose mean S is Sbar (possible for large m). Both have mean V exactly V_*, since every desired adjacent point has that normalized product. Their q coordinates are the low and high chord values

    q_low  = δ²[S_A²+(S_A+S_B)u]
              +g δ³ Sbar V_*+h δ⁴ V_*²,
    q_high = δ²[S_A²+(S_A+S_F)u]
              +g δ³ Sbar V_*+h δ⁴ V_*².

This follows from the elementary second-moment identity for a linear mix of two scalar points A and B at mean A+u: its mean square is A²+(A+B)u. The analogous formula holds with F.

Subtract the common g,h terms and divide by δ². The condition that q_E is between these two chords is precisely

    (S_A+S_B)u <= D0 + g δ C_sv + h δ² C_vv
                                  <= (S_A+S_F)u.              (2)

Since g,h are fixed constants, the central quantity tends to D0 as m→infinity. The lower inequality is strict for all sufficiently large m by (1). The upper bound tends to infinity since S_F→infinity and u>0, hence is also strict eventually. This proves (2) for any fixed b>1 and fixed affine quadratic form. The excluded mixture E and the two included chord mixtures have identical mean s=δ Sbar and v=δ²V_*; since q_E is between q_low and q_high, a further convex mixture of the two included chord mixtures has exactly the same q as E. Thus the convex hulls of the actual symmetric features intersect. Section 2 rules out a genuine ordinary 3D ball. This proves the even-length assertion of Theorem B.

We can make the identity-transform base-eight threshold explicit. For b=8 take t0=1/16. The exact constants are

    C=9/8, S_A=9/4, S_B=S_2=585/64,
    S_0=9/8, S'_0=513/64,
    V_0=1/8, V_*=81/64, V_2=4225/512,
    lambda=8/57.

Direct rational substitution gives

    1/3 < u < 1/2,
    10 < D0 < 12,
    0 <= C_vv < 10.

These are also checked independently by exact rational arithmetic. For every m>=3, S_F≥72 and δ²<=8^-6. With g=0,h=1 the central quantity in (2) lies strictly between 10 and 13. Its lower chord bound is <(9/4+585/64)/2<6, while its upper bound is >(9/4+72)/3>24. Thus (2) is strict for every m>=3, proving the even-length assertion of Theorem A.

### Odd word lengths

For n=2m+1 set δ=b^-(m+1), C=1+1/b. In the same normalized symmetric coordinates the three desired words can be chosen as

    A=e_(m+1)+e_(m+2): S_A=b+2+1/b, V_*=b+2+1/b;
    B=e_(m-1)+e_m:     S_B=C(b²+1/b), V=V_*;
    F=e_1+e_2:         S_F=C(b^m+b^(1-m)), V=V_*.

For m>=3, S_A<S_B<S_F, and S_F→infinity. The excluded central singleton U=e_(m+1) has S_0=2,V_0=1, while the symmetric gap-two pair Z=e_m+e_(m+2) has S_2=2(b+b^-1),V_2=(b+b^-1)². Here

    lambda=(V_*-1)/(V_2-1)=1/(b+b^-1-1) in (0,1).

The U/Z mixture with this weight on Z has mean V=V_* and mean S=4, because lambda(S_2-2)=2. Since S_A>4, shift some singleton mass to the excluded singleton U'=e_(m+1-J), for a fixed positive integer J chosen sufficiently large and m>=J. Its normalized S'_0=b^J+b^-J can be made arbitrarily large, with V still 1.

Choose a constant u in (0,S_B-S_A), and set

    t0=(S_A+u-4)/[(1-lambda)(S'_0-2)].

For sufficiently large fixed J this lies in (0,1). Moving fraction t0 of the singleton mixture to U' gives the desired mean Sbar=S_A+u and still mean V_*. Moreover the increase in its mean S² relative to the central U/Z mixture is exactly

    (1-lambda)t0[(S'_0)²-4]=(S_A+u-4)(S'_0+2).

As J increases this tends to infinity. Choose J once and for all to force D0=E[S²]-S_A²>(S_A+S_B)u. Then all conditions of (1) hold with the odd-length constants, and C_sv,C_vv are fixed. As m→infinity inequality (2) follows by the identical argument. This proves Theorem B for both parities.

For the explicit base-eight identity case we can use J=2 and u=1. Then, for m>=3,

    S_A=V_*=81/8, S_B=4617/64, S_F>=576,
    S_0=2, V_0=1, S_2=65/4, V_2=4225/64,
    S'_0=4097/64, lambda=8/57,
    t0=(81/8+1-4)/[(49/57)(4097/64-2)].

Exact rational evaluation gives 0<t0<1, 400<D0<420, and 0<=C_vv<520. In the identity case g=0,h=1, δ²<=8^-8, so the central quantity of (2) is between 400 and 421. Its lower chord threshold (S_A+S_B)u is less than 83, while its upper threshold (S_A+S_F)u is greater than 586. Hence the convex intersection holds at every odd n>=7. Together with even n>=6 this proves Theorem A for all n>=6.

### Explicit original physical lift interpretation

For the identity transform, the symmetric feature intersection can be converted directly into an equality of convex combinations of ordinary lifted vectors (1,X,Y,v,||p||²): replace every word in each mixture by the equal-weight pair of it and its reversal (if a word equals its reversal this simply duplicates the same label weight). The new averages of X,Y are both half the mean of s, and v is unchanged. The actual norm squared is s²-2v+v², so the equality of q=s²+v² and v gives equality of the squared norm expectation as well. The same interpretation works for any fixed affine transform: average the two latent reversal partners before applying M,t; the squared norm expectation is governed by the symmetrized Q used above and the equal linear expectations absorb translation. This provides an explicit physical Farkas-type moment certificate, not just a failure of a particular center formula.

All desired-mixture weights are positive in the nondegenerate cases of strict (2). At common mean Sbar the two chord weights for B or F are u/(S_B-S_A) or u/(S_F-S_A); mix their chords by the q-interpolation coefficient in (0,1). Excluded weights were strictly positive by construction. Every involved word is an actual input word, not a virtual cross-probe from an enlarged Cartesian product.

## 5. Relation to prior limitations

Packet 252 obtained a same-saddle shell-to-ball obstruction on the full Cartesian product stock, using cross-coordinate probes that need not exist in the digital non-Cartesian reverse-bit sample. The present certificate uses only singletons, adjacent pairs and one gap-two word, all guaranteed to occur in that actual digital sample. It therefore fills a different gap: even the one critical query at x=y=0 cannot be converted to a single true ball while retaining this fixed physical surface stock (including every fixed affine re-embedding). The all-level sign-rank obstruction 260 concerns any physical re-embedding but requires many levels, whereas 263 concerns one level and a particular natural geometry. Neither is a proof of the other.

The main unrestricted C2 question could still have a completely different short-bit hard stock; the critical re-embedding conjecture of 262 remains open. Even for this saddle, allowing n-dependent anisotropic distortion with hδ² large invalidates the fixed-form bracketing argument, and arbitrary nonlinear re-embeddings are certainly not excluded. No general negative statement on single-scale ball hitting complexity follows.

## 6. Native verification

The independent code computes exact rationals for the base-eight constants and the actual six-word convex mixtures with reversal partners, checks the included/excluded mismatch rule, and checks equality of all five ordinary paraboloid-lift coordinates after rational affine physical transforms when the strict chord bracket criterion is attained. Every sphere power is then separated by the same moment relation independently of the candidate query. The finite controls are auxiliary; the proof above establishes all the quantified n and fixed transforms in their stated scope.

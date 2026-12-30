# One common periodic stock for the entire large-width/large-diameter convex family

For b>0 and κ≥1, let F(b,κ) be the class of **all** full-dimensional compact convex planar bodies of minimum width at least 2b and Euclidean diameter at least 2bκ. Their actual widths can be much larger than b, and their individual diameter-to-minimum-width aspects can be arbitrarily small (e.g. wide disks or squares). Let ρ_N(F(b,κ)) be the infimal density of one periodic point stock, consisting of at most N distinct cosets of some lattice, meeting every translate and every rotation of **every member** of this class. Then

    N→∞, κ/(N ln N)→∞   implies
    **N b²ρ_N(F(b,κ)) → √3/8.**

The statement holds for either open-interior or closed-body conventions. It strengthens the preceding pointwise shape-universal theorem: the same actual stock suffices for the entire indicated body class simultaneously, including shapes with much smaller individual aspects than κ. The proof uses a shared contained ellipse with common axis lengths depending only on the two lower thresholds, not on the particular K. No John-ellipse bound or arbitrary-shape trace-complexity assumption is needed.

## 1. Uniform tangent reach from the true minimum-width chord

Fix any K in F(b,κ). Let its actual half-minimum-width be B≥b and actual diameter d≥2bκ. Choose a true minimum-width normal u. As proved in the preceding shape-universal result, h_(K−K)(v)≥2B for every unit v implies 2B B_unit⊂K−K by strict separation. Thus 2Bu=p−q for actual opposite support points; their tangent coordinates coincide. Place their actual chord at (0,±B), with K⊂{|y|≤B}.

There are two independent true ways to obtain a large tangent coordinate:

1. The width of K in the tangent direction is at least its minimum width 2B. Its two tangent support values therefore differ by at least 2B, and some actual support point has |x|≥B relative to the chord coordinate zero.
2. A true diameter-realizing pair of points has transverse difference at most 2B. Hence some actual diameter endpoint has |x|≥sqrt((d/2)²−B²). The square root is real since d≥2B.

Select whichever of these actual points has greater tangent reach, and reverse the tangent sign if necessary. The resulting actual p=(X,z)∈K satisfies

    X ≥ max{ B, sqrt((d/2)²−B²) }
      ≥ d/(2√2) ≥ bκ/√2,       |z|≤B.

The second inequality is the elementary fact max(s,t)≥sqrt((s²+t²)/2). This avoids the potentially vanishing diameter-projection lower bound for wide bodies whose aspect is close to one.

## 2. A shared finite ellipse contained in every shape

Choose any 0<δ<1. As in the preceding chord-triangle proof, the actual triangle conv{(0,−B),(0,B),(X,z)}⊂K contains the genuine rectangle

    [0,δX/2] × [−(1−δ)B,(1−δ)B].

Indeed at horizontal fraction t≤δ/2 of X, the true slice includes [−(1−2t)B,(1−2t)B]. Its contained ellipse has center (δX/4,0) and horizontal/vertical semiaxes δX/4 and (1−δ)B. Both are bounded below independently of K by

    A_0=δ bκ/(4√2),       b_0=(1−δ)b.

Thus the same axis-aligned ellipse E_0 of semiaxes A_0,b_0 (with actual rigid position depending on K) fits inside all members K of the class. Its open interior lies in int K. Consequently a stock hitting every rigid motion of E_0 simultaneously hits every rigid motion of every K∈F(b,κ): for each target motion use the corresponding contained E_0 at its actual offset. This is a universal finite-body comparison, not a statement about only one shape or a common center placement.

## 3. Squeeze with the true finite-ellipse growing-budget result

Set δ=sqrt(N ln N/κ)→0, eventually in (0,1/2). Then b_0/b→1, and for sufficiently large N the horizontal axis A_0 is the major axis. Its aspect satisfies

    κ_0/(N ln N) = sqrt(κ/(N ln N))/(4√2(1−δ)) →∞.

The exactly established finite-ellipse growing-budget result yields N b_0²ρ_N(E_0)→√3/8. Since the same stock suffices for the entire class, ρ_N(F(b,κ))≤ρ_N(E_0). Conversely the class contains an ordinary ellipse of semiaxes bκ,b, whose minimum width is exactly 2b, so the general width-row necessary lower gives ρ_N(F(b,κ))≥√3/(8b²N). This lower uses only one actual member and applies under both boundary conventions. Multiplying the shared upper by N b² and squeezing proves the claimed exact asymptote.

No claim is made for the regime κ comparable to N, or for strong hitting sets restricted to data sites. This is a weak periodic full-plane rigid-motion cover of an entire geometric shape family.

## 4. Independent controls

The rational replay constructs actual long thin polygons and actual **wide bodies with individual aspect near one** which satisfy the same diameter lower threshold. For each it independently identifies the perpendicular full-width chord by actual opposite-face interpolation, finds its largest tangent reach, verifies both true tangent reach lower bounds and the common semiaxis inequalities by exact rational squared metric comparisons, and verifies physical rectangle containment. This includes the wide-body cases that were not a direct consequence of the individual-aspect comparison.

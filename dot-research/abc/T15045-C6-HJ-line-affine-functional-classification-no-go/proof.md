# Exact line-affine functional equation and an obstruction to a collinear-four-parent scalar-envelope Hales–Jewett dimensional reduction

The Dobbins–Lee construction in arXiv:2603.16298v1, Section 2.2, uses the planar drawing of Hales–Jewett words, all five affine Veronese coordinates, and a perturbation to support every combinatorial line as a facet in dimension five. Their Conjecture 1.4 concerning dimension four remains open. The following theorem does NOT disprove a four-dimensional realization. It exactly excludes a particular alternative construction mechanism: four collinear highest-wildcard parent blocks whose independent local contacts are chosen by single-scalar convex support envelopes with a shared two-dimensional ordinary affine query parameter and whose extremal support values must be affine across the four macro positions. The obstruction is purely combinatorial-functional, not a fixed polynomial dictionary or an asymptotic smoothness assumption.

## 1. Line-affine functional equation

Fix an alphabet [q], q≥2, and pairwise distinct real numbers c_1,...,c_q. Let m≥0 be the number of lower word coordinates. We have a function G_r(sigma) of one group index r∈[q] and one lower word sigma∈[q]^m. For any template T∈([q]∪{*})^m, INCLUDING templates with no wildcard, write sigma_T(r) for the word obtained by replacing every wildcard by r. Suppose:
For every T, the q-vector G_r(sigma_T(r)) is affine in c_r, with coefficients allowed to depend on T.

For each word and each digit a, let S_a(sigma)={i∈[m]:sigma_i=a}.

**Exact classification.** All such functions, and only such functions, are
G_r(sigma)=u+v c_r + sum_{a=1}^q (c_r-c_a) B_a(S_a(sigma)),
where u,v are arbitrary real constants and each B_a is an arbitrary real set function on subsets of [m], with B_a(empty)=0. These parameters are unique. The solution space therefore has dimension exactly 2+q(2^m-1).

Sufficiency is immediate but important to check for every template. If the template's wildcard set is W, then for a≠r the subset S_a(sigma_T(r)) equals its fixed-index digit-a subset, independent of r (and disjoint from W). For r=a the additional W is included in S_a, but its contribution is multiplied by c_r-c_a=0. Hence for any fixed digit a the contribution along the line is exactly (c_r-c_a) times the fixed constant B_a(fixed-index digit-a subset) for ALL r, including r=a where both are zero. It is affine in c_r. The base u+v c_r is affine as well.

## 2. Two-supercoordinate exact calculation

We first prove the necessary relation for two independent coordinate blocks. This also proves the mixed-difference identity even without the full inductive classification.

On a two-coordinate alphabet, the absence-of-wildcard constraint gives
G_r(x,y)=A(x,y)+c_r B(x,y).
The single-wildcard template in x with y fixed implies
A(x,y)+c_x B(x,y)=a(y)+c_x b(y);
and with x fixed and y varying,
A(x,y)+c_y B(x,y)=e(x)+c_y f(x).
The template varying both coordinates together gives
G_r(r,r)=u+v c_r.
At x=y the preceding two equations therefore satisfy
a(x)+c_x b(x)=e(x)+c_x f(x)=u+v c_x.
These identities determine a(y)=u+v c_y-c_y b(y) and e(x)=u+v c_x-c_x f(x), without any constraint that b=f on the diagonal.

For x≠y subtract the two single-wildcard equations. Their difference is
(c_x-c_y) B(x,y)
=v(c_y-c_x)+(c_x-c_y)[b(y)+f(x)].
Since the c-values are distinct we can divide, obtaining
B(x,y)=-v+b(y)+f(x).
Substitute to get
A(x,y)=u+v(c_x+c_y)-c_y b(y)-c_x f(x).
Thus for x≠y
G_r(x,y)=u+v c_r+(c_r-c_x)[f(x)-v]+(c_r-c_y)[b(y)-v].
This is the asserted separated off-diagonal expression. On each diagonal x=y the value G_x(x,x)=u+v c_x is fixed, while the whole function G_r(x,x) is affine in c_r by the no-wildcard condition; its other coefficient need not coincide with the off-diagonal decomposition. It is exactly an independent full-equality-block parameter in the classification.

The calculation applies equally to any disjoint nonempty partition of the m coordinates into two blocks S,T if we restrict to words constant equal x on S and y on T. The original templates include both block-wildcard templates and their simultaneous wildcard version, so all four identities used above apply in this supercoordinate restriction. The u,v from the fully equal word are the same for every partition.

## 3. Necessity, uniqueness, and the exact dimension in all m

For general m, the full-wildcard template yields G_a(a^m)=u+v c_a, determining u,v uniquely from any two distinct a (including m=0, when this is just the only empty-word function). Suppose m≥1.

For each nonempty proper subset S of coordinates and digit a, let T=[m] minus S, and choose any b≠a. Define
B_a(S)=[G_b(a^S,b^T)-u-v c_b]/(c_b-c_a).
This value is independent of the choice of b: the off-diagonal two-supercoordinate formula in Section 2 has exactly one surviving summand at r=b, depending only on the value a in the first block and not on b. For the full subset S=[m] similarly set
B_a([m])=[G_r(a^m)-u-v c_r]/(c_r-c_a)
for any r≠a, independent of that choice because the fixed all-equal word has an affine G_r sequence taking the value u+v c_a at r=a. Set B_a(empty)=0.

With these choices the classified expression agrees with G on every word having one distinct digit, by the full-subset definition and fixed-word affinity. It also agrees on every word having exactly two distinct digits, by the two-supercoordinate formula and definitions of both proper block set functions. Let H denote their difference. Both functions satisfy all the line-affine conditions (Section 1), so H does too, and H is zero on all words with at most two distinct digits.

Induct on the number d≥3 of distinct digits in a word sigma. For any digit a occurring in sigma, use the line template with wildcard positions S_a(sigma) and all other coordinates fixed as in sigma. At r=a the word is sigma. Choose two distinct other occurring digits b,c. At r=b and r=c the wildcard block merges into an already present digit block, so those two words have d-1 distinct digits. The corresponding H values are zero by induction. The entire template H sequence is affine in c_r; its two zeros at distinct c_b,c_c force H_a(sigma)=0. Repeat for each present a. Thus at least two distinct r have H_r(sigma)=0, and the no-wildcard affine condition for the fixed word sigma forces H_r(sigma)=0 for every r. This completes induction. For q=2 all words already have at most two distinct digits; no induction step is required.

The definitions uniquely recover every B_a(S), as well as u,v, from G. Conversely every parameter tuple satisfies the conditions by Section 1. There is no residual redundancy after B_a(empty)=0, so the dimension is exactly 2+q(2^m-1).

## 4. Disjoint-digit mixed rectangles

For any group r, any two coordinate positions i≠j, and any fixed values of the other coordinates, restrict G_r to a rectangle obtained by varying coordinate i between two distinct digits a,a' and coordinate j between two distinct digits b,b', with the two digit sets disjoint. The two-variable calculation of Section 2 applies with the other coordinates kept fixed: all those one-/two-coordinate wildcard templates are among the original allowed templates. Its fully varying diagonal with these other coordinates fixed has its own affine constants u,v, as required there. The off-diagonal expression is separable, so the rectangular mixed difference
G_r(a,b)-G_r(a',b)-G_r(a,b')+G_r(a',b')
is exactly zero. This also follows directly from the global classification: each digit's occurrence-set function can depend on at most one of the two rectangle coordinates because their value sets are disjoint. The existence of such rectangles requires q≥4, which is exactly the dimension-four Hales–Jewett alphabet.

## 5. Independent single-scalar envelope no-go, even without additive word queries

Consider the following abstract construction model for q=4 and m≥2. The four highest-digit parent groups lie on a common macro line at distinct positions c_r. For each group r:
- all lower labels sigma∈[4]^m have an assigned real query u_r(sigma);
- each label has a fixed affine score in that scalar query, and is the unique winner of the group's score envelope at its own query;
- write F_r(u)=max of those affine scores, and G_r(sigma)=F_r(u_r(sigma)) for the chosen score.

For every lower template T, require that the four chosen scores G_r(sigma_T(r)) be affine across c_r. This is the common tangential support-compatibility condition of the collinear macro parent model. Also assume the four local scalar queries can be specified by a common two-dimensional affine query parameter theta(T) in R² and fixed group affine maps:
u_r(sigma_T(r))=t_r+v_r·theta(T),
where t_r∈R and v_r∈R² are fixed, independent of the template. In geometric constructions this models single-scalar local contact selection under a shared two-dimensional ordinary affine normal parameter. It is more general than assuming the queries themselves are additive functions of word coordinates.

Every query function u_r is injective on its word labels, because two distinct labels cannot both be unique winners of the same fixed affine-score envelope at the same query. No v_r can be zero. No two v_r,v_s can be parallel: if v_r=lambda v_s nonzero, the no-wildcard templates first give u_r(sigma)-t_r=lambda[u_s(sigma)-t_s] for every word sigma. A singleton wildcard template on any lower coordinate gives the same relation across the two different words sigma_T(r),sigma_T(s), so it would force u_s(sigma_T(r))=u_s(sigma_T(s)), contradicting injectivity. Thus each pair of group directions is projectively distinct.

Choose a vector e in the two-dimensional query parameter space whose dot product with every v_r is nonzero (avoid finitely many lines), and choose a second independent vector f. Write theta=A e+B f. Let lambda_r=v_r·e≠0 and c'_r=v_r·f/lambda_r. The c'_r are pairwise distinct by projective distinctness. At every template,
(u_r(sigma_T(r))-t_r)/lambda_r = A(T)+c'_r B(T).
These normalized query functions therefore satisfy exactly the line-affine functional equation from Section 1 with constants c'_r, which need not agree with the macro c_r. Their disjoint-digit mixed rectangle differences vanish by Section 4, and so do the rectangular mixed differences of the original u_r (fixed affine transformation per group). The chosen score functions G_r also have zero mixed differences by their own line-affine condition with c_r.

Now in a fixed group and any two lower coordinates choose a disjoint-digit rectangle, e.g. digit values {1,2} in one and {3,4} in the other, fixing the remaining coordinates. Its four queries are distinct by injectivity. Their mixed difference zero means that after independently swapping the orders of the two choices if needed, the queries have the form u,u+h,u+k,u+h+k with h,k>0 and h≠k (if h=k the middle queries coincide, impossible). At those four values the score equals the same convex envelope F_r. By convexity, writing the middle two values as convex combinations of the endpoints,
F_r(u+h)+F_r(u+k) ≤ F_r(u)+F_r(u+h+k).
Equality would force F_r to be affine on the entire endpoint interval: equality at either interior point forces affinity there by the elementary strictness case of the convex chord inequality. In that case any affine score achieving the maximum at an interior point must coincide with F_r's affine line throughout the interval (a distinct affine line through that interior point would exceed it on one side, contradicting maximality). Consequently the unique maximizing label at both distinct interior queries would be the same, contradicting their two distinct designated labels and uniqueness. Therefore the displayed inequality is STRICT. But the score mixed difference also vanishes, a contradiction.

This proves that no such construction model can realize all highest-wildcard Hales–Jewett templates with at least two lower coordinates. In particular the simpler usual model with scalar queries additive in lower digits is also impossible, using Section 4 directly and the same convex rectangle argument.

## 6. Scope and possible escape mechanisms

This is an obstruction to the independent single-scalar envelope model with four collinear macro positions, exact affine support-score compatibility and ordinary two-dimensional affine query maps. It is NOT a theorem that every actual 4D embedding of the Hales–Jewett hypergraph reduces to this model. In particular it does not exclude:
- genuinely higher-dimensional local envelopes (more than one local query scalar);
- local projective ratio queries with varying positive score scales, rather than fixed affine query maps;
- parent blocks that are not collinear in the relevant limiting order;
- multi-order contacts whose leading-order score compatibility is different, or whose strict port winner is determined only at later orders;
- stock-dependent nonlocal geometry, or other hypergraphs with large transversal ratio.

Thus this is a precise new explanation for why the seemingly natural collinear reduction of the Dobbins–Lee missing dimension cannot merely use independently optimized scalar local palettes, and a stronger motivation to seek projective/multi-parameter or different-parent geometry. It does not close Dobbins–Lee Conjecture 1.4 / the original C6 problem.

## 7. Exact finite control

The checker builds the full linear system for q=4 in variables A(sigma),B(sigma) from no-wildcard affine values A+c_r B and every lower template's affine line equations. Exact rational elimination gives solution dimensions 6,14,30 for m=1,2,3, matching 4·2^m-2, for both macro positions (1,2,3,4) and (0,1,3,7). It independently checks every disjoint-digit mixed rectangle linear functional belongs to the equality row space, respectively 0,24,288 such checks (all group r values and fixed other digits). Run node check.js, compare control.json. The general proof is analytic algebra and induction, not an extrapolation of these small rank tests.

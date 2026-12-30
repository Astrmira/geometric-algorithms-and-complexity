# Fixed-prime projective rank-two line laws: exact virtual-star projection, sharp Helly witness, and GF3 circuit obstruction

Status: constructive projected marginal LP and sparse positive-certificate acquisition for verified GF(p) normal readouts, plus strict abstract finite controls. New nonbinary distinction from the earlier complete binary rank-2 parity/MET projection. These are local-law/normal-chart results, not a generic integer hull exactness theorem. C3's paired positive MaxLin3 reformulation supplies a natural objective on actual derived GF3 affine normals, but no claim that every such objective has an exact rank-2 optimizer. No new physical inventory, raw solve or gap-preserving transfer.

## 1. Exact projective line-law inversion for every finite prime field

Let V be a homogeneous normal space over Fp, with actual readout labels affine forms of a phase in V*. Group nonconstant actual forms by their projective normal line; choose and verify one nonzero representative v_L per line L. A readout with normal alpha v_L and offset c has value alpha eval(v_L)+c, so its probability of any specific residue is a single coordinate of the representative's marginal probability vector mu_L on Fp. Keep constants and exact signed or positive physical multiplicities separately. This grouping does not assume affine offsets vanish. An actual signed linear combination of such event indicators is exactly a linear objective in the chosen marginals.

For any subspace U of rank k>=1, with **all** its projective line marginal vectors assigned, there is at most one local phase probability law on U* producing these marginals. Let

  m_k=(p^k-1)/(p-1),     m_0(U)=(p^(k-1)-1)/(p-1).

For a candidate phase s in U*, two distinct linear phases agree on precisely the projective lines of their difference kernel, of dimension k-1, so on m_0(U) such lines; identical phases agree on all m_k. Consequently in any true local law q,

  sum_{L in PG(U)} mu_L(s(v_L))
    = m_0(U) + p^(k-1) q(s).

This gives the unique inversion

  q(s) = [ sum_L mu_L(s(v_L)) - m_0(U) ] / p^(k-1).          (1)

Conversely if all marginal vectors are nonnegative normalized simplex vectors and (1) is nonnegative for every s, it is a local law with exactly those marginals. Indeed summing over s∈U* gives total one (each chosen v_L value has p^(k-1) phase preimages, m_k-p m_0(U)=1). Summing instead over s with s(v_{L0})=a gives mu_{L0}(a), because any other representative line is linearly independent from v_{L0}, so each of its values occurs p^(k-2) times on that fiber; constants cancel as in (1). For k=1 the formula just gives the input marginal directly, and the k>=2 count proves the claim. Equivalently this is finite Fourier inversion but needs no complex arithmetic.

In particular rank two has p+1 projective lines and m_0=1. The local valid phase inequalities are simply

  G_(U,s)(mu) = sum_{L in PG(U)} mu_L(s(v_L)) - 1 >=0
  for all p^2 local phases s.                              (2)

They assert exactly nonnegative local phase probabilities, no higher moment consistency omitted on that plane. As a POINTWISE identity on every true global phase, replacing a marginal by its indicator value,

  sum_{L in PG(U)} I(eval(v_L)=s(v_L)) - 1
    = p I(eval|U=s).                                       (3)

Thus every local inequality slack is a positive rank-2 phase atom with known coefficient. This is the natural fixed-prime analogue of the binary rank-2 triangle laws.

## 2. Automatic all-or-one-missing plane bank: exact projection to actual marginals

Let T be the actual projective normal dictionary. For fixed p, enumerate all rank-2 planes containing at least two distinct actual lines by independent actual pairs; each such plane is the span of a pair and there are <=|T|^2 candidates. Deduplicate using subspace representations, enumerate their p+1 line types and p^2 local phases. Any selected plane with all lines actual gives direct constraints (2).

Consider the entire bank of selected planes U with exactly ONE missing line g(U) not in T (e.g. for p=3 every actual 3-of-4 panel), plus any fully actual planes. A missing line may occur in many panels; do not assume those appearances can be independently assigned. However each such panel touches only that one missing marginal vector. Therefore group panels into stars indexed by the exact shared virtual line signature, use a consistent global representative v_g, and eliminate each missing marginal exactly.

Given actual marginal values, a panel U in the star of g imposes, for each a∈Fp,

  mu_g(a) >= beta_(U,s)(mu_T)
             := 1 - sum_{L in PG(U) except g} mu_L(s(v_L))
  for every local s with s(v_g)=a.

The right side may be negative. Let

  b_g(a) = max( 0, all beta_(U,s) in this star with s(v_g)=a ).

The star extends to valid matching local laws if and only if

  sum_{a in Fp} b_g(a) <=1.                                (4)

Necessity is normalization of the shared marginal. For sufficiency take mu_g(a)=b_g(a) and add any remaining nonnegative mass to an arbitrary residue. Then every local inequality (2) holds and Section1 supplies its local law. Distinct stars have distinct missing variables, and all other involved marginals are already shared actual values, so this test is simultaneously exact for the entire selected panel bank. It is the exact projection of this particular local law system, not the true global phase hull in general.

Equivalently the projected actual-only finite inequality system consists of all fully actual plane inequalities and, for every missing g, every choice of at most one panel local phase per residue a of g (or no chosen constraint at that residue):

  1 - |J| + sum_{a in J} sum_{L in PG(U_a) except g}
                    mu_L(s_a(v_L)) >=0,                    (5)

where J⊆Fp is the set of residues with chosen local phases and s_a(v_g)=a. Inequality (4) is exactly the maximum of the corresponding sum-of-deficits tests, because choices of a local constraint at each residue are independent. Thus separation of all (5) is mechanical: for each g, compute the largest nonnegative deficit for each a across all its panels/local phases, and if the sum exceeds one, output the maximizing p or fewer constraints. No search over full ambient virtual span, no generic large-rank LP. The number of phase checks is polynomial in the explicitly generated pair-plane bank size (for p fixed). One may also materialize all (5), since for fixed p a product of at most p polynomial lists is still polynomial; exact rational LP optimization via this oracle or explicit LP is then standard.

There is a particularly useful pointwise positive certificate for EVERY projected inequality (5). Apply identity (3) at each selected local phase; the actual-only slack of (5) equals

  p sum_{a in J} I(eval|U_a=s_a) +
            sum_{a NOT in J} I(eval(v_g)=a).                (6)

This follows by adding the selected unknown g indicators and using sum_a I(eval(v_g)=a)=1. Thus no virtual coefficient remains in the actual-only expression on the left; its right side is explicitly nonnegative, with at most p selected rank-2 atoms and rank-1 compensating atoms. The oracle acquires this sparse certificate directly from maximizing deficits without guessing missing margins. It is exact even when same virtual line has arbitrarily many panel occurrences, and all arithmetic with rational actual marginals is exact. Dualizing an actual linear minimization LP over this projected bank gives a nonnegative sum of these pointwise atoms and constants (plus simplex equalities, which hold exactly on true phases). This is the fixed-prime analogue of our prior virtual positive-indicator acquisition, but no generic projected hull exactness is asserted.

All these formulas cover arbitrary actual affine readout offsets by converting their requested residue to the representative's phase value. On a verified GF3 source chart or C3's derived affine MaxLin3 equation normal bank, group physical coefficients exactly in the linear objective and use this acquisition to strengthen its local relaxation. A positive exact dual gap can exclude a true target at the declared target objective, or certify target-safe forbidden local phases if tight. A fractional optimum alone is never a physical solution; independent actual phase/row/weight verification remains required. We do not treat the selected normal bank as a supplied true phase distribution.

## 3. One shared virtual line with other missing lines private: exact Helly acquisition

The preceding star formula is closed-form because each panel touches only one missing marginal and all other line marginals are actual. It extends in convex form to any finite verified bank where each plane contains at most ONE missing line shared with other planes; its other missing lines, if any, are private to that plane. A plane with no shared missing lines is an independent local feasibility test. For a plane in the star of g, define the polytope P_U(mu_T) of prospective normalized mu_g vectors for which its actual margins can be extended by its private missing line vectors into a valid rank-two law (2). This is projection of an explicit finite LP with p^2 inequalities and at most p+1 simplex marginal vectors; hence convex, compact, and mechanically computed/tested. For fixed p its projection dimension and constraint count are bounded constants, so exact elimination is polynomial in actual rational input bits. Empty local polytopes themselves give obstructions.

The entire star is jointly feasible if and only if

  intersection_{U in star(g)} P_U(mu_T) is nonempty.

Necessity is shared marginal consistency. Sufficiency choose one common g marginal and extend each plane privately; all other nonactual labels are private and all actual marginals fixed. Distinct stars likewise do not share unknowns. This is an exact projection test under the stated ownership condition, not independence of unknown shared moments.

Moreover infeasibility has a witness involving at most p panels: their convex polytopes lie in affine dimension p-1 (the normalized probability simplex), so Helly applies. For an explicit rational certificate instead of an existential reference, after constant-dimensional projected-polytope elimination use coordinates of the first p-1 residues (last determined by total). In an infeasible intersection, Farkas gives a nonnegative combination of defining inequalities with zero coefficient vector and negative constant RHS (sign convention choose Ax<=b). Normalize total multipliers to one and minimize the RHS over vectors with that normalization and zero coefficient. A basic feasible optimum exists with at most (p-1)+1=p positive multipliers, by the number of independent equalities. Thus at most p defining inequalities, belonging to at most p local panel polytopes (shared simplex inequalities don't require any new panel), suffice. The phase-coordinate inequalities obtained by projection are themselves finite rational LP dual combinations of original local nonnegative phase constraints and simplex constraints, so the resulting witness can be expanded into an exact positive local-atom/normalization certificate. This mechanically produces sparse star obstruction supports in polynomial time for fixed p. It does not hold if a plane touches two or more independently shared missing marginal lines; then the stars couple, and one must solve the actual joint LP or verify a different separator structure.

There is another useful closed form for p=3, a 2-of-4 plane with two actual lines A,B, one shared missing line g and one private missing line r. The two distinct missing projective normals are independent, so each local phase is specified by (a,b)=(g value,r value). Let

  beta_ab=1-mu_A(s_(a,b)(v_A))-mu_B(s_(a,b)(v_B)).

Then (2) reads mu_g(a)+mu_r(b)>=beta_ab. Given a prospective mu_g, there is a private normalized mu_r iff

  sum_b max(0, max_a [beta_ab - mu_g(a)]) <=1.               (7)

This is exactly the same lower-bound sum elimination. Equivalently choose for each b either one a constraint or none; the resulting at most (p+1)^p affine inequalities in mu_g and the actual margins give its exact projected feasible polygon (for p=3, 64 choices). Thus the previous star intersection need not invoke a generic projection routine for these 2-of-4 panels. The explicit witness below uses precisely this situation (one shared g, all the other missing r lines private within the selected three-plane bank). In the COMPLETE pair-generated rank-two bank extra planes may share more virtual lines; in that case use the general polynomial-size explicit local LP or only the verified star subbank. We do not drop any constraints while claiming exactness for the larger bank.

## 4. Helly p is sharp even one-missing stars, with explicit positive certificate

For any fixed prime p>=2, take independent normals g,u_a (a∈Fp) in a GF(p) vector space of dimension p+1. Define p selected rank-two panels

  U_a=span(g,u_a).

Their only common projective line is g. Make all p other lines of each U_a actual: choose representatives u_a + lambda g for lambda∈Fp. They are distinct projective lines across panels because each has its unique nonzero u_a component. The shared g is missing; there are no other missing labels inside these selected panels. Choose reference phase s_a on U_a with s_a(g)=a and s_a(u_a)=0. For each of that panel's actual lines set the actual probability at its reference value equal to

  1/p - delta,

and all p-1 other values equal to 1/p+delta/(p-1). Take delta=c/p where 1/p<c<=1/(p-1), so all probabilities nonnegative normalized. For example choose c=2/(2p-1).

At its exact reference phase s_a, the sum of p actual probabilities is 1-p delta=1-c, so lower bound mu_g(a)>=c. For any other phase s with s(g)=a, the unique agreeing projective line of s and s_a is g itself (difference kernel), so NONE of the p actual lines agrees. The sum is 1+p delta/(p-1)>1 and imposes no extra positive deficit. If s(g)!=a, the unique agreeing line is one of the actual lines, and the sum of its low value plus p-1 high values is exactly one. Thus the entire projected feasible set of panel U_a is precisely

  mu_g(a) >= c,    mu_g normalized nonnegative.

ANY p-1 panels are jointly feasible since (p-1)c<=1; the remaining mass can be placed on the missing reference residue. Yet all p together are infeasible because pc>1. Hence the Helly witness size p is sharp even for one-missing stars. This is an exact abstract panel-law statement for the selected bank; no claim that other unselected virtual panels remain feasible on its proper subsets.

Summing just the p local phase slacks at the reference phases (using (6)) gives the explicit actual-only inequality

  sum_a sum_{L in U_a except g} mu_L(s_a(v_L)) >= p-1.

Pointwise its slack is p sum_a I(eval|U_a=s_a), since all p g residues appear once and cancel by normalization. The proposed actual pseudo values yield p^2(1/p-delta)=p(1-c)<p-1. For p=3, c=2/5, the actual reference probabilities are 1/5 and other values 2/5. Pairwise panel gluing succeeds, all three fail; the actual-only inequality has slack -1/5. No numeric LP tolerance or unspecified probability extension involved.

## 5. All circuit marginal polytope is strictly weaker than full virtual rank two for GF3

In the earlier binary theorem the FULL virtual rank-two projected hull was exactly the all-binary-circuit parity relaxation. For arbitrary p one direction still holds if the natural circuit relaxation requires that for each actual minimal dependence there be a true local joint law on its involved ACTUAL residue variables satisfying that dependence and matching all their marginals.

To prove inclusion, rescale each circuit column by its nonzero dependence coefficient so a circuit is a sequence t_1,...,t_m with sum zero. Scaled readout marginals are just permuted residue values of the same projective line. Form virtual nonzero prefix labels g_i=t_1+...+t_i for i<m. Minimal dependence ensures g_i and t_(i+1) independent for i<m-1; otherwise a proper circuit subset would already be dependent. Given complete rank-two local laws, sample t_1 with its given distribution. Inductively, conditional on the current prefix sum value g_i, sample t_(i+1) according to its joint law with g_i from their rank-two plane, and set g_(i+1)=g_i+t_(i+1). The marginal of the new prefix sum matches its prescribed virtual marginal, so the induction continues (zero-probability conditional cases irrelevant). Finally set the last actual variable t_m=-g_(m-1), whose distribution agrees because the final normal relation is exact. This constructs a true circuit joint law with the prescribed actual marginals. The converse is FALSE for GF3.

Strict fixed counter: take V=GF3^4 with basis g,a_0,a_1,a_2, and the six actual projective normal labels a_i,b_i=g-a_i, i=0,1,2. They are all nonzero distinct projective lines. A dependence has coefficients alpha_i on a_i and beta_i on b_i, with alpha_i=beta_i and sum_i beta_i=0. Minimal dependent supports are therefore exactly the three four-label sets of two pairs, with relation a_i+b_i=a_j+b_j. A support on all three pairs contains one of these proper dependencies. Rank is four.

For each i, prescribe the normalized residue variables X_i=eval(a_i)-i and Y_i=eval(b_i) to have binary support {0,1}, probability 5/12 at1 and 7/12 at0. These are simply shifted/projective actual one-line probability data. For any coupling of X_i,Y_i, let t=P(X_i=Y_i=1); t ranges continuously from 0 to5/12. As their sum (mod3) takes ordinary sums 0,1,2, its distribution is

  (1/6+t, 5/6-2t, t).

This is exactly the entire segment in the probability simplex with d0-d2=1/6. The shared virtual g is X_i+Y_i+i mod3, so its three permissible margin sets for the three pairs are the rotated segments

  S0: d0-d2=1/6,
  S1: d1-d0=1/6,
  S2: d2-d1=1/6.

Any two intersect in valid probability coordinates: (1/3,1/2,1/6), (1/2,1/6,1/3), (1/6,1/3,1/2) respectively. Choose a common intersection margin for a pair of representations, couple each pair to that common sum, then take conditional independent product of the two pair laws given this sum. This is a true joint law on that four-label circuit, matching all its marginals and its exact equal-sum relation. Thus ALL actual circuit marginal constraints hold.

But all three lines S0,S1,S2 have empty intersection, since their differences sum to zero whereas their right sides sum to 1/2. Full virtual rank-two local laws on the three panels span(g,a_i) would have to produce one common g marginal, contradiction. This disproves the direct binary circuit/MET equality for GF3. In this selected three-panel bank the other missing line in each panel is represented by a_i-b_i (up to nonzero scalar) and is private to that panel, so it is exactly the 2-of-4 star geometry from Section3.

There is also a literal positive rank-2 certificate separating this actual circuit-feasible point. On any two GF3 residues x,y write values 0,1,2 for the ordinary integer representatives and define

  P(x,y) = I(x+y=0 mod3)-I(x+y=2 mod3)-1
           + I(x=1)+I(y=1)+2 I(x=2)+2 I(y=2).

Its exact table by x rows and y columns 0,1,2 is

  [[0,0,0],
   [0,0,3],
   [0,3,3]].

Thus P is nonnegative, in fact three times the sum of three local phase indicators on the rank-two pair. On each i evaluate (x,y)=(X_i,Y_i), so x+y=eval(g)-i mod3. Summing P over i=0,1,2 cancels the two sums of virtual g indicators (each is one). We obtain the actual-only identity and inequality

  sum_{z in six normalized actual variables X_i,Y_i}
       [ I(z=1)+2 I(z=2) ] -3
    = sum_i P(X_i,Y_i) >=0.                                (8)

This is a sparse positive virtual rank-two certificate using only actual unary left-hand coefficients and at most nine local phase atoms on the right. The circuit-feasible pseudo has all binary support, each probability at1 equal5/12, so its left side is 6·5/12-3=-1/2. Hence it violates (8) strictly. Actual full rank-two necessarily enforces (8), even though separate true laws on every actual minimal circuit cannot.

This counter is an ABSTRACT normal dictionary, not a new physical ternary positive exact-one inventory. Its six true binary-valid modes have full GF3 affine hull: for fixed g the three normalized pair sums g-i are 0,1,2 in some order, hence two pairs are uniquely 00 and 11 and the remaining pair has the two choices 01/10. The within-g differences across the three possible g values give the three independent a_i coordinate directions, and changing g gives a fourth affine direction. The sum of the six phase points is zero over GF3 (g takes each value twice; each normalized a_i bit is one on exactly three modes, and shifting by i contributes zero across six points), so their unique affine dependence has all coefficients one. Consequently any affine Boolean-valued readout on all six modes has a support size divisible by three, and every nonconstant such readout is balanced on them. A positive ternary exact-one row of three nonconstant affine readouts would then have mean selected count 3/2 rather than one. One must NOT silently claim a positive ternary physical row embedding preserving all these modes and this exact shared rank chart; additional gadgets or free auxiliary dimensions would need a separate proof. The useful actual theorem is the conditional verified projective-line bank acquisition in Sections1-3 applied to genuine actual or derived readouts, not an unproved physical realization of this strict control.

## 6. Fixed exact finite replay

Companion `-replay.js` and `-result.json` share this file stem. Self-contained abstract integer/rational controls, no raw data or tuning.

* GF3 six-label circuit test: exhaustively enumerate all nonempty supports to obtain exactly three four-label circuits; explicit denominator12 pair-sum segment endpoint grid checks list intersections [4,6,2], [6,2,4], [2,4,6] respectively, no triple. These grid checks complement the exact continuous segment proof above.
* Verify the two-missing-line elimination formula (7) for this control for every one of the 91 denominator12 possible prospective g marginal triples and each of the three shifts (273 tests). The actual normalized pair marginals permit exactly the listed six g profiles at that denominator. Formula gives identical feasibility.
* Enumerate all 3^4=81 actual homogeneous phases, verify pointwise certificate (8), exact nonnegative P table, and precisely six binary-valid normalized modes. Pseudo slack -1/2 verified.
* Sharp one-missing stars p=2,3,5 with c=2/(2p-1), exact denominator p(p-1)(2p-1). All omitted-single-panel substars valid, respectively 8,54,500 local phase mass checks across them; all p-panel intersection lower sums exceed normalization. Actual certificate slack numerators -2/6,-6/30,-20/180. Also reconstruct a nonuniform exact local law from all its projective line marginals for p2/3/5, 4/9/25 exact phase checks.

No claim of universal GF3 global phase convex hull, promise gap or NP inclusion. The new positive result is explicit polynomial sparse star-projection/certificate acquisition for the actual pair-generated one-missing panel bank and more general verified private-line star ownership; the strict controls show why independent circuit laws or pairwise common-margin overlap are insufficient beyond the binary field.
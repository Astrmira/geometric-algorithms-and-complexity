# No fixed-depth realizability criterion even for a fixed six-hull opposite-gate class

**Theorem (unbounded size, no fixed convex-k exclusion).** For arbitrarily large numbers m of interior labels, there exist uniform acyclic rank-three abstract order types with exactly six labeled extreme points and the property that two opposite hull vertices separate every interior pair line, which are not realizable but become realizable after deleting any one interior label. (Every proper interior restriction retaining the same six hull labels is thus realizable.) Consequently no fixed upper bound on the number of interior labels to be tested, with these six hull labels retained, suffices to characterize physical realizability even in this exact double-gate class.

The unbounded theorem holds with no fixed convex-k avoidance condition. It absolutely does not assert an infinite hierarchy in the class avoiding convex seven, which has a finite absolute size bound. As finite stronger controls, we give a new 14-label H6+8 example with maximum abstract convex subset size six, and 15-label H6+9 and 16-label H6+10 examples with maximum abstract convex subset size seven. Each of the three has every proper interior restriction physically realizable by explicit integer coordinates. The latter two are **no-eight** examples, not no-seven. They are not claimed minimal under arbitrary hull deletion.

The broad existence of arbitrary-size minor-minimal nonrealizable rank-three chirotopes is classical. The additional result here is the fixed six-hull, specified opposite-gate, **all proper fixed-hull interior realizations** preservation by a direct lexicographic projective construction.

## 1. Classical input and a triangular-hull reorientation

Use Jürgen Bokowski and Bernd Sturmfels, *An infinite family of minor-minimal nonrealizable 3-chirotopes*, Mathematische Zeitschrift **200** (1989), 583–589, [DOI 10.1007/BF01160956](https://doi.org/10.1007/BF01160956), specifically Lemma 1 and Theorem 1 (their rank-three construction is simplicial, i.e. uniform). Their published result provides arbitrarily large nonrealizable uniform rank-three chirotopes whose proper deletions are realizable. The paper's actual text was checked in the [available copy](https://www.academia.edu/16446898/An_infinite_family_of_minor_minimal_nonrealizable_3_chirotopes), with bibliographic identification cross-checked on the [coauthor's publications page](https://math.berkeley.edu/~bernd/articles.html). We invoke the published result; we do not claim it as new or reproduce its old construction.

We use the standard Folkman–Lawrence topological representation of rank-three uniform oriented matroids by simple arrangements of pseudolines in the real projective plane, with reorientation corresponding to choosing the positive sides. A reference for that exact scope is Stefan Felsner and Jacob E. Goodman, *Pseudoline arrangements*, Handbook chapter 5, [author-hosted text](https://page.math.tu-berlin.de/~felsner/Paper/pseudol.pdf), opening and §5.1. Here is the short argument needed for our particular reorientation.

For n≥3 pseudolines in a simple projective arrangement, every pair crosses once and no three meet. Its vertex/edge counts are V=C(n,2), E=n(n−1)=2V (each projective pseudoline has n−1 consecutive edge intervals). The arrangement is a cell decomposition, so Euler's formula on the projective plane gives F=V+1. The sum of boundary edge incidences over faces is 2E=4V<4F. Faces have at least three edges: a monogon would require an edge returning to its only crossing without intervening crossings, and a digon would require two distinct crossings of the same two pseudolines; neither is possible here. Thus at least one face is triangular.

Reorient the chirotope so this triangular face (one of its tope choices in the antipodal representation) has all-positive signs. At each corner of the face, its two incident boundary pseudolines are zero and all remaining signs agree with the positive tope. In the rank-three chirotope, the cocircuit with zeros on a pair (i,j) is (up to common sign) x↦chi(i,j,x). Consequently each of the three corner pairs has a common strict sign on ALL other labels. Order the three boundary labels as a,b,c with chi(a,b,c)=+1. Then

  chi(a,b,x)=chi(b,c,x)=chi(c,a,x)=+1

for every other label x. They form an exact triangular abstract hull. We will use just these signs and the fixed basis a,b,c, not any other statement about the abstract convex hull. Reorientation preserves nonrealizability and the reality of each proper deletion, since it amounts to sign reversal of selected vectors in any proposed linear realization.

For any linear realization of the reoriented deletion that retains a,b,c, their determinant is positive. Change basis by an orientation-preserving invertible linear map so these vectors are e_a=(1,0,0), e_b=(0,1,0), e_c=(0,0,1). Cramer's rule and the three supporting triangle signs above show that every other vector has all THREE barycentric coefficients strictly positive. This proves directly that any such deletion has the desired positive chart real realization, without a separate acyclicity assumption.

## 2. Canonical sign extension by three outer labels

Take n sufficiently large that m=n−3≥6. The original labels other than a,b,c will be the inner stock. Declare three additional labels g,p,q in this chronological order, intended as H3,H1,H5. Define their signs by the following lexicographic prescriptions for any distinct already-existing pair i,j:

* chi(i,j,g) is the first nonzero sign in (−chi(i,j,a), chi(i,j,b), chi(i,j,c));
* chi(i,j,p) is the first nonzero sign in (chi(i,j,a), chi(i,j,b), −chi(i,j,c));
* chi(i,j,q) is the first nonzero sign in (chi(i,j,a), chi(i,j,c), −chi(i,j,b)).

Use alternation for arbitrary triple ordering. Why these expressions define strict signs and retain a uniform chirotope can be proved entirely by the compatible deletion realizations in the next section, rather than assume the general lexicographic extension theorem. At each step and for any pair, choose some original interior label d absent from that pair (there are at least six). In the real deletion realization already constructed for earlier steps, a,b,c are a basis and the pair is independent, so at least one of the three determinants is nonzero. This makes the lexicographic sign well-defined, and it agrees with the corresponding actual infinitesimal perturbation in that deletion. Inductively these steps give consistent signs on all triples in the extended full table.

The intended cyclic hull order is a,p,b,g,c,q; their names H0,H1,H2,H3,H4,H5 follow this order. The inner pair signs at g are opposite to those at a because for every distinct pair of inner labels the first lex determinant involving a already has strict sign. This is exact, independent of the sizes of later perturbation coefficients.

## 3. Each interior deletion has a true real extended realization

Delete any original nonanchor label d. By the classical input, the remaining old chirotope is linearly realizable. In the basis a,b,c as above all other old vectors have strictly positive coordinates. Choose sufficiently small ε>0 and define the new homogeneous vector

  g = −e_a + ε e_b + ε² e_c.

For any pair of old vectors i,j its determinant with g is a polynomial in ε and its leading nonzero coefficient is exactly the required lex sign. Finitely many pairs allow a common sufficiently small positive ε. Now choose a positive affine chart functional l with

  l(e_a)=δ=ε²/2, l(e_b)=l(e_c)=1.

All old vectors have positive functional values. Also l(g)=−δ+ε+ε²>0. Thus affine-normalizing by these positive values retains every determinant sign, including the old signs, those of g, and its opposite sign to a on every inner pair. The three old anchor points are still the triangle and every retained old inner point lies strictly in it, by positive coefficients.

For p and q choose successive much smaller positive η,ζ, respectively, and the corresponding homogeneous vectors

  p=e_a+η e_b−η² e_c,
  q=e_a+ζ e_c−ζ² e_b.

For each of the finitely many already existing pairs the leading nonzero coefficient determines the required lex sign. Choose the parameters successively small enough for every such comparison. By taking η and ζ sufficiently small, l(p)=δ+η−η² and l(q)=δ+ζ−ζ² are positive. Again this preserves all signs in the common real affine chart.

We prove the claimed true convex hull, not just sign compatibility. In affine coordinates relative to the re-normalized anchor triangle, write a=(0,0), b=(1,0), c=(0,1), using the positively oriented chart basis. The point g has coordinates

  (ε/(−δ+ε+ε²), ε²/(−δ+ε+ε²)).

Both are positive, and their sum is greater than one. Thus a,b,g,c in that cyclic order form a strictly convex quadrilateral (all four ordered triples have the correct signs), containing the old triangle. The other two chart points are

  p=(η/(δ+η−η²), −η²/(δ+η−η²)),
  q=(−ζ²/(δ+ζ−ζ²), ζ/(δ+ζ−ζ²)).

They are close to a as η,ζ→0, respectively just outward of edges a→b and c→a. The new cyclic order a,p,b,g,c,q is strictly convex for sufficiently small parameters. For clarity, the old edge b→g and g→c have a strictly positive old-side margin, so remain supporting with p and q approaching a. Edges a→p and q→a have positive signs on b,c,g by the displayed positive/negative coordinate inequalities, and both signs against the other new point are positive because det(p,q) is proportional to ηζ(1−ηζ)>0. Edge p→b has a positive strict turn with a and keeps positive signs against g,c as p approaches a. Against q, its determinant is (1−p_x)(q_y−p_y)+p_y(q_x−p_x)>0 for η,ζ sufficiently small: the first term is positive since q_y>0>p_y and p_x<1, and the second is positive since q_x<0<p_x and p_y<0. The edge c→q has the symmetric sign property against p and a and remains strictly supporting against b,g. Hence all six cyclic edges are genuine strict support edges for the six points. The convex hull is exactly this hexagon, and every retained old interior point lies strictly in the original anchor triangle inside it. This holds for simultaneously sufficiently small positive parameters, and compatible lex sign constraints can all be met successively.

The realization now has all required full-table signs except those involving the deleted old interior d. Since parameters can depend on d, this construction applies to EVERY one of the m original interior deletions with all six designated hull labels retained. If rational coordinates are desired, all strict sign conditions are open; a realizable old finite GP deletion can first be rationally approximated and the parameters chosen rational. The resulting affine coordinates are rational and a common positive denominator scale makes them integers.

## 4. The whole table is a genuine nonrealizable abstract order type

Every prescribed triple is strict by §2's existence argument. Each uniform rank-three Grassmann–Plücker sign axiom depends on at most five labels; because m≥6, there is a deleted interior label outside those five. By §3 the same signs there agree with a real rank-three point stock, hence the axiom holds. All rank-three uniform acyclicity signed-circuit conditions depend on four labels and likewise hold. Thus the full lexicographically defined sign table is an acyclic uniform rank-three abstract order type. This argument is the same locality of the chirotope axioms, not locality of physical realizability. The full hull/gate properties follow by the true edge signs in the actual deletion realizations, since every triple occurs in some such deletion; the direct sign rule for g gives the opposite gate condition as well. The forward order at H0 is the total radial order from a hull point, equivalently the abstract comparisons inherited from the acyclic uniform sign table. Its transitivity is local and holds in the deletion witnesses, so we may relabel the inner points in that order.

The full table is NONrealizable because its restriction to all original n labels is the reoriented old nonrealizable chirotope. A putative real full stock would give a linear homogeneous realization of that restriction, contrary to the classical input. On the other hand §3 proves that deletion of any original nonanchor label gives a genuine real stock. Every proper interior restriction omits at least one such label and inherits a true realization by restricting that deletion stock. Since n can be arbitrarily large by §1, so can m=n−3.

Therefore for every fixed depth r choose one of these examples with m>r. Every selected interior subset of size at most r, together with the entire six hull labels, is physically realizable, but the whole stock is not. The usual unrestricted non-finite local-realizability phenomenon therefore survives within this much narrower fixed-hull, opposite-gate class. Different deletion witnesses may place their six labeled outer vertices at different coordinates; no stronger simultaneous fixed-coordinate realization property is asserted.

Notice the genuine difference from our finite ES7 work: no bounded convex-subset exclusion is assumed in this unbounded theorem. If an avoidance parameter is introduced, it must grow with the constructed stock size; the theorem does not overturn the finite Erdős–Szekeres bound.

## 5. Finite stronger examples with no-seven / no-eight

The packet includes three explicitly constructed finite examples using our independently proven fully deletion-minimal parent AOTs (no appeal to existence of the classical infinite family is needed for these concrete examples). The parents are the 11-label full-minimal case from manifest 7d03753f762d3cdf568f5e693d4208c37eb02f9cc8a94111fc896513b62a943c, the 12-label case from deaab2119ad61532644bf6c0cc7029356524a36167089127ff4b61e28c7f6282, and the 13-label case from 3d14b60c9a760582f8de5ba8bd1160e9f84df24e98fa3c16a46c18edf145dd47.

For each parent, realized.json records the complete original sign table, triangle-anchor triple, reorientation signs, chosen new lex sign table and label map, old exact strict-product certificate, and actual integer realization of every original-interior deletion in the extended stock. All are constructed directly by the rational version of §3 from the actual old deletion coordinates. The independent checker first verifies that the reoriented anchor triangle has all required strict signs, the old certificate remains valid under reorientation (each GP term picks up the same sign product), and the extended table restricts to the exact reoriented old signs. It checks all three successive lex sign rules, full rank-three and acyclicity axioms, exact six hull edges, forward opposite gate signs, exact claimed maximum abstract convexity, and every actual integer deletion sign.

* Original 11 labels → 14 labels (eight interiors), maximum abstract convex subset six (no seven), eight real thirteen-point interior deletion stocks (2,288 exact determinant checks).
* Original 12 labels → 15 labels (nine interiors), maximum abstract convex subset seven (no eight), nine real fourteen-point interior deletion stocks (3,276 exact determinant checks).
* Original 13 labels → 16 labels (ten interiors), maximum abstract convex subset seven (no eight), ten real fifteen-point interior deletion stocks (4,550 exact determinant checks).

The explicit maximum convexity witnesses are included for the two no-eight cases; their existence must not be conflated with avoidance of seven. The 14-label no-seven case gives another fixed-hull deletion-minimal eight-interior obstruction by a fundamentally different construction from the flexible circuit-lift 14-label example.

Run `python verify.py` (Python standard library). It replays all concrete signs, certificates, lex extensions, and 27 exact deletion stocks with 10,114 signed integer determinants. The optional realize_lex.py links to the earlier coordinate banks and reproduces the rational extension procedure; the independent proof checker needs only its frozen realized.json. The general unbounded theorem above is proved from the cited classical uniform minor-minimal family and the explicit geometric construction, rather than extrapolation from these finite tests.

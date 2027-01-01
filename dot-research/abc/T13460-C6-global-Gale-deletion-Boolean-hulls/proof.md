# C6 — one global Gale stock controls all nonface repair catalogs, full Boolean hull partition, and exact projective converse

## 1. Statement and scope

Let P=conv{p_i:i∈[N]}⊂R^d be an actual convex d-polytope in affine general position, with all given sites true extreme vertices, N≥d+3. Set t=N-d-2≥1 and ell=t+1. Choose a matrix G of N rows g_i∈R^ell whose columns form a basis of the kernel of the (d+1)×N matrix with columns (p_i,1). This is the ordinary global Gale transform. Every subset of ell Gale rows is linearly independent (a complementary minor argument), and hence so is every smaller subset. The Gale rows sum to zero and span R^ell.

By a nonface A below we mean a set of size at most d+1 that is not a proper face of P; since P is full-dimensional, any set of exactly d+1 of its vertices is included in this convention, though of course its convex hull is a simplex inside P. Actual proper nonfaces of sizes 2≤r≤d remain the main application. Write q=d-|A|+1. Projection along aff(A) to R^q gives a positive-circuit catalog on outside labels. Its intersection R(A) is the set of single-deletion repair labels, and let c(A) be the catalog size. At q=0 use the evident convention that every singleton outside label is a circuit; a set A of d+1 labels cannot become a proper face of a retained full-dimensional stock, and R(A)=empty.

Define the global cone

  Q_A = pos{g_i:i∉A}.

For every such nonface, Q_A is full-dimensional and pointed. For any linear functional z_A strictly positive on these outside rays, the normalized stock

  K_A = conv{g_i/(g_i·z_A):i∉A}

is an actual GP simplicial t-polytope (with additional labeled points possibly in its strict interior). This is the auxiliary polytope behind the preceding local nonface circuit theorem. All its proper facets are actual simplices, and its facet labels F correspond to the positive circuit on the complementary outside labels ([N]\A)\F. Its nonvertex labels are exactly R(A), all strictly inside K_A.

The following stronger statements follow.

(i) If A⊂B are nonfaces in this size range, one may use the SAME positive chart z_A for both. Then the entire catalog at B is exactly the ordinary convex-hull deletion of labels B\A from the full labeled stock of K_A (including its interior labels). In particular

  R(B) ⊂ R(A)\B.

Deleting only interior labels in K_A changes neither its hull nor its facet labels. Thus for every D⊂R(A), even D=R(A),

  c(A∪D)=c(A),     R(A∪D)=R(A)\D,

and every positive circuit simply loses the same label set D. Every nonface can therefore be enlarged to an unrepairable nonface A∪R(A) with exactly the same circuit count.

(ii) More globally, partition all nonfaces of size≤d+1 by equality of Q_A. Every class is a full Boolean interval. Explicitly, write E_A for the set of labels generating extreme rays of Q_A and put

  M_A = {i:g_i∉Q_A},    L_A=[N]\E_A.

Then the class of A is exactly all label sets B with M_A⊂eq B⊂eq L_A, where the notation means inclusion with equality allowed. M_A and L_A themselves are nonfaces; |L_A|≤d+1. Restricting to nonfaces of size≤d simply removes any upper endpoint of size d+1. This is a full global extension of the earlier Boolean partition for saturated nonfaces (that special case has |L_A|=d+1). For all B in this interval

  B∪R(B)=L_A,  R(B)=L_A\B,  c(B)=c(A).

All these B share exactly the same auxiliary extreme-vertex hull after common normalization; their distinct catalogs only include/omit the corresponding interior labels. The minimal member M_A need not be inclusion-minimal among all nonfaces, since putting back an exterior ray may produce a different pointed cone.

(iii) Exact projective converse, including all simultaneous nested deletions: let d,r with 2≤r≤d, q=d-r+1, t≥1, and take ANY GP labeled t-dimensional real stock H of exactly t+q+1 points spanning R^t. Some labels may lie in its interior. There exists an actual GP inscribed d-polytope P on N=d+2+t labels, with a specified r-label nonface A, such that its outside Gale stock in a positive affine chart is projectively equivalent, label by label, to the whole stock H, not just its convex-hull combinatorial type. In particular, all projected circuit catalogs and all repair sets for A⊂B with |B|≤d+1 correspond simultaneously to the actual deletion hull catalogs of H. This realizes arbitrary exact projective geometry on one nested sublattice of the original nonfaces. It does not claim arbitrary assignment of unrelated sublattices.

## 2. Global Gale proof and facet correspondence

For completeness, the ordinary complementary-minor fact follows without determinant formula: if some ell rows g_i indexed by J are linearly dependent, there is nonzero z with g_i·z=0 for all i∈J. Thus Gz is a nonzero kernel vector of the original affine-coordinate matrix supported on the complementary d+1 labels, contradicting their affine independence. Since any smaller row set extends to ell labels, it is independent too.

Fix A. In homogeneous coordinates the span of {(p_i,1):i∈A} has dimension r=|A|. Quotienting R^(d+1) by that span gives a q-dimensional vector space and yields precisely the projected outside vectors (up to linear isomorphism). Each linear dependency y among these projected outside vectors has a unique lift to the full affine dependency with coefficients on A chosen to make the complete homogeneous sum zero, since the A columns are independent. Conversely every affine dependency restricts to such a projected relation. This establishes a linear isomorphism between the projected dependency space and R^ell via z→(g_i·z) for i outside A.

When q≥1, every set of up to q projected vectors is linearly independent: an otherwise supported projected relation could be lifted to an affine relation on at most q+r=d+1 original labels. The strict face-support criterion says A is a proper face iff there exists a functional on the quotient strictly positive on all outside projected vectors. By separation, a nonface has 0 in the convex hull of the projected vectors. It is actually in the strict interior there: a minimal positive circuit has q+1 vectors in general position and has 0 strictly in their simplex. This also permits strictly positive coefficients on ALL the outside vectors: give the other vectors sufficiently small positive coefficients and adjust the strictly positive coefficients of the seed circuit to compensate. For q=0 any positive coefficients on outside are a projected dependency. Thus the cone

  D_A={z:g_i·z≥0 for all i∉A}

contains a strict interior point. Its dual Q_A is pointed. Conversely any pointed Q_A yields such a strict positive functional, hence a positive dependence and a nonface. When |A|≤d+1, at least ell outside labels remain; their independent Gale rows span the whole dimension, so Q_A is full-dimensional and D_A is pointed as well. This proves exact basic equivalence.

Choose z_A interior to D_A. The section Q_A∩{w:w·z_A=1} is the convex hull of the positively normalized outside Gale rows and has dimension ell-1=t. Every set of t+1 or fewer normalized rows is affinely independent since the unnormalized rows are linearly independent. In particular every supporting facet contains exactly t label points, and it is simplicial. Every label whose ray is nonextreme lies strictly inside this section: if it were in a proper face, it would be a convex combination of at most t face vertices, contradicting affine independence on at most t+1 labels. Likewise for any other global label g_i which happens to belong to the cone Q_A: if it were on a nonvertex proper face of the section the same argument excludes it, and it cannot duplicate an existing extreme ray because ell≥2 and any two rows are independent. Thus all labels in Q_A other than its actual extreme-ray generators are interior rays.

For a supporting facet of K_A, let z be a nonzero supporting covector, with g_i·z=0 on its t labels and strictly positive on the other outside labels. Via the quotient isomorphism, these strictly positive outside coordinates constitute a positive projected circuit of exactly (N-|A|)-t=q+1 labels. Conversely any projected positive circuit has exactly q+1 outside labels, so its lift z makes its t complementary labels zero. These t are linearly independent; the resulting supporting face of the section is a (t-1)-dimensional simplex facet. This proves the exact label complement bijection. For q=0, K_A is a simplex with t+1 vertices and singleton complements, also consistent.

A label appears in every circuit iff it appears in no facet of K_A, iff it is a strictly interior point of K_A. This proves the announced repair correspondence directly, and is independent of the seed-circuit choice in the earlier min-affine-envelope description. Classical Gale duality is used here as the organizing geometry; the new consequences are the complete local/nested catalog realization and the global repair-interval statement.

## 3. Nested deletion and full Boolean partition

Since [N]\B⊂[N]\A, the same z_A has positive evaluation on all outside B rays. Therefore the full normalized outside B stock is literally obtained by removing B\A labels from H_A, and K_B is its ordinary convex hull. No previously extreme retained vertex can stop being extreme upon removing other points (a strict exposing covector still exposes it). Thus R(B)⊂R(A)\B. Deleting any D⊂R(A) removes only strictly interior points; the labeled facets are unchanged and the remaining interior labels are exactly R(A)\D. For all circuits take the complement among remaining outside labels, proving the count and exact support statements in (i). The size bound |A∪R(A)|≤d+1 follows because K_A has at least t+1 vertices.

Now fix the cone Q=Q_A. Let E be its extreme-ray generator labels; there is exactly one label at each extreme ray and all are among the outside A labels. Let M contain every label whose ray is not in Q. To generate exactly Q from the complement of B, every E label must be retained and every M label must be excluded. Conversely these conditions suffice because the E rays generate Q, and every additional retained label then lies in Q. Therefore the sets B giving exactly Q are precisely M⊂eq B⊂eq L=[N]\E. The two endpoints are legitimate nonfaces: all such B have at most d+1 labels since |E|≥ell, and Q is pointed and full-dimensional, so the converse criterion in Section 2 applies. There cannot be an empty or singleton such B because all original labels are true convex vertices and the empty face also has the strict criterion (alternatively the full Gale bank has positive span equal to the entire space, since its vectors sum to zero). All cone classes are disjoint by definition, giving the full Boolean partition.

For any member B, its common hull extreme labels are E in the common positive chart. All other retained labels are interior, precisely L\B. Thus R(B)=L\B and B∪R(B)=L. The facet list is fixed across the entire interval, so c(B) is fixed and each circuit is the complement of the same facet among current outside labels. In particular each circuit includes ALL retained interior labels, and removes one such anchor every time that label is moved into B. This proves (ii).

A useful exact census identity follows. Let b_(u,k) be the number of cone classes whose minimum M has size u and whose Boolean free set L\M has size k. Let n_(r,s) count nonfaces of size r with exactly s single-deletion repair labels. Then

 n_(r,s) = sum_{u≤r, u+k=r+s} b_(u,k) binom(k,r-u).

This is an identity of an actual global Gale geometry, not a stochastic model. Its generating function is

 sum_{r,s} n_(r,s) x^r y^s = sum_{u,k} b_(u,k) x^u (x+y)^k .

At |L|=d+1 the common extreme hull has exactly ell vertices, a simplex, and all its circuit catalogs have c=t+1. The earlier saturated repair partition is precisely this extremal stratum (excluding the elementary t=0 case). For |L|<d+1 the same exact Boolean mechanism survives with arbitrary simplicial hull types and arbitrary circuit counts in the local range. No uniform unrestricted independence conclusion follows merely from this identity.

## 4. Exact projective inverse, without perturbing the prescribed input stock geometry

Let H contain t+q+1 labeled real points in affine GP in R^t. Choose one hull facet S of t labels and label its vertices indexed j=1,...,t, and the other q+1 labels indexed k=1,...,q+1. In homogeneous coordinates of dimension t+1, complete the independent S rays to a basis with any outside ray. In that basis, after positively scaling outside rays by their last coordinate, the S rays and all others are

  S_j=(e_j,0),  W_k=(u_1k,...,u_tk,1).

The last coordinate is positive on every nonside ray because S is an actual supporting facet and the other vertices AND all interior labels lie strictly to its inward side. This is a projective coordinate transformation and positive ray scaling, preserving the exact original Gale projective bank. At every parameter row j, the minimum of u_jk is attained at exactly one k: the functional (e_j,-min u_jk) has all t-1 other S rays tight and at least one W ray tight, hence at least t independent row labels. If two W rays were tight, there would be t+1 linearly independent ray labels in a proper hyperplane, impossible. Subtract these row minima to get b_jk≥0 with exactly one zero per row, preserving the exact projective bank by a homogeneous shear. The resulting rays have strictly positive evaluation under the sum-of-coordinates chart.

Choose U and W complementary orthogonal subspaces of R^d of dimensions r-1 and q. Let A consist of a centered regular unit simplex in U and C= {c_k} a centered regular unit simplex in W, with q+1 labels. Their combined d+2 seed points are GP, since they span R^d and have unique full-support affine dependence between the two positive regular-simplex averages. Take a positive linear kernel relation sum_k alpha_k c_k=0 and set

  x_j= -sum_k alpha_k b_jk c_k.

The exact kernel of the q×(q+1+t) matrix with columns c_k,x_j has parametrization (lambda,z)∈R^t×R:

  extra coefficient j = lambda_j,
  seed coefficient k = alpha_k( sum_j b_jk lambda_j + z ).

Indeed the displayed relation vanishes by the definition of x_j and the seed relation. The map is injective from coefficients at extras and the seed basis kernel, and it has the correct dimension t+1. Its row rays are EXACTLY the transformed H rays S_j and W_k up to fixed positive factors alpha_k. Because any t+1 rows of H are linearly independent, the projected columns c_k,x_j have ANY q columns linearly independent: otherwise a nonzero kernel vector supported on q or fewer columns would be zero on at least t+1 independent parameter row rays. In particular x_j is nonzero.

Only positive *radial scale changes* of each x_j will be needed to lift this exact projective data into a true GP inscribed P, not perturbations in the other projection coordinates. Such a row change x_j→s_j x_j changes b_jk→s_j b_jk, so all parameter row rays are transformed by a single invertible diagonal map on the first t coordinates and positive renormalizations of the side rays. Their exact projective geometry is preserved.

Choose a unit sphere point with projection in the positive radial direction of x_j: equivalently it lies in the open subset of the unit sphere of the linear space L_j= U⊕span{x_j} defined by projection s_j x_j with 0<s_j||x_j||<1. This is a nonempty relative-open sphere patch of dimension r-1≥1 (and any one component may be used). To choose each new site generically in that patch, we must exclude every hyperplane spanned by d earlier sites. Crucially no such affine hyperplane can contain the whole patch. If it did, it would contain the entire affine span L_j, since an open patch of a positive-dimensional unit sphere affinely spans its ambient linear space. In particular it would be linear through 0, contain U, and its quotient in W would have dimension q-1. Among those d earlier sites at least d-r=q-1 have outside labels, each with projection equal to a nonzero positive multiple of its corresponding original projected column. Together with x_j these give q independent projected columns, all supposedly in that (q-1)-space, contradiction. This handles also q=1, in which case L_j=R^d. Hence each forbidden hyperplane cuts a nowhere-dense proper section of the patch; the finitely many cannot exhaust it. Choose the new point outside all. The initial GP seed and successive choices establish full affine GP. All points lie on the same unit sphere, hence are true convex extreme vertices.

The final projected stock differs from c_k,x_j only by positive scaling of each extra, so its kernel parameter row rays are exactly the prescribed H projectivity. The original full affine Gale kernel outside A is isomorphic to the projected kernel by Section 2, so the actual outside global Gale rays coincide up to invertible transformation and positive ray scaling. A is a nonface, since C still has a positive projected dependence. Thus the complete exact projective H bank is realized. For a subset deletion D from H with |D|≤q (corresponding to B=A∪D of size≤d+1), the nested chart argument transfers all circuit and repair catalogs simultaneously. No new perturbations or repeated geometry choices are required for individual deletions.

This projective converse is strictly stronger than preserving K's labeled face lattice, but requires the supplied H stock to be GP, as is unavoidable for an outside Gale stock of an affine-GP P. It also provides a new simple proof of combinatorial universality for arbitrary simplicial auxiliary hulls: generically perturb a simplicial hull and its desired strict interior labels to GP first (preserving the hull facets), then apply this exact-projectivity theorem.

## 5. Independent exact controls

check.js constructs 32 real GP rational input stocks H, t=2..5 and initial extreme surplus p=1..4, from cyclic or stacked t-polytopes plus 4-p strict interior labels. The original t-polytope has t+p true vertices, and all H have t+4 labels (q=3). It selects a marked facet, performs exact rational homogeneous basis inversion and row-minimum shifts, and converts these exact coordinates to projected c_k,x_j. It does NOT perturb the prescribed projective coefficients. It only varies each new stereographic radial parameter on the appropriate projected direction until all five-point affine determinants are nonzero. The resulting d=4 stocks are actual rational unit-sphere stocks.

The direct exact kernel coefficient equations and all full Gale oriented-minor signs are independently verified. For every subset D of at most two outside labels (thus |A∪D|≤d), it computes the ACTUAL strict supporting facets of the reduced high-dimensional H stock and independently computes the ACTUAL physical projected positive circuits using affine Radon determinant signs on six labels. The full two label-mask lists agree by complement, as do every repair intersection. It verifies the monotonicity of repair labels and that deleting only interior labels preserves the facet list. Some originally interior labels become extreme in later reduced stocks, and all these are checked rather than silently discarded.

32 banks, 6,976 exact sequential GP determinant trials, 336 exact kernel coordinate equalities, 304 true unit-sphere labels, 1,560 projective orientation-minor checks, 1,072 reduced-stock catalogs, 21,648 physical Radon candidates, 8,596 exact matched facet/circuit label sets, 1,072 exact repair intersections, 112 interior-only deletion controls, and 858 actual newly exposed formerly interior labels (counted over reductions). Run deterministic Node BigInt checker against control.json. This is not a claim that all original nonfaces realize arbitrary unrelated Gale hull geometries simultaneously, nor an unrestricted C6 facet independence theorem.


# Actual rank-two normal planes: forced lines, partition-matroid coordinate recognition, and explicit hidden-pin obstruction branching
2026-12-27 | B4 | Pure mathematics | Stronger transparent acquisition for the low-local-rank affine chart

The preceding actual normal-family preserver algebra correctly recognized simultaneous coordinate-basis existence. For rank-at-most-two local spans there is an even simpler exact polynomial criterion using forced lines and ordinary linear/partition matroid intersection. Unlike merely failing algebraic recognition, it gives an explicit intrinsically noncoordinate actual subfamily witness. Such witnesses allow a conditional parameterized acquisition of a hidden small parity-pin modulator when their measured actual span ranks remain small. This is not a generic modulator bound or universal source solver.

## 1. Actual affine chart and desired simultaneous coordinate basis

Start from a VERIFIED actual affine truth chart \(x=x_0+L t\), free parameter space U and dual D=U*. Keep every original physical row and its exact literal affine offsets. Assume each local linear-normal span W_r of the actual row readouts has dimension at most two. The goal of this section is deciding whether there exists a global basis of D such that EVERY W_r is spanned by a subset of that basis (an actual common coordinate basis). If found, all original row predicates are true Boolean tables on at most two basis evaluations, giving exact 2SAT with their actual offsets as in the preceding normal-algebra theorem. No claim that every rank-two family admits such a basis.

Deduplicate identical nonzero normal subspaces for the recognition combinatorics only (preserve actual owner row IDs and all original constraints for backfill). Ignore dimension-zero spans in this basis test. Distinct rank-two subspaces are called planes, and rank-one subspaces lines. Over GF2 each line has one unique nonzero vector; a two-dimensional plane has exactly three such vectors, any two distinct ones independent.

Construct the actual set F of forced lines:
- every actual rank-one subspace;
- every nonzero intersection line of two DIFFERENT actual rank-two planes.

All these lines and their provenance one row or pair of rows are mechanically computed by Gaussian on actual input subspaces. In any simultaneous coordinate basis, every forced line must itself be the span of a basis vector: a rank-one coordinate subspace is one basis line, and the intersection of two coordinate subspaces is spanned by their shared basis vectors, so a one-dimensional intersection is a basis line. This is a strong necessary condition independent of signs or affine origins.

If the distinct forced vectors are linearly dependent, the family cannot be simultaneously coordinate. In particular a plane containing three different forced lines is impossible (those three sum zero). These simple obstructions can already be recorded from actual provenance. For the remaining steps assume F is linearly independent and write \(F_0=\operatorname{span}F\).

For every distinct actual plane P let \(f_P=|\{g\in F:g\in P\}|\le2\), and define its demand \(d_P=2-f_P\). Its candidate optional lines are its nonzero vectors not in F. A candidate optional line belongs to at most ONE distinct input plane: if it belonged to two, their intersection would be precisely that line and it would be forced. This distinguishes actual overlap constraints from treating all local choices as independently labeled vectors. Ignore demand-zero planes in selection; they are already spanned by their two forced lines.

## 2. Deterministic exact coordinate criterion by linear/partition matroid intersection

Project all candidate optional vectors to the actual quotient \(D/F_0\), retaining their original line and plane label. On this labeled ground use the linear matroid of their projected vectors and the partition matroid allowing at most d_P choices from plane P. Zero images are loops; repeated quotient vectors with different actual origins are parallel in the linear matroid as usual. Acquire a maximum common independent set by ordinary polynomial-time linear/partition matroid intersection.

The family is simultaneously coordinate IF AND ONLY IF the maximum size equals the total demand \(D_{\rm tot}=\sum_P d_P\).

**Sufficiency.** Take the actual original forced lines together with the selected original optional lines. They are linearly independent in D, because F is independent and the selected quotient vectors are independent modulo its span. In each actual plane P, exactly f_P forced and d_P chosen optional vectors lie in it, summing to two independent actual vectors; the plane is thus spanned by these basis vectors. All rank-one rows already have their forced vector. Extend the selected independent vector bank to an actual global basis of D by Gaussian. Every local span is coordinate in that basis. This proves there is no extra need to align orientations/affine offsets at the basis-recognition stage. The latter are handled by the actual row tables.

**Necessity.** Any simultaneous coordinate basis contains each distinct forced vector (over GF2 its unique nonzero representative). A coordinate input plane contains exactly two actual basis vectors, f_P of which are forced and the other d_P optional by construction. These selected optional lines are distinct across different planes, since any shared nonforced line was ruled out. As members of the global coordinate basis their quotient images are independent modulo F_0. They provide a common independent set filling every demand. Thus the criterion cannot reject a coordinate family.

This proof includes the possible complication that the span of many forced lines intersects a plane in a direction that is not itself one of its forced lines: the quotient linear rank test then correctly exposes the missing dimension. It does not incorrectly assume that global independence of the forced vector set alone settles extension.

The full criterion, including all candidate options (at most three per plane), is acquired in polynomial work in actual row count and chart rank. On success it constructs an actual basis of the genuine dual free parameters. The evaluation map of this basis is an injective/surjective binary coordinate map on U, so for each original row compute its true literal satisfaction table in its at most two separated bits with the exact original affine offsets. Exclude each false table entry by a unary/binary clause or a constant contradiction. Ordinary exact 2SAT with Gaussian inverse and original physical verification then solves the original chart. If it is target-complete, exact failure is exact source NO; otherwise only chart NO. No Max2SAT near solver or generic simultaneous-coordinate theorem for all affine rank-two charts is inferred.

The preceding actual graph-normal strict carrier (blind XOR-quartet parser, edge planes span(e_u,e_v)) satisfies this criterion with every vertex line forced by the intersection of two incident distinct edge planes. Thus all demands vanish after the independent forced bank is acquired; the same strict plane-hit≥n/2 versus coordinate solvability comparison applies. This is a simpler algebra-free rank-two acquisition on that same actual stock, not a new tuned control.

## 3. Explicit intrinsically noncoordinate subfamily witnesses

If the family is not coordinate, the criterion can return an actual subfamily whose noncoordinate property persists under EVERY linear quotient that is injective on the span of this subfamily. This is more useful for a hidden-pin search than merely failing to find a basis.

### 3.1. Forced-line dependence witness

If the distinct vectors of F are dependent, choose a nonempty actual dependence (for example obtain a fundamental circuit by Gaussian). For each vector in this dependence include its actual provenance: either the rank-one row, or the two distinct actual planes whose intersection line gave it. In any coordinate basis for the included ACTUAL local subfamily, all these dependence vectors still must be basis lines (their same rank-one spans or true pair-plane intersections occur in that subfamily). Distinct basis vectors cannot be dependent. Thus this included subfamily is intrinsically noncoordinate. The special case of three forced lines in one plane is a small such witness with at most six provenance planes (and one may include that plane too). The general dependence may be long; only actual measured span rank is used.

### 3.2. Actual generalized Rado/Hall deficiency certificate

Suppose F is independent but the optional linear/partition intersection does not fill all demands. The generalized independent-transversal condition gives a set of planes \(\mathcal P\) with
\[
 r_{\rm lin}\left(\bigcup_{P\in\mathcal P}
            \text{its projected optional lines}\right)
 <\sum_{P\in\mathcal P}d_P .
\]
Here is a direct derivation from the standard matroid-intersection min-max formula. If there is a deficient ground cut S, then \(r_{\rm lin}(S)+r_{\rm part}(G\setminus S)<D_{\rm tot}\), i.e.
\(r_{\rm lin}(S)<\sum_P\max(0,d_P-|G_P\setminus S|)\),
where G_P is that plane's projected option ground. Take all planes with positive term as \(\mathcal P\). Their full union lies in S plus at most \(\sum_{P\in\mathcal P}|G_P\setminus S|\) extra labeled elements, so its linear rank is strictly less than their total demand. This yields the displayed true deficiency. Alternatively acquire such a \(\mathcal P\) by polynomial submodular minimization of the actual rank of the union of its option sets minus its modular total demands; standard rank-of-union submodularity applies. No generic small number of planes in the witness is assumed.

Let \(U_{\mathcal P}=\sum_{P\in\mathcal P} W_P\). The projected union of all their optional lines spans exactly \((U_{\mathcal P}+F_0)/F_0\): each plane's forced lines project to zero; all remaining vectors generate the plane's image (demand-zero planes lie wholly in F_0). Hence the displayed deficiency says
\[
 \dim U_{\mathcal P}-\dim(U_{\mathcal P}\cap F_0)
 <\sum_{P\in\mathcal P}d_P .
\]

We must retain enough actual forcing provenance to make this deficiency an obstruction on a real subfamily, not rely on forced lines from rows outside it. Choose a basis of the intersection \(U_{\mathcal P}\cap F_0\) by Gaussian and express its vectors in the independent ACTUAL forced line bank F. Let F' be the subset of actual forced lines appearing in these expressions, augmented by ALL forced lines contained in any plane of \(\mathcal P\). Then \(F'_0=\operatorname{span}F'\subseteq F_0\), and
\[
 U_{\mathcal P}\cap F'_0=U_{\mathcal P}\cap F_0 .
\]
For all f∈F' include its actual forcing provenance (one actual rank-one row or two actual distinct planes with that intersection), and include all planes in \(\mathcal P\). This is the witness subfamily.

In any coordinate basis for this subfamily, every F' vector must be a distinct coordinate basis vector by its actual retained provenance. Each plane of \(\mathcal P\) has exactly its original f_P forced vectors contained in F' (all were included), so it would need d_P additional coordinate basis vectors. These additional vectors cannot lie in F' and cannot be shared across two different planes of \(\mathcal P\): any shared line was a forced intersection line inside those planes and is in F'. Therefore all \(\sum d_P\) additional vectors would be independent modulo \(F'_0\) (basis vectors outside forced set), while they lie in \(U_{\mathcal P}\). The dimension inequality with \(F'_0\) just proved forbids that many independent vectors. Hence this actual included subfamily is intrinsically noncoordinate. Extra forced requirements of the provenance rows cannot repair the already established contradiction.

This construction makes no assumption that the whole original F is small; measured support rank of the witness may be large, in which case the later parameterized acquisition has no advantage.

## 4. Quotient-injectivity preservation of an intrinsic actual obstruction

Let \(\mathcal W\) be either actual noncoordinate witness subfamily, and let \(Z=\sum_{W_r\in\mathcal W}W_r\subseteq D\) be its actual dual span, of measured rank q. Suppose some hidden actual normal pin subspace \(H\subseteq D\) would make the WHOLE local span family coordinate after quotient by H. Then necessarily
\[
 H\cap Z\ne 0 .
\]

Proof. If the intersection were zero, the quotient D→D/H would be injective on Z, giving an isomorphism of Z with its image and preserving ALL linear relations, actual subspace dimensions, intersections and sums among the included witness spans. In the alleged coordinate family in D/H, the images of the witness spans are coordinate subspaces in some common basis. Their sum is a coordinate subspace as well, with its own subset of that basis. Restrict to this summed image of Z and pull the basis back through the injective isomorphism, obtaining a coordinate basis of the original ACTUAL witness subfamily. This contradicts its intrinsic obstruction. This proof uses only linear geometry and not the affine sign values of pins.

The rank q is that of the entire actual witness span including any required forcing provenance, NOT just a count of offending plane labels or rank of their quotient option ground. This matters for validity of the hidden-space intersection claim.

## 5. Conditional hidden-pin basis modulator acquisition

Suppose for a starting verified affine truth chart there exists a hidden actual pin-normal space H* of rank at most h, with SOME choice of its independent parity values compatible with a true exact target, such that on the resulting quotient every local normal span is simultaneously coordinate. This is a conditional comparator, not assumed generic. We do not know H*, its parity values, or the true target.

At each current chart (local ranks still <=2 because affine restriction cannot increase a row's normal rank):
1. Run the exact coordinate test above. If coordinate, solve the actual true-offset 2SAT leaf and verify every original physical row.
2. Otherwise obtain one explicit actual intrinsically noncoordinate witness subfamily and its full span Z of measured rank q. Enumerate each NONZERO vector z of Z (2^q−1 choices) and each parity value on it (two). Branch by pinning that one actual nonzero current covector, update the actual affine chart and reparameterize.
3. Stop at an explicit depth cap h or at an independently verified terminal.

For a current branch still containing the true comparator and with a residual hidden pin space H, Section 4 proves H∩Z nonzero. Thus one branched z is a genuine hidden pin vector; choose the true target's value in that branch. In its quotient the remaining hidden space is H/<z> of rank one less; applying its inherited true pins still yields exactly the original coordinate target chart. Hence along at least one path the hidden rank decreases by one at every nonterminal step, the true target is preserved, and by at most h steps a coordinate leaf is reached and solved.

It would be INCORRECT to pin the entire witness span Z merely because it meets H. Extra arbitrary quotient normals outside the hidden H can destroy simultaneous-coordinate property even if the hidden-quotient family was coordinate. This is why the algorithm branches over one nonzero actual vector in the obstruction span, and its correctness uses the path that always remains within the hidden normal space. Other branches need not have a hidden comparator or satisfy useful shrink conditions; they remain honest bounded searches.

If on the considered recursion the required discovered witness spans have rank at most Q, the branch factor is at most \(2^{Q+1}\) and depth at most h, so work is
\[
 2^{O(h(Q+1))}\operatorname{poly}N
\]
plus exact physical backfill. Under the actual uniform measured witness-rank cap this is strict QP if h(Q+1)=O(log²N), and polynomial if h(Q+1)=O(logN). It can also be implemented with a per-node cap returning UNKNOWN on oversized measured witnesses, with correctness conditional on a hidden-compatible path remaining within cap. No generic h or Q is asserted, and merely having rank-two local rows does not imply them.

Any verified exact word is genuine. On a promise family where all YES satisfy the stated target-compatible hidden modulator and measured witness cap, failure to find a word in the bounded search rules out YES on that family; without such a guarantee the capped failures/oversized witnesses are UNKNOWN, not arbitrary source NO. If every branch in a separate actual complete exhaustive search is proved infeasible, ordinary exact-NO logic still applies.

## Scope

The forced-line/partition matroid criterion is a particularly simple exact recognition for genuine rank-two local span families, and the actual obstruction provenance makes it usable in a target-compatible pin search. It complements the earlier algebra criterion (valid in higher local ranks) and older plane-hitting measures. It is not a theorem that sparse physical normal pivots universally produce a favorable local chart, that pinning arbitrary extra rows is safe, or that every true source has a small coordinate modulator. All polars/ranks here are from actual verified affine chart coordinates, all final constraints use true affine offsets/physical table verification, and no universal NP inclusion or source hardness lower bound is claimed.

# C2: very-large-radius balls have linear strong nets on every fixed finite stock, even with arbitrary degeneracy

This is a source-free geometric upper on one difficult ultra-flat regime. First we obtain an exact lexicographic trace representation once the radius exceeds an explicit shape-conditioned threshold. Then we prove linear strong nets for the entire enlarged lexicographic range family. No low-overlap or pair-codegree hypothesis is required.

## 1. Lexicographic ranges and the exact large-radius representation

Let P={p_i} be any finite distinct stock in R³. A lexicographic plane-disk range is

  {p in P: F(p)<0} union (P∩{F=0}∩D),

where F is a nonconstant affine form and D is an arbitrary planar open or closed disk in its boundary plane {F=0}. The disk may be empty, and the whole trace on the plane may be selected. Empty or full stock ranges are also allowed.

There exists R_0(P)<infinity such that every actual Euclidean ball trace on P of radius at least R_0(P) is a lexicographic plane-disk range. This includes arbitrary coplanar, collinear and other degenerate labels.

A simple compactness proof: otherwise take radii tending to infinity and offending traces, then a subsequence with one fixed mixed trace (there are finitely many label subsets). A hit and nonhit imply ||c||=R+O_P(1). Divide the actual negative-inside power ||p||²-2c·p+||c||²-R² by 2||c||. The coefficients have a subsequential limit F nonconstant affine, since the linear coefficient is a unit direction, and the constant term stays bounded. At every nonzero F-value its strict sign agrees with the fixed actual trace. At the zero plane use the actual disk intersection with the original ball, for any sufficiently late term of the subsequence. This is exactly a lexicographic representation of the fixed trace, contradiction. Open and closed conventions are handled by the actual planar disk convention on the zero plane; nonzero values are strict.

There is also an explicit finite threshold without genericity or leading-margins. Translate the stock into ||p_i||<=B0 and let l_i=[1,p_i] in R^4 with ||l_i||<=K. Let b>0 be the minimum smallest singular value of all linearly independent subsets of at most four such rows. This is positive for any finite stock (dependent subsets are simply omitted). Put F0=8K/b>=8.

For a mixed actual trace and R>=2B0 its center has L=||c||>=R/2. The same normalized powers have the form l_i·w+e_i, where ||w||>=1 and |e_i|<=B0²/R=:E. It suffices that

  E F0^4 < b/4.                                      (1)

If E=0 the representation is immediate; otherwise let delta_j=E F0^j and S_j={i: |l_i·w|<=delta_j}, j=0,...,4. Each S_j has rank at most three: four independent rows would give ||Lw||<=2delta_j<b while the least singular value gives ||Lw||>=b||w||>=b. Among the four nested rank increments at least one vanishes; choose j with span(S_j)=span(S_{j+1}). Pick an independent basis of rows in S_j and choose the minimum norm correction v setting their scores exactly to zero, with ||v||<=sqrt(3) delta_j/b (if no rows, take v=0). Then w'=w-v is nonzero by (1), and all rows of S_{j+1} evaluate to zero. Every row outside S_{j+1} has margin >delta_{j+1}=8K delta_j/b, strictly larger than the perturbation K||v|| and the actual error E. Its sign is unchanged and agrees with the true trace. In a mixed trace the resulting affine form cannot be a nonzero constant unless it represented the whole or empty trace, so its boundary is an actual plane. On that plane the original ball intersection remains a planar disk.

Thus one may take, for B0>0,

  R_0(P)=max(2 B0,8 B0² F0^4/b).

This is O(B0+B0² K^4/b^5). Using max-coordinate center normalization instead of Euclidean length merely changes fixed constants and gives the same argument with exact rational parameters. A conservative b lower bound can be computed from Gram determinants: for an independent row matrix with r<=4 rows, product of singular values equals sqrt(det LL^T), and every singular value is at most 2K. Hence its smallest singular value is at least sqrt(det LL^T)/(2K)^(r-1). This makes the finite threshold explicit even on arbitrarily degenerate rational stocks. It is *not* uniform over all shapes or precisions: tiny nonzero independent-row determinants can make R_0 enormous.

## 2. Linear strong nets for the lexicographic family

We prove universally that for every finite planar/3D-degenerate or full 3D stock of N labels, the entire lexicographic family has a strong k-net of O(N/k) labels. This does not restrict the number of affine planes or disks allowed. The classical O(1/epsilon) strong net bounds used below are those for three-dimensional halfspaces and planar disks (Matoušek, Seidel and Welzl, *How to Net a Lot with Little: Small Epsilon-Nets for Disks and Halfspaces*, SoCG 1990, corrected version linked at https://kam.mff.cuni.cz/~matousek/oldpaps.html). Intervals on a line have the elementary linear bound. All constants here are absolute. For k<16 the entire stock is an O(N/k) net, so assume k>=16.

For any k-heavy lexicographic range, if its strict halfspace side contains >=k/2 labels, one common three-dimensional halfspace net at threshold ceil(k/2) already hits it. Otherwise its boundary disk has at least k/2 hits and its oriented plane E has fewer than k/2 stock points on the designated strict side. Put s_E=|P∩E|>=k/2. Let ell_E be a line containing as many boundary labels as any line in E, and write out_E=s_E-|P∩ell_E|.

We split into two cases by out_E.

## 3. Rich transverse plane carriers have total stock incidence O(N)

Consider all oriented planes E with s_E>=k/2, no more than k/2 labels on the designated strict side, and out_E>=k/4. These planes are finite because their boundary labels are not all collinear and therefore each is determined by some noncollinear triple.

Use one Bernoulli sample S of the original stock at probability p=1/(2k). For a fixed such oriented plane and any fixed q in P∩E, the other boundary labels partition into classes on lines through q. Each class has size at most s_E-out_E-1 <=s_E-1-k/4. We can divide the classes into two unions U,V, each of size at least k/8 (round up or use a fixed smaller constant): if a class has size >=k/8, take it and its complement, whose size is >=k/4; otherwise accumulate classes until size >=k/8 but <k/4, leaving at least s_E-1-k/4>=k/8 since k>=16. Any label from U and any from V form a noncollinear triple with q.

The event that
- q is sampled,
- at least one label from each of U,V is sampled,
- no label on the designated strict side is sampled

has probability >=c p for a fixed absolute c>0, by independence of the disjoint sets, p=1/(2k), U,V of size >=k/8, and <=k/2 labels on the excluded side. On this event E is a supporting plane of conv(S) containing a noncollinear triple, and q is a sampled label on its exposed two-dimensional face.

The total number of incidences (sampled label, oriented supporting plane carrying a two-dimensional face) is O(|S|). For a full-dimensional 3D hull, its vertex-facet incidences sum to twice the number of hull edges (sum the per-face edge counts), hence O(number of hull vertices) by the planar graph bound. A nonvertex sample label on the boundary belongs to one facet if in its relative interior, or two if in an edge's relative interior. Interior labels belong to none. If the sample hull has dimension two, only its own affine plane can carry a two-dimensional exposed face, counted at most twice in orientations; lower dimensions cannot trigger the event. Thus the same O(|S|) bound is valid with every degeneracy and with all stock labels, not only extreme vertices.

Sum the event probabilities over all such E and their labels q, and use the expected total incidence O(pN):

  c p sum_E s_E <= O(pN),
  hence sum_E s_E = O(N).

For each of these finite planes take a planar disk strong net at absolute threshold ceil(k/2) on its stock P∩E. Their union costs O(sum_E s_E/k)=O(N/k). It hits all heavy lexicographic ranges whose designated boundary plane is in this transverse class. This does not require their disks' actual traces to have low overlap.

## 4. Almost-collinear plane carriers reduce to rich lines of total stock incidence O(N)

For every remaining heavy lexicographic range in the second case, its plane E has out_E<k/4. Its boundary disk has >=k/2 hits, so it must contain >k/4 stock labels of ell_E. Group these planes by their chosen maximum-stock line ell. For each distinct such line, retain one oriented plane witness E carrying it, with <=k/2 strict-side labels and fewer than k/4 boundary labels off ell. There are finitely many relevant lines, all with >=k/4 stock labels.

In the same Bernoulli sample, for any fixed label q on ell the event that q and at least one other ell label are selected, and no label on the witness's designated strict side or in its boundary off ell is selected, has probability >=c' p. Indeed the line has at least k/4 labels, and the excluded disjoint stock has size <3k/4. On this event the witness plane exposes exactly a nondegenerate segment on ell in the sample hull. Thus it is an exposed one-dimensional face (edge), with q a sampled label on its line.

Distinct such lines can correspond to distinct edges of the hull; one line cannot support two different exposed edge segments, since its intersection with the convex hull is one segment and the line lies in its supporting plane. The total number of incidences (sampled label, exposed edge) is O(|S|): hull vertex degrees sum to twice its edges (linear in vertices for a 3D polytope), a nonvertex sample label in the relative interior of an edge lies on one edge, and lower-dimensional polygon or segment hulls obey the same bound (if hull itself is a segment, there is at most its one line). Thus

  sum_ell |P∩ell| = O(N)

by the same expectation argument. On each line take an interval net at absolute threshold floor(k/4) (or ceil as needed, using the >k/4 bound). The intersection of a planar disk with a line is an interval or empty; this net hits every relevant boundary disk. Total cost O(sum_ell |P∩ell|/k)=O(N/k).

The union of the initial halfspace net, all transverse-plane disk nets, and all relevant line interval nets is therefore a strong O(N/k) net for the entire lexicographic family.

## 5. Consequences and scope

By section 1, for *every fixed arbitrary finite stock* in R³ and every integer threshold k, the entire family of actual balls whose radii are at least R_0(P) admits a strong net of O(N/k) labels. The constant is universal, and the same shape-conditioned radius cutoff works for all k. The argument works equally for exterior dimension degeneracies, arbitrary real coordinates, and arbitrary center locations. No quantitative margin on a hit or miss is required.

The result gives a clean general treatment of the true very-flat limit, beyond the previous generic local shape theorem or displaced-virtual-disk regime. On its own it is not a solution of C2's changing-stock arbitrary-precision question: for N growing, R_0(P_N) can grow much faster than the stock diameter, and actual query radii may lie below that threshold despite being astronomically large in absolute units. The companion negative control is a tetrahedron flattened to height 2^-110 about its interior center with a genuine ball of center length 2^100 hitting just that center; no lexicographic representation exists on this generic five-label shape, so a merely large absolute radius does not justify the conclusion. The determinant threshold rather than a spread-only radius statement is essential.

For completeness, the same carrier incidence method first gives a simpler O(N k^4) bound on pairwise-low-overlap k-uniform lexicographic traces using shallow planar-disk counts: without splitting planes by transverse reserve one can sample a fixed triple through each q at probability p³, giving total incidence O(N k²), then count shallow disks O(s k²). The refined reserve split in sections 3–4 is stronger and yields the uniform strong-net upper above. This note does not claim that a small net alone bounds the number of low-codegree traces; that simpler counting argument is a separate valid consequence if needed.

## 6. Exact controls

The companion replay uses rational rank-correction and true huge-radius powers on a highly degenerate stock with coplanar and collinear boundary carriers, explicitly finding a supporting affine plane and reproducing disk/strict-side traces. It enumerates all samples of a small degenerate stock to check the exposed facet/edge label incidence counting and the quantitative lower event probabilities. A separate genuine large-absolute-radius tetrahedron control fails lexicographic representation outside the shape threshold, as expected.

The exact replay uses max-coordinate center normalization for rational score repair (the same proof with a fixed factor change in the threshold). It tests a mixed stock containing six collinear and twelve coplanar labels, as well as its all-planar subset, with actual center lengths of order 2^89 and 2^70 respectively, verifies every corrected boundary disk power by literal orthogonal center projection, and enumerates all 2^14 subsets of the mixed stock for the carrier expectation argument. It finds six oriented transverse plane carriers with 44 total labels and five relevant line carriers with 18 total labels at k=8. The true tetrahedron counterexample has all four-row affine determinants nonzero, while its central hit is the strict average of the four nonhits. Any lexicographic trace on this generic stock would be an affine halfspace trace after independent repair of at most three boundary labels; hence no lexicographic representation can isolate that interior hit. The huge-radius actual ball does so, confirming the shape-dependent threshold is necessary.

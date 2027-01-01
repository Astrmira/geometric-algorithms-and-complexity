# C6 — universal sign-coherent affine bases via simplicial projective chambers

## 1. Exact universal result

Let P be any actual convex d-polytope with N≥d+3 true vertices in affine general position, d≥2. For any d+1-label affine basis K, express each outside point w as its unique affine combination of K, with barycentric coordinate vector lambda(w)∈R^(d+1), of coordinate sum 1. Every coordinate is nonzero by GP and every such vector has both positive and negative coordinates by convex extremality.

Call K a sign-coherent basis if the sign vectors of ALL outside points belong to a single pair of opposite orthants: equivalently there is an unordered nontrivial bipartition K=A⊔R such that every outside point w has either

  lambda_A(w)>0 and lambda_R(w)<0   (coordinatewise),
or
  lambda_A(w)<0 and lambda_R(w)>0.

One or both orthants may be occupied, and this partition is unique up to interchange. Let b(P) be the number of such actual bases. Then:

  b(P)≥N.

For every original vertex v, at least d+1 coherent bases contain v and at least ell=N-d-1 coherent bases do not contain it. These are sharp simultaneous universal lower bounds for b and incidences, attained for example by even-dimensional neighborly cyclic stocks (and by the other cyclic examples in the exact controls). No claim that every simplex basis has the coherence property is made.

More precisely the coherent bases are in exact canonical bijection with the simplicial PROJECTIVE chambers of the original global Gale hyperplane arrangement. Thus the new result transfers Shannon's theorem to real barycentric sign geometry of arbitrary convex vertex stocks.

## 2. Direct exact equivalence via dual coordinates

Write ell=N-d-1≥2 and let G be the N×ell Gale matrix, whose columns are a basis of the kernel of the full affine-coordinate matrix. Every ell rows of G are independent, as proved by complementary minors. Its hyperplanes H_i={z:g_i·z=0} form a simple essential real projective arrangement in RP^(ell-1).

Fix K of size d+1 and its complement E of ell labels. The rows g_i, i∈E, form a basis of the covector space. Let z_i be its dual basis of vectors, so g_j·z_i=1 when j=i and otherwise zero on E. The affine dependence Gz_i has coefficient 1 at p_i, zero at the other outside labels E minus i, and hence, by uniqueness of affine barycentric coordinates, its coefficients at K are

  g_k·z_i = -lambda_k(p_i),   k∈K.

All these numbers are nonzero. Each choice of signs epsilon_i on E defines the simplicial closed orthant cone D=pos{epsilon_i z_i:i∈E}; its interior consists exactly of strict inequalities epsilon_i g_i·z>0 for all i∈E. For a k∈K the arrangement hyperplane H_k does not cut this interior iff its evaluations on the independent extreme generators epsilon_i z_i all have the same strict sign. The necessity holds because opposite signs on two generators yield a point with zero evaluation in the interior by adding sufficiently small positive contributions of all other generators and adjusting the two coefficients; sufficiency holds by strict linearity.

Therefore D is itself a chamber of the full arrangement with exactly E as facet hyperplane labels iff the signs of epsilon_i times (-lambda_k(p_i)) are independent of i for every fixed k∈K. This is exactly sign coherence of the basis K: all the outside sign columns of lambda are equal up to reversal. If the condition holds, fixing one reference sign column determines all epsilon_i up to simultaneous reversal. Thus each coherent K gives one projective simplex chamber, counted antipodally once. Conversely any full simplicial chamber has ell bounding facet hyperplanes E with independent normals. Its cone is exactly the intersection of those ell defining halfspaces (the standard facet representation of a full-dimensional pointed polyhedral cone). Its extreme generators are signed dual basis rays as above, and none of the remaining H_k cuts its interior. Thus K=E-complement is coherent. The map is unique in both directions, preserving all label incidence.

Equivalently the sign matrix whose columns are the barycentric signs of all outside points w and whose rows are the basis labels k has rank one as a matrix of real ±1 entries (or rank-one sign factorization into a row sign vector and an outside-column sign vector). This is an exact affine criterion, not a heuristic low rank approximation.

## 3. Counting and incidence

R. W. Shannon, "Simplicial cells in arrangements of hyperplanes," Geometriae Dedicata 8 (1979), 179–187, DOI 10.1007/BF00181486, primary theorem abstract at https://link.springer.com/article/10.1007/BF00181486 . For an N-hyperplane arrangement in RP^k that is not a near pencil, every selected hyperplane is a facet of at least k+1 simplicial projective cells and is not a facet of at least N-k-1 such cells. Thus at least N total. Our arrangement is simple essential with N-1≥ell; it is not a near pencil. Here k=ell-1. For ell=2 the N projective intervals directly give the same count and incidence bounds.

A chamber facet label set E is precisely the complement of its coherent original affine basis K. Shannon's exact two inequalities therefore give b(P)≥N, at least ell coherent K excluding each specified vertex, and at least N-ell=d+1 coherent K containing each specified vertex. If b(P)=N, all these per-label incidence counts are equalities; each label occurs in exactly d+1 coherent bases. This statement involves NO assumption of neighborliness or inscribability.

## 4. One-sided versus two-sided coherent bases: actual geometric meanings

Suppose a coherent basis K has only ONE occupied sign orthant, orienting its partition so every outside w has positive coefficients at A and negative at R. For each a∈A the hyperplane lambda_a=0 supports P on K minus a, since all other vertices have strictly positive lambda_a and the remaining basis labels exactly zero. Thus every K minus a is an actual simplex facet, R is an actual face, and the proper subsets of A are faces. Rearranging the affine dependency w=sum_k lambda_k(w) p_k gives a positive Radon intersection between A and R union {w}; hence A is a nonface, necessarily minimal.

The actual link of R contains all facets A minus a and hence contains the entire simplex boundary on A. This is already a closed full-dimensional spherical subcomplex of the link (dimension d-|R|-1=|A|-2). Facet adjacency of a convex polytope face link is connected; every ridge of that simplex boundary already has its two incident facets, so no further facet can be adjacent, and the whole actual link is exactly that boundary. For |A|=2 its link is the 0-sphere on two vertices, also directly exact.

Project along aff(A). The |R|=d-|A|+1 projected anchor vectors are independent, and every outside w projects into their strict negative cone by the barycentric signs. All positive circuits are exactly R union {w}, one for each w outside K, since any positive relation with any such w requires every anchor. There are ≥2 such outside labels, so A is saturated and R is exactly its full repair intersection. Thus one-sided coherent bases yield genuine saturated minimal nonfaces and their actual minimum simplex links, not just a symbolic Radon sign.

Conversely suppose A is a minimal nonface with saturated repair anchors R of size q=d-|A|+1. By the earlier positive-circuit saturation theorem the circuit list is exactly R union {w} for every outside w outside A∪R; equivalently every w projects into the strict negative cone of R along aff(A). In the affine basis K=A∪R, all coefficients at R are therefore negative. All coefficients at A must be positive: otherwise the positive side of the affine Radon dependency on K union {w} is a proper subset of A (the w coefficient belongs to the part with negative barycentric coefficients), which would be a face by minimality and hence strictly separate from the disjoint opposite convex hull. Since no coefficient is zero, the remaining orthant is precisely +A/-R. This gives the converse for saturated minimal nonface A. For a NONneighborly polytope, the converse from a minimum-size link alone is not asserted: the earlier true counterexample with a minimum link but unsaturated corresponding A remains valid.

If BOTH opposite orthants are occupied, take one outside w of each kind. One gives an actual Radon intersection between A and R union {w}; the other gives one between R and A union {w'}. Consequently both A and R are disjoint actual nonfaces. The basis is not one-sided and its count cannot be replaced by a saturated minimal nonface. Neither A nor R is asserted to be inclusion-minimal in this case. In a true convex vertex stock both groups have size≥2 here.

Thus the exact universal Shannon count may be stated as a joint lower bound on the number of saturated minimal-nonface banks and the number of two-sided coherent Radon banks. It is not a lower bound of N on the first class alone for arbitrary convex P.

## 5. Parity classification for maximally neighborly polytopes

For d=2k even and P k-neighborly, an affine Radon relation involving a basis K and one outside w must have both sign sides of size k+1, by neighborliness. Therefore the negative barycentric label count is k and the positive count k+1. Opposite orthants cannot both occur (the would-be negative count k+1 would violate the balanced Radon partition). All coherent bases are one-sided with |A|=k+1, |R|=k, proving again the sharp s(P)≥N theorem and its exact incidence transfer for saturated missing faces. This is an alternative direct proof of the earlier minimum-link/Shannon result.

For d=2m-1 odd and P (m-1)-neighborly, the d+2=2m+1-site Radon sign sizes must be m,m+1. Therefore the negative barycentric label count is m-1 or m, while the positive count is m+1 or m respectively. There are exactly three possible TYPES of coherent basis (some need not occur in a particular stock):

  (i) one-sided with |A|=m, |R|=m;
  (ii) one-sided with |A|=m+1, |R|=m-1;
  (iii) two-sided with |A|=|R|=m.

In the first two cases the geometric minimal nonface/actual simplex-link statements apply as above; in the third case both disjoint m-sets are actual nonfaces and each outside vertex lies in one of the two opposite orthants. Shannon thus guarantees at least N total across these three distinct phenomena; no separate lower bound of N on either of the one-sided types is inferred. This helps explain why the even-dimensional proof of saturated-middle abundance does not mechanically generalize to odd dimensions. The odd cyclic controls exhibit both one- and two-sided types. The tempting constant lower bound d+2 on the odd one-sided count (suggested by these cyclic examples) is not even generally valid: actual d=3,N=7 and N=8 paraboloid GP controls have only four one-sided coherent bases, not five. The new universal statement is the total count including the essential opposite-orthant banks.

## 6. Independent exact controls

check.js creates actual GP integer paraboloid, cyclic and earlier rational sphere stocks, plus odd-dimensional cyclic banks in dimensions 3,5,7. It independently enumerates all original d+1-bases and uses exact affine determinant ratios to compute every outside point's full barycentric sign vector (no geometry approximations). It checks sign coherence simply by equality modulo reversal. Separately, it computes the integer Gale transform from the original homogeneous affine matrix, enumerates all projective chamber signs by completing the zero signs at every simple extreme intersection line, and determines its simplicial chambers by the number of distinct extreme-ray lines (exactly ell). The complete set of coherent K equals the simplicial chamber set, and every complete tope sign vector is checked from the barycentric signs on its signed dual basis.

For every one-sided basis, independently check A's minimal nonface property, R's actual minimum-size link from all actual supporting facets of P, and the full projected positive circuit list by affine Radon determinants, all exactly R plus one outside label. For every two-sided basis, both disjoint groups are independently checked to be actual nonfaces by original facets. The parity classification is checked whenever the original stock really is neighborly. All per-label Shannon incidence inequalities are checked directly.

60 actual stocks (the ell=1 exceptional small cases skip the arrangement theorem), 4,826 actual bases, 111,632 integer barycentric coefficient signs, 46,976 exact chamber completions, 3,602 full projective chambers, and 524 exact matched coherent bases/simplicial chambers. Among these are 287 one-sided and 237 two-sided coherent banks, 923 independently exact one-sided positive circuit masks, 287 actual minimum links, 474 actual two-sided nonface checks, and 398 incidence checks. The original hull tests recognize 15 odd-dimensional and 10 even-dimensional neighborly checked banks and verify their appropriate types. Run Node BigInt checker against control.json. The finite controls support but do not replace the general analytical equivalence to Shannon's classical theorem.


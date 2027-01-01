# C6: complete exact weak-colouring and independence census of all real neighborly 4-polytopes through 11 vertices

## Finite original-proposition result

Every actual neighborly four-dimensional polytope on 5 <= N <= 11 vertices is weakly 2-colourable: its vertices can be partitioned into two sets neither containing a whole facet. The minimum possible facet-independence number at each N is respectively

  N =         5  6  7  8  9  10  11
  min alpha = 3  4  4  5  5   6   6.

For N=11 every real combinatorial type has alpha exactly 6 or 7, with 12,402 and 1,533 types respectively. The smallest number of unordered valid weak two-colourings is 16 (type 11436); the largest is 55. This is a finite exact statement over **all actual neighborly four-polytopes of the stated sizes**. It relies on a published exhaustive classification of real neighborly types, not on completeness of an unverified sample. Outside this size range neither weak 2-colourability nor a general linear alpha bound is claimed. The monograph's non-neighborly construction with slowly diverging missing degree is not covered.

## Complete catalog provenance

Moritz Firsching, "Realizability and inscribability for simplicial polytopes via nonlinear optimization", arXiv:1508.02531v2, https://arxiv.org/pdf/1508.02531 , Theorem 21(i),(ii),(iii) and Table 1–2, establishes 23, 431, 13,935 combinatorial types of actual neighborly four-polytopes for N=9,10,11, and all are inscribable. The preceding discussion of historical enumeration gives the 3 actual N=8 types; the table gives one type for each N=5,6,7. Theorem 21(iii) distinguishes the 13,937 abstract neighborly oriented matroids from the 13,935 real ones.

The author's rational coordinate files are in the public repository https://github.com/mo271/polytope-data under inscribe/neighborly/. These exact pinned Git blob IDs were read:

- neighborly8_4inscribed.txt : c070b77d60422feb085008756c1a780e945932f9\n- neighborly9_4inscribed.txt : be0a680cb1535d534515dcaeb10564420fff2075\n- neighborly10_4inscribed.txt : edd23e79293c9fede2fa52a2e6d144c7900769bb\n- neighborly11_4inscribed.txt : e908cc96dcf1d3a8fa24459959fbbff3522c3a59

The N=11 file was read in 19 bounded line ranges, with every range reporting the same immutable blob ID. Exactly 13,935 rows, all distinct source indices, were obtained: among 0..13936 only indices 13749 and 13767 are absent. No abstract unrealizable OM is included. The N=8 file uses bracket point arrays instead of tuples; both formats are parsed as exact rationals. For N=5,6,7, the unique type is realized by integer moment-curve coordinates. We rely on the author's classification and accompanying data to identify these as all types, rather than separately redoing the combinatorial-type isomorphism enumeration.

## Exact verification

For each coordinate row clear its strictly positive denominator to form a homogeneous integer vector H=(q,q p_1,...,q p_4). For N>=8 check sum of squares of the last four entries equals q^2. Compute every five-point homogeneous determinant with fraction-free Bareiss elimination; all must be nonzero. For each four-label set L, it is a true facet if and only if the determinants of the four ordered rows L plus each outside row j all have the same nonzero sign. Use the sorted five-point determinant and permutation parity. The complete facet list is therefore exact. Require f_3=N(N-3)/2 and verify explicitly that every one of the binom(N,2) label pairs belongs to a true facet.

Then enumerate all 2^N vertex masks. A mask S is independent iff no actual facet mask F is contained in S. Record the largest cardinality, along with an attaining mask. The partition (S,full XOR S) is a valid weak two-colouring iff both masks are independent; to count unordered colourings exactly, require label zero outside S, giving one representative of each global colour exchange. Record the exact count and a valid witness. All N=11 462 basis determinants, 44 true facets, 55 pairs and 2048 masks are processed independently for every one of the 13,935 actual stocks.

The full exact per-type ledger (stored in `control-early.json` and eight `control-11-00.json` through `control-11-07.json` chunks, with `manifest.json`) has a key for each N, and rows [source type index, alpha, number of unordered two-colourings, a two-colouring mask, a maximum independent-set mask]. The replay checker `census.js` accepts a directory containing the four author files; it verifies their Git blob SHA-1 (including Git's length prefix), parses all rational point rows, and independently recomputes every ledger item. To replay:

  node merge.js . > control.json
  node census.js /path/to/pinned-author-data > actual.json
  cmp actual.json control.json

Summary:
- N=5: 1 types; alpha histogram {"3":1}; unordered weak two-colourings min 10, max 10.\n- N=6: 1 types; alpha histogram {"4":1}; unordered weak two-colourings min 16, max 16.\n- N=7: 1 types; alpha histogram {"4":1}; unordered weak two-colourings min 21, max 21.\n- N=8: 3 types; alpha histogram {"5":3}; unordered weak two-colourings min 26, max 29.\n- N=9: 23 types; alpha histogram {"5":21,"6":2}; unordered weak two-colourings min 28, max 36.\n- N=10: 431 types; alpha histogram {"6":431}; unordered weak two-colourings min 25, max 46.\n- N=11: 13935 types; alpha histogram {"6":12402,"7":1533}; unordered weak two-colourings min 16, max 55.

This is not a new proof of the external classification, nor an asymptotic result; we used its actual geometric realizations to answer a different finite independence/colouring question.

## A natural coordinate-order hypothesis is already false

The facet-chart order criterion in the earlier neighborly star-order packet suggests a possible way to prove a uniform linear alpha bound: perhaps every facet K disjoint from a fixed actual facet L must contain an edge whose endpoints are consecutive in at least one of the four coordinate orders of the affine facet chart. If true, selecting an independent set in the four Hamilton-path edges would give at least (N-4)/9 original vertices. This plausible hypothesis fails already at N=11.

In the author's type 0, set L={0,3,5,9} and K={2,6,8,10}. Both are actual true facets. The four sorted total orders of the other seven labels in the chart where the L homogeneous rows become (e_i,0), positively rescaling every other row to (t_w,1), are

  2 4 6 1 10 7 8
  8 7 10 1 6 4 2
  8 7 10 1 6 4 2
  2 4 6 1 10 7 8.

K contains precisely positions 1,3,5,7 in every order. There is no chart-consecutive pair. This failure is rather strong: the four orders are all identical or reversed, in the very subclass where the previous full facet-star flip is oriented-matroid valid.

The immutable `adjacency-example.json` gives the actual homogeneous integer coordinate stock, all 44 actual facets, L,K, the four orders, and source provenance. `adjacency-check.js` independently obtains all determinants, confirms neighborliness and the chart counterexample. The order calculation uses exact homogeneous Cramer coefficients; divide the first four coefficients by the last one, positive relative to the chart basis determinant, and sort by exact integer cross-products.

This is a refutation of the consecutive-pair proof mechanism only, not a counterexample to the global weak-two or linear-alpha conjecture. In particular the counterexample stock itself has valid weak two-colourings and alpha=6, as the full finite ledger verifies.

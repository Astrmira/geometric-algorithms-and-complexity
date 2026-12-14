# H52, Q36, E32: a dense ten-set forces many simultaneous maxima

Use the [ten-set setting](../c5-h52-q36-e32-low/README.md). If a ten-set with 25 H edges exists, pick any such R maximizing the earlier tie key (sum of 11^(9−degree)). **At least five of the six exterior sites have exactly three contacts into R, and at least five have full degree six.** The exterior graph must be one of:

1. K3,3, all three-contact;
2. K3,3 plus one edge inside a part, with a single two-contact site at one end of the added edge;
3. a five-cycle with a universal hub, the latter the sole two-contact site.

The two groups of five need not coincide: in case 2 the other endpoint has degree seven, and the two-contact site has degree six.

For successive sizes 11 to 14 the number of supersets of R attaining the ambient ceilings 28,32,36,41 is respectively (6,9,18,9), (5,6,12,6) or (5,5,10,5), by counting subsets of these six sites. In particular if a 25-edge ten-set exists, some one ten-set extends to at least ten different maximizing thirteen-sets, and the full degree-six sites contain an induced K3,3, K2,3 or five-cycle. The second case uses the degree-six sites left after deleting the degree-seven endpoint. We do not assert these consequences for nonmaximizing tie keys, nor settle existence of such a ten-set.

## Exact reduction

Reuse the ten exterior profiles in the earlier proof. For a subset U of the exterior, count its contacts plus internal edges. At sizes 1 through 6 this must not exceed 3,7,11,16,22,27 by adjoining U to R. Only profiles 1,2,5,6,10 survive. Profiles 5 and 10 have eleven exterior edges. Check these on the 109 ten-site ordered-block rows of minimum degree at least four. The algorithm is the same as the low-degree proof, with four refinements:

* Take two-contact sites first by a fixed permutation; continue sorting interchangeable twins in nonincreasing mask order. Also use the [core automorphism test](../c5-h52-ten-core-heavy/README.md), retaining a lexicographically maximal mask sequence under the commuting actions of the core and interchangeable exterior sites. The induced-subset and tie-key checks are unchanged.
* On the partial H graph including the full exterior scaffold test force in addition to ok. This is safe even before all contacts are inserted: the forced common-neighbor completion lists only grow. A three-list cannot grow in any valid extension and so its duplicate or internal edge remains fatal. Any two-list containing an H edge also cannot grow since a three-list must be independent. Hence a conflicted reciprocal pair or conflicting partner for such a list cannot recover either.
* On each induced prefix of sizes 13 through 16 use the exact [forced closure](../c5-h52-ten-site-cap25/README.md), not on the incomplete scaffold.
* After concatenating all three disjoint core chunks use the ordinary isomorphism and linking postprocessor without higher-H assumptions. The 38 labels give 22 nonisomorphic graphs; all fail linking.

Run `sh replay.sh` with siblings present. COUNTS gives profile ID, contact counts, exterior adjacency masks, pass bit; then for each chunk, core count, visits at depths 0 through 6 and emitted labels; finally labels, classes, closure and linking survivors, repeated linking and an unused field.

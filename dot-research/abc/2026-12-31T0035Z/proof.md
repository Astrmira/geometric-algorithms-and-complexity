# Six concurrent rays cannot be a sixteen-site H16=12 witness; the five-ray sixteen-site extremum is exactly 10

For ordinary Euclidean threshold-three ball hits, let H_rayk(N,3) maximize the strong hitting-set size over N distinct sites on at most k rays sharing a common origin (arbitrary directions, origin may be a selectable site). The following subfamilies are now controlled:
\[
\boxed{H_{\rm ray5}(16,3)=10,\qquad H_{\rm ray6}(16,3)\le11.}
\]
The second assertion excludes all sixteen-site H(16,3)=12 candidates of this type but does not decide unrestricted H(16,3). The five-ray lower value uses the prior actual sixteen-site tetrahedral-four-ray witness of hitting size 10.

More generally the interval-selection sufficient condition gives safe omission size at least ceil(5N/16) on at most five rays, and ceil(3N/11) on at most six rays. If the origin is a site the former improves to ceil((5N+1)/16). These are sufficient geometric bounds, not claims of an asymptotically attaining ordinary ball configuration for the five/six-ray families. The four-ray actual leading coefficient 7/11 was separately closed by the genuine 22-point stock.

## 1. Interval safety and max-plus potential certificate

Use the exact active-mask condition proved in abc-c5-ray-maxplus-sharp-order: select no adjacent labels on a positive ray, have at most two selected active singleton intervals among all rays at every product-breakpoint cell, and if selecting the origin have at most one selected first label. Monic Euclidean score t²−2a_i t+b on each ray proves that this condition is sufficient to be safe for all ball traces of size >=3. Ties in breakpoints can be processed in any order; a strict singleton is impossible at a tied adjacent threshold.

The DP records exact maximum selected count F(M) with active selected ray mask M, |M|<=2. At ray i's event remove its old active label; a new adjacent label can be selected iff the old one was unselected and the cap permits. A state dominated in score by a proper-subset active mask can be permanently discarded because any subsequent choices will remain feasible from that subset. Hence every retained nonempty state exceeds F(empty) by a positive integer at most |M| (dropping its present selected labels loses only |M|). After subtracting F(empty), the finite normalized profiles contain only 0 for empty, 1 or 2 for retained nonempty masks, absent for others.

The identical profile generator and verification from the three/four-ray proof is applied to k=5,6. For k=5 there are 1,444 profiles and 7,220 directed transitions. The certificate uses (a,b)=(5,16). For k=6 there are 13,772 profiles and 82,632 directed transitions, with (a,b)=(3,11). The literal arrays satisfy for EVERY transition s to t of empty-score increment w:
\[
b w-a+d(s)-d(t)\ge0,
\]
with no-origin initial potential zero, and min_s[d(s)+b maxnorm(s)]=a k (25 and 18, respectively). The normalized origin initial states are 318 and 671, with potential 10 and 8, and absolute empty score one. The replays explicitly check every directed edge, without numeric min-mean-cycle approximation. There are 2,405 tight edges at k=5 and 28,554 at k=6. A verified zero-cost cycle at k=5 has length 32 and cost 10; at k=6 length 22 and cost 6. These certify exact rates in the sufficient interval-selection automaton only.

Summing along m=N−k events without origin gives omission >=ceil(a N/b). With origin m=N−k−1 and initial empty score one, subtract the origin potential in the telescope; for k=5 the numerator improves to 5N+1, for k=6 remains 3N. Smaller numbers of rays already admit at least these guarantees via the previous one-through-four-ray results.

The separate unreduced DP comparisons through all event words of length seven check 195,312 words (195,310 steps) for k=5 and 671,846 words (671,844 steps) for k=6, both initializations. All absolute empty scores and maximum selections agree with their dominance-reduced profile values.

## 2. Stronger finite N=16 bound by direct complete breakpoint-word DP

For the specific sixteen-site question the finite horizon is short enough to exactly optimize the sufficient condition over every possible total ordering of the ray singleton breakpoints. With k nonempty rays there are m=N−k transitions without origin and m=N−k−1 with origin. Each transition replaces a single ray's active label; each ray's internal order is fixed. A word over k ray labels uniquely specifies this combinatorial breakpoint order, and by permutation symmetry we may consider only restricted-growth words (first used ray ID 0, next previously unused ID 1, etc.; nonempty rays with no transitions are still included as initially active). This is a superset of every physically possible ordering; ties may be broken arbitrarily as above.

For each word the unreduced DP starts with score |M| without origin, or |M|+1_{|M|<=1} if origin can be included, and follows the exact active-mask transitions. The maximum endpoint score is the best guaranteed safe size under the sufficient condition. Take the minimum over all canonical words.

The independent finite replay gives:

| k | no-origin words | worst safe size | origin words | worst safe size |
|---:|---:|---:|---:|---:|
| 5 | 422005 | 6 | 86472 | 6 |
| 6 | 109299 | 5 | 20648 | 5 |
| 7 | 21110 | 4 | 4139 | 4 |
| 8 | 4140 | 4 | 877 | 4 |
| 9 | 877 | 4 | 203 | 4 |
| 10 | 203 | 4 | 52 | 4 |

The earlier exact 1..4-ray replay gave worst size >=6. Thus all <=5-ray sixteen-site stocks have a safe six-set, so hitting size <=10. The actual four-ray 16-stock hitting size 10 attains it, proving the displayed exact five-ray subfamily. All <=6-ray stocks have a safe five-set, so hitting size <=11 and cannot witness H(16,3)=12. At seven rays the sufficient interval condition alone genuinely permits words of maximum selection four; this is only a limit of that sufficient combinatorial method, not a true ball counterexample nor a statement about adjacent-selected safe sets.

Literal certificates, standalone independent replay, exact finite word-DP replay and result inventories accompany this proof.

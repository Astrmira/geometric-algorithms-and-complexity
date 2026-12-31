# C7: repeated-sample robustness versus free clocks, with a genuine 17-run positive/negative pair

## Scope

For cubic envelopes on \(n\ge2\) effective letters the optimal length of a fixed word that can be sampled at **all ordered doubled-run schedules** is exactly \(4n-4\), even when arbitrary unobserved winner changes are permitted between observations. Here “doubled-run” means two successively placed observations of each prescribed run (the two outermost observations are optional). This is distinct from unconstrained free-time realizability and from requiring just one observation per run. In particular, a word may have a genuine full-axis implementation yet fail on a whole open set of strict sample placements.

For a constructive example, the same DS3 word
\[
                         W=01020303214142434
\]
has an exact common bank of five **integer-coefficient** cubics producing its 17 runs on the entire axis, but no common cubic bank at all can give the corresponding winners immediately before and after each of the 16 integer times \(1,\ldots,16\), with the specified windows below. The obstruction is stable and permits hidden intermediate winners.

## General theorem

The positive half follows from the arbitrary-clock capacity construction: given any ordered observations with arrivals in the prescribed run order, pick a switch strictly between the last observation of one run and the first of the next. The corresponding free-clock whole-axis bank realizes all the observations, including arbitrary stuttering.

For the upper bound write \(s=L-1\). Mark one real root of \(p_{w_{j-1}}-p_{w_j}\) for each designated adjacent pair. Orient the scores by fixing the zero gauge \(p_0=0\) and normalizing a nonzero remaining coefficient by positive scaling to \(1\) or \(-1\). Only allow banks for which every designated adjacent pair difference is nonzero. The root-incidence set in the normalized coefficient vector and the ordered marked roots is semialgebraic; each coefficient vector admits finitely many possibilities for these roots, since each marked difference is a **nonzero** polynomial. Hence this incidence set, its projection to root locations, and the Euclidean closure of the projection all have dimension at most \(4(n-1)-1\). We use the elementary dimension properties for semialgebraic sets: projection does not increase dimension, adjoining finite fibers does not increase it, and taking closure preserves it. Taking the closure here is important; simply normalizing and passing to a coefficient limit can make a pair of formerly distinct polynomials become identical.

If \(s>4(n-1)-1\), choose an increasing rational \(s\)-tuple outside that closed lower-dimensional projection closure and a small closed rational product box around it still disjoint from the closure, with separated coordinate intervals. Require the left endpoint of the \(j\)-th box interval to have winner \(w_{j-1}\) and the right endpoint to have winner \(w_j\). Consecutive strict signs of their difference then give a marked root **inside each interval** by the intermediate value theorem. This contradicts disjointness, even if another polynomial overtakes them during the switch. These endpoint observations are two per internal run and one at the outer ends. Extra same-winner observations at the far ends can be supplied if exactly two are demanded. The endpoints can also be varied slightly while staying within an enlarged disjoint box, so this is a robust sampled obstruction, not a fragile equality. This argument alone does not imply an obstruction when only one sample is allowed per run.

## A checkable uniform obstruction near integer clocks

Let \(w_0,\dots,w_{16}\) be the displayed word, with four coefficient blocks for letters \(1,2,3,4\) after fixing letter 0 to be zero. At a marked clock \(x_j\), the \(j\)-th row of the \(16\times16\) evaluation matrix has block \((1,x_j,x_j^2,x_j^3)\) for the preceding letter and its negative for the following one, ignoring the zero block. Existence of nontrivial strict scores with a choice of roots in all 16 windows requires a nonzero kernel vector. Set \(T=(1,\dots,16)\). The integer matrix \(M_0=M(T)\) has determinant \(373551264000\).

For independent changes \(x_j=j+h_j\), \(|h_j|\le1/20\), expand each difference row as
\[
                  h_jD_{j1}+h_j^2D_{j2}+h_j^3D_{j3}.
\]
All \(D_{jk}\) are literal integer rows; their four monomial entries are respectively \((0,1,2j,3j^2),(0,0,1,3j),(0,0,0,1)\) with the same signed block placements. For each such row the \(\ell\)-th component of \(D_{jk}M_0^{-1}\) is the determinant of \(M_0\) with row \(\ell\) replaced by \(D_{jk}\), divided by \(\det M_0\). The companion fraction-free replay evaluates all \(16\cdot3\cdot16=768\) signed replacements, takes absolute values per row and sums with the appropriate powers of \(1/20\). The resulting uniform bound is
\[
 \|(M(x)-M_0)M_0^{-1}\|_\infty
 \le \frac{2869411547001600}{2988410112000000}<1 .
\]
The maximal bound is at rows 8 and 9. Therefore \(M(x)M_0^{-1}=I+E\) is invertible throughout the **entire closed 16-dimensional box**, with no sampling of the perturbations. Taking observations at \(j-1/20,j+1/20\) with the prescribed neighboring winners forces a root in each interval and is impossible. For an explicit open neighborhood of infeasible data use the slightly narrower endpoints \(j\pm1/25\), allowing small independent changes that keep both observations inside the certified larger boxes.

## Same word really realized at different times

Use \(p_0=0\) and the following four integer coefficient lists, in ascending monomial order:
\[
\begin{array}{c|rrrr}
1&-1955111040&1624419168&-362953296&19760736\\
2&-12225981390&4888598773&-632922502&26294439\\
3&-21959316000&7380770100&-823474350&30499050\\
4&-114562520640&20280607068&-1386995546&38379686 .
\end{array}
\]
There are 16 simple switches at
\[
   2,4,6,7,8,9,10,\xi,15,16,18,21,22,25,27,30,
\]
where \(\xi\in(6137/512,3071/256)\) is the unique root there of
\[
     4204611t^3-190551848t^2+2492171327t-9733334610=0 .
\]
Every stated open run and both infinite tails have the unique winning letter of \(W\); each switch has just the designated tie. The exact replay certifies every pairwise comparison of a designated winner versus the other four across its full open interval by Sturm signs, checks the 15 rational crossings and their derivatives directly, isolates the sixteenth algebraic crossing and proves that its two participants dominate every third competitor throughout the isolating interval. There are 135 independent positive sign/root/switch checks. Thus the negative clock box demonstrably excludes *timings of an actual word*, not an abstract word that was never geometrically attainable.

Run `node check.mjs` with no external dependencies. The strict positive certificate and the uniform negative box are tested by different computations. Neither result claims that exponential time spacing or single unstuttered samples are impossible for this or any other word.

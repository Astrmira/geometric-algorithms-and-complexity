# Double-lacunary radial/angular chains: four-monomial rank dominance and the two surviving profiles

This is a further genuine reduction of the unrestricted-precision low-point-pair-codegree case. The preceding angular local-dispersion theorem reduced the remaining rows to chains lacunary both in physical radius and in angular coordinates. Here apply a second common-anchor mass-band grouping to the angular stock, and use three **scalar rank cuts** (not metric bins) to realize a shared four-function dominance test. Except for a near-linear number of rows, long extracted double-lacunary sequences reduce to one of two positive transverse profiles: a bounded-factor constant physical transverse offset, or a bounded-factor quadratic-in-radius transverse offset. The positive common physical anchor is missed in the previous horizon setting, so the latter profile is naturally converted to the former by ordinary inversion. The residual arbitrary constant-cylinder case is not claimed solved here.

## 1. A general four-function monotone-ratio grouping lemma

Fix an actual stock of n≤N labels, and four positive actual scalar functions \(g_0,\ldots,g_3\) on it. In an actual linear chart suppose for each row B the signed score outside the range is
\[
 f_B=Q+c_B+a_B t+b_B Y+e_B Z,
 \tag{1}
\]
where Q is one common positive quadratic form and c_B, a_B, b_B, e_B are real affine coefficients. The four g-functions in the application are some permutation of \(1,t,Y,t^2\) on the stock, with t,Y>0. The true four functions in normalized score differences are the corresponding permutation with Q replacing t². Assume on actual stock labels
\[
 c_0 t^2\le Q\le C_0 t^2
 \tag{2}
\]
for fixed positive constants; this is the same support-comparability distinction as in the preceding anisotropic dominance theorem.

For each of the three ratios \(R_j=g_{j+1}/g_j\), \(j=0,1,2\), fix an independent total rank order of the *whole common stock*, ordered by its actual ratio values, with arbitrary fixed tie order. Make a balanced B-ary interval tree of this order for an integer B≥2, with depth plus one \(J=O(1+\log_B N)\), as in the preceding rank-window theorem. A block boundary at one node is specified by that node and one of its at most B child boundaries. Its cut value is the actual scalar ratio of the first label of the following child. If many stock ratios tie at the boundary this causes no problem: all left values are ≤ the cut value, all right values ≥ it.

Suppose a row furnishes a sequence of m distinct actual hit labels in which **all three** actual ratio sequences \(R_j\) increase by at least a fixed large factor G at consecutive selected positions. Choose G larger than an absolute constant depending on the comparability constants in (2), for example large enough that all final four-function dominance factors exceed 16. We show there is a fixed minimum sufficient m_0(J) so all such rows, with original point-pair codegree λ, number at most
\[
 O_\lambda\!\left(n B^3 J^3\right)
 \tag{3}
\]
in one fixed chart/stock. For \(B=N^\delta\), J is a constant in δ, so every chain whose length tends to infinity eventually suffices. The constants in the exponent do not depend on m_0.

### Sequential choice of shared rank cuts

Start with the whole selected sequence. Use the R_0 rank tree. At a node containing the current sequence, if one child contains more than a quarter of the current markers, descend into that child and discard the others. Otherwise every child has at most one quarter. With m large enough after the at most J descents, a singleton cannot be reached without success (each descent retains >1/4 of the current markers). Choose a boundary of the complete child blocks where the prefix of markers first reaches a quarter of the current marker count. The prefix has at least one quarter and at most one half, since a child contributes at most a quarter. The complementary suffix has at least one half. These are prefixes and suffixes of the actual chain because R_0 increases strictly along it, including its induced stock rank. Record the node and boundary, with cut value \(s_0>0\).

Discard the largest-ratio marker on the prefix side and the smallest-ratio marker on the suffix side. All remaining prefix ratios ≤\(s_0/G\), all remaining suffix ratios ≥\(G s_0\), by lacunarity and the stock boundary inequalities, irrespective of where in the metric gap the boundary value is. Keep two prefix labels as list 0, and retain the trimmed entire suffix as the candidate sequence for the next stage. Repeat precisely this procedure in the R_1 rank tree on those candidates (starting at its root, using the fixed whole-group rank order), keeping two trimmed prefix labels as list 1. Repeat for R_2, keeping two as list 2 and two from its trimmed final suffix as list 3. At each stage the possible descents have depth at most J and the retained fraction is bounded below in terms of J, up to subtracting one label. For initial m sufficiently large depending on J, every designated pair exists. Thus this is valid even with many empty child blocks or gathers with huge coordinate gaps; no metric quantization is involved.

For each chosen label of list i, each earlier ratio R_j with j<i is at least \(G s_j\), because it survived the corresponding trimmed suffix. Each later ratio with j≥i is at most \(s_j/G\): its own trimmed prefix has this property, and labels of an earlier list precede every marker in the later retained prefix in the original strictly increasing ratio order. These deductions rely on the common order of increase of all three ratios, not on a correlation between their stock rank trees. Set
\[
 L_i = g_i/(s_0\cdots s_{i-1}) \quad(i=0,1,2,3),
\]
with empty denominator one. On list i, L_i is at least a factor G larger than every other L_j (multiply the appropriately high or low consecutive ratios). This gives four **shared physical magnitude functions** indexed by the three recorded cut values, valid on each row's chosen true markers, not just on its nominal rank intervals.

A marker p of the final suffix belongs to all three chosen rank nodes, since the later selection uses only retained descendants of the previous candidate sets. For each ratio that node is among the ancestors of p in its fixed rank tree. Thus conditional on this actual stock label the complete three-cut code has at most \(O(B^3J^3)\) choices. This is why three separate coordinate orderings do not produce a stock-size-cubed cost. The argument constructs common cut values by ranks; arbitrary logarithmic gaps between adjacent scalar values are immaterial.

### The dominance contradiction for actual balls

In addition to the cut code, group by the fixed function order and by the sign of the actual coefficient e_B of Z in (1) (three possibilities). Normalize scores by the positive magnitude \(|e_B|\) if nonzero; use unscaled scores for category zero. Two rows of one code have a difference exactly in the span of the true four functions \(1,t,Y,Q\), since the Z coefficient cancels. Scale this basis by the common denominators of L_i, using Q in place of t². By (2) and large G, at a marker of list i the designated scaled actual function dominates every other scaled actual function by at least 16, even when the designated function or another function is Q. All four functions are positive.

Select one of the coefficients of maximum absolute value in the difference expressed in these four scaled basis functions. On every marker of its corresponding list the sign of the difference must equal the sign of that coefficient; the sum of the other three terms is too small to change it. If all coefficients are zero the difference is identically zero. In either case there cannot be one marker exclusive to each of two different rows on every corresponding list: true exclusive signs are strictly opposite, and one (or the zero) case is a contradiction. This reasoning does not require the four actual functions to be globally linearly independent; the strict witness dominance itself suffices for the chosen coefficient expression.

Each row's chosen marker stock has only eight labels. The directed-marker thinning theorem gives, at constant loss depending on λ, that each row's markers overlap every other row's actual full trace in at most one label. Then every designated list of two labels contains an actual exclusive label for that row. Hence one surviving row per code at most. Charge the code to its final-suffix selected marker. The conditional count above proves (3), regardless of the full true row size or coefficient/radial spread.

This is a new rank version of the earlier monomial/four-function dominance method (see monograph chapter 11's private-offset local test). In contrast to its coordinate bit budget, only monotone lacunarity of the consecutive ratios is needed here.

## 2. Second common anchor grouping on the angular stock

The preceding physical mass-band theorem gave groups of total stock size \(O(T_p J_p N)\) across all 27 grids with fixed actual anchor o, where \(J_p=1+\lceil\log_{T_p}N\rceil\). Each retained relevant row has a long physical radially lacunary chain in its common group, with o missed for the previous horizon conclusion. Restrict to one of six fixed dominant-coordinate sectors and use angular coordinates \((u,v)=(y/x,z/x)\), t=x>0. Physical radius and t are comparable, so the retained set is a t-lacunary set (preserving its physical radius order for sufficiently large gaps).

By the preceding anisotropic angular local-dispersion theorem, except a near-linear counted family, one may restrict attention to a growing sequence of these actual markers whose angular projections are themselves lacunary around another actual marked angular projection. This second original angular anchor can vary with the row. Exact angular-direction multiplicity was handled separately by the fixed-ray interval and pair count. All these marks remain distinct original physical labels.

Apply the same mass-band grouping on the actual two-dimensional angular stock, now using its nine adjacent angular dyadic grids and parameter T_a. At a given angular coordinate several physical labels may coincide; count all their labels in the whole-stock mass and allow the corresponding angular leaf membership to contain multiple labels. A least common cell for two *different* angular coordinates is still a branching cell of side comparable to their true angular distance in a suitable adjacent grid. Compressed laminar memberships, decreasing mass bands, and disjoint terminal subsets are unchanged. For each terminal subset choose one actual physical representative label and use its actual angular projection a=(a_1,a_2) as a common angular anchor. Each root stock has at most T_a terminal representative groups and all groups duplicate its stock size by at most \(9T_a J_a\), \(J_a=1+\lceil\log_{T_a}N\rceil\).

The argument of the preceding mass-band theorem now on angular distances retains at least the \(1/(9J_a)\) fraction of the angular lacunary sequence in one group, with the common actual angular anchor within O(the first retained angular radius) of the original row-specific angular anchor. Drop that first retained label. All later angular distances are positive and their gap ratio remains lacunary up to absolute constants, while the physical t values are still a subset of the original physical lacunary set. There is no requirement that the angular representative physical label be missed; only its fixed angular projection is used.

Across both stages, and the six sectors, total group stock size is \(O(N T_p J_p T_a J_a)\). All group memberships and fixed representatives depend only on the stock. Every row can choose its witnessing group after its actual chain is known. It is still permissible to choose T_p,T_a as positive small powers of N so the loss in the length of growing sequences is constant in the target exponent. This extends the anchor grouping to two different geometric scales without assuming that row-specific angular anchor choices have bounded metric or coordinate descriptions.

## 3. Fixed transverse sector and two-monotone-scale classification

In one common physical/angle group, use the fixed actual linear coordinates t=x and angular slopes a. Select one of eight fixed transverse unit directions w in the (u,v) plane, so that for a constant fraction of the retained markers
\[
 Y=t\, w\cdot((u,v)-a)>0,\qquad
 Y/t\ \asymp\ \|(u,v)-a\|.
\]
This follows because one of the equally spaced directions makes angle at most π/8 with each angular deviation; use pigeonhole. Take Z to be the corresponding signed perpendicular coordinate of \(t((u,v)-a)\). Thus \(|Z|\le C Y\) on the retained selected marks, and both Y,Z are actual linear functions of the original physical position. The full group stock for this one direction may be restricted to t,Y>0 (and optionally the constant azimuth sector \(|Z|\le C Y\)); only a fixed number of copies is introduced. In the physical sector \(|u|,|v|\le1\), the physical Q is always between \(t^2\) and \(3t^2\), independent of a and the width of the angular deviation. Under this fixed shear/rotation the actual ordinary-ball powers are precisely (1).

The sequence of selected markers is a permutation of its ascending physical t order and its ascending angular-distance order. The elementary increasing/decreasing subsequence theorem yields a growing subsequence of length at least the square root of the number on which those orders either match or reverse. Orient the retained order by increasing t. Along it, t has lacunary increasing ratios and the positive angular coordinate deviation \(Y/t\) either lacunarily increases or lacunarily decreases: the fixed azimuth factor changes ratios by only a fixed constant. These ratios can be taken larger than the fixed G of §1. This step uses actual labels, not sorted synthetic angular values detached from the physical positions.

We recall an elementary fixed-factor classification for any positive scalar list of length m→∞. Choose a sufficiently large fixed G>1, and conceptually put its values into half-open multiplicative bins [G^j,G^{j+1}). Either one bin contains at least \(\sqrt m\) values, giving a growing subsequence in a bounded-factor band, or there are at least \(\sqrt m\) occupied bins. In the latter case keep one value from each occupied bin of its more populous index parity, so distinct retained values are separated by at least factor G. In the original marker order, the increasing/decreasing subsequence theorem gives a monotone G-lacunary sublist of size at least \(c m^{1/4}\) (up to harmless small-m floors). These magnitude bins are only a proof of a dichotomy, not a scale code or an upper-bound assumption on their exponent range.

Apply this classification as follows.

**If Y/t increases with large gaps**, put \(R=Y/t^2\). If R has a long G-lacunary increasing subsequence, take in §1 the function order \((1,t,t^2,Y)\), whose consecutive ratios are \(t,t,R\), all rising lacunarily. If R has a long G-lacunary decreasing subsequence, take \((1,t,Y,t^2)\), whose ratios are \(t,Y/t,1/R\), likewise rising. Both are counted by the rank dominance theorem. Otherwise there is a growing subsequence in a bounded-factor band of R, giving
\[
 s t^2\le Y\le C s t^2 \quad\text{for some }s>0 .
 \tag{4}
\]

**If Y/t decreases with large gaps**, apply the scalar classification instead to Y itself. If Y increases lacunarily, use \((1,Y,t,t^2)\), with ratios \(Y,t/Y,t\). If Y decreases lacunarily, use \((Y,1,t,t^2)\), with ratios \(1/Y,t,t\). Both are counted. Otherwise there is a growing subsequence with
\[
 s\le Y\le C s
 \tag{5}
\]
for some s>0. Again C can be a fixed large constant G, not a growing precision-dependent factor.

In these counted cases, choose appropriate witnesses per original row, including the fixed marks required by the sequential rank cuts in §1 once the extracted list is long enough. Thin globally by their eight-marker directed overlaps, or separately within each disjoint assigned group, which costs a fixed factor depending on λ. Then (3) applies per group over all four function orders and their fixed sectors and signs. Sum the duplicated stock bound \(O(N T_p J_p T_a J_a)\). For T_p,T_a,B positive sufficiently small powers of N, the result is \(N^{1+\varepsilon}\) for arbitrarily small fixed ε, because the explicit factors are \(T_pT_a B^3\) times bounded-in-ε depth counts. Extracted lengths can shrink by several square-root/constant-fraction steps, but all still tend to infinity asymptotically, starting with the available growing double chain. No claim of a human-scale quantitative threshold in N is made.

Thus outside this exception count, each remaining row of the double-lacunary case has a growing subsequence in one of the two physical profiles (4)-(5), with common anchor chart/direction chosen from the bounded duplicated group stock. It also has \(|Z|\le C'Y\) on these actual marks. These are positive **value** profiles, not equality constraints, and do not permit discarding arbitrarily small deviations.

## 4. Natural common constant-cylinder model after ordinary inversion

One more exact observation links the two residual profiles. In the common-anchor setup the previous horizon grouping ensures the row's actual common physical anchor o is missed. Invert about it, \(p'=p/\|p\|^2\) in translated coordinates p. This preserves every original stock identity except the excluded anchor itself. The actual outside power times \(\|p'\|^2>0\) becomes
\[
 D\|p'\|^2-2c\cdot p'+1,
 \qquad D=\|c\|^2-r^2\ge0 .
\]
For D>0 it is an ordinary open-ball score after dividing by D; for D=0 a halfspace. The true signs are preserved exactly, including actual boundary misses. The fixed linear coordinates transform as \(t'=t/\|p\|^2,\ Y'=Y/\|p\|^2,\ Z'=Z/\|p\|^2\). On the dominant physical sector \(t^2\le\|p\|^2\le3t^2\). Thus (4) implies \(s/3\le Y'\le C s\), with \(|Z'|\le C'Y'\), and physical radial order becomes a reversed lacunary t' order, since \(t'\asymp1/t\). This converts the parabolic profile to the constant profile under a true common inversion without changing the actual signs or codegree. No inversion is necessary in case (5).

For a fixed chart and chosen scale s satisfying the bounded-factor profile (5), choose a dyadic bin endpoint comparable to s. Membership in the widened fixed-factor stock band \(s_0\le Y\le C''s_0,\ |Z|\le C'''s_0\) contains all these row markers. The number of possible such bin codes given any one of these labels is bounded by a constant, even with arbitrary numerical spread, since its positive Y value determines the exponent up to O(log C''). Total duplicated group stock over these band choices is O(N_group). This prepares a true bounded-transverse-cylinder problem with radial-lacunary markers. The present result does not close that residual problem.

## 5. Independent exact controls

The standalone exact replay uses four physical stocks of 128 actual points each in which the four possible orders of the positive functions are realized on truly lacunary t-values (via Y of increasing powers 3, 3/2, 1/2 and −1 of t after true scale constants). It runs all three whole-stock rank-tree split stages, including recursive descents, exact true ratio boundary values and the common final-marker ancestor certificates. It verifies the four lists' actual sphere quadratic comparability and shared scaled-magnitude dominance.

For every order it enumerates all 624 nonzero four-coefficient patterns in a fixed small integer box. Each normalized difference is realized as a difference of positively normalized powers of two actual ordinary spheres with the same canceled Z coefficient. The two physical true normalized differences on the largest-coefficient designated list are computed independently, and checked to have its common sign. Real opposite tangent balls also verify the physical marker geometry. Separate 24 actual positive profile marks with nonconstant bounded-factor multipliers exhibit angularly rising/falling lacunary sequences with respectively quadratic or constant transverse bands. Their bounds are exact. These controls test the rank and dominance mechanism and the existence of the two residual regimes; the all-stock count is the preceding analytic argument, not a fit to these examples.

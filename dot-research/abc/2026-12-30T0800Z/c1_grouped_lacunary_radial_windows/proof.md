
# Grouped radial gaps: a precision-free all-threshold obstruction for clustered radial stocks

The main chapter 12 radial theorem handles an ordered stock \(P_i=s_i(1,a_i)\) when **every consecutive radial ratio** is sufficiently large. We extend its actual-ball upper bound to arbitrarily wide and populated groups of radial scales. Only distinct groups must be separated; their internal scales and directions may be completely arbitrary. The conclusion quantifies exactly how much the few exceptional groups can contribute, including at a full polynomial threshold window. This is an obstruction for a broader radial model, not a resolution of the unrestricted three-dimensional all-threshold question.

## 1. Setting and direction magnitude lemma

Let the \(N\) labels be divided into consecutive nonempty groups \(G_1,\ldots,G_m\). A label \(i\) has actual position \(P_i=s_i d_i\in\mathbb R^3\), where
\[
 d_i=(1,a_{i,1},a_{i,2}),\qquad 0<s_i,\qquad D_i=\|d_i\|^2,
                   \qquad D_{\max}=\max_i D_i\ge1 .
\]
For each group choose an actual radial interval \([S_j^-,S_j^+]\) containing its scales. There is **no upper bound on \(S_j^+/S_j^-\)** and no separation requirement between the scales inside a group. Require only
\[
       S_{j+1}^- > 4(D_{\max}+1)T S_j^+
                 \qquad(j=1,\ldots,m-1),                            \tag{1}
\]
where \(T>2\) is strictly larger than the sum of absolute coefficients of every expansion of a row \(d_i\) in an independent sublist of the rows spanning it. Such \(T\) is finite for each finite stock and may depend on arbitrarily fine directional precision.

For any \(h\in\mathbb R^3\), the nonzero values \(|h\cdot d_i|\) fall in at most three disjoint positive magnitude spans of ratio at most \(T\). To construct them, take a largest remaining value \(M\) and group it with all remaining values at least \(M/T\), then repeat. If four groups existed, the first chosen row in each group would be independent: an earlier first row cannot lie in the span of later ones, since its expanded scalar magnitude would be strictly below \(T(M/T)=M\). This contradicts ambient dimension three. The proof includes zero values, which are simply excluded from the spans. This is the same exact magnitude lemma as the main singleton-gap radial theorem.

## 2. A literal ball trace and its scale domains

For an arbitrary open ball of center \(c\) and radius \(r>0\), put
\[
        h=2c,\quad C=\|c\|^2-r^2,\quad
        H_i=h\cdot d_i,\quad g_i=s_iD_i+C/s_i.
\]
The actual hit condition, after dividing its signed power by \(s_i>0\), is
\[
                              H_i>g_i.                             \tag{2}
\]
No ball parameter restriction is made.

There are at most two monotone **group domains** of \(g\), and at most one group meeting an intermediate region, as follows.

* If \(C>0\), split radial scale at \(\sqrt C\), declaring a group whose interval contains this split intermediate. There is at most one such group by (1). On the left \(s<\sqrt C\), the positive \(g_i\) lies in \([C/s_i,(D_{\max}+1)C/s_i]\). On the right \(s>\sqrt C\), \(g_i\) lies in \([s_i,(D_{\max}+1)s_i]\). In the left domain, any earlier group has every magnitude more than \(T\) times every magnitude of any later group, by (1); in the right domain the reverse ordering holds. For \(C=0\) take the entire stock as the right domain with no middle group.
* If \(C=-Q<0\), \(Q>0\), declare every group whose radial interval meets
\[
             \left[\sqrt{Q/(2D_{\max})},\,\sqrt{2Q}\right]
\]
intermediate. This interval has ratio \(2\sqrt{D_{\max}}\), strictly below the intergroup gap (1), so at most one group meets it. For groups wholly on its left, \(g_i<0\) and \(|g_i|\in[Q/(2s_i),Q/s_i]\); for groups wholly on its right, \(g_i>0\) and \(|g_i|\in[s_i/2,D_{\max}s_i]\). The group magnitude intervals again decrease to the left and increase on the right with successive gap factors greater than \(T\).

These claims concern the ordering of entire group magnitude intervals, not a monotone order of individual points inside a group. Within a group the values may vary without limit.

## 3. Only seven exceptional groups and eight windows

Within each of the two nonmiddle domains, take the actual closed range of \(g\)-magnitudes in a group. Each of the at most three \(H\)-magnitude spans can intersect the magnitude range of **at most one group in that domain**, since its ratio is at most \(T\) whereas consecutive group magnitude ranges have strict ratio gaps greater than \(T\). Declare every such intersecting group exceptional and retain its literal ball subtrace. Together with the possible middle group, there are at most seven exceptional groups.

In every nonexceptional group, all \(g_i\) have fixed sign and their magnitudes lie in one open connected component of the positive axis minus the three closed \(H\)-magnitude spans. Thus for that group one may replace \(g_i\) in (2) by any fixed signed threshold of that same component with no sign change at any label. This includes possible \(H_i=0\), since the replaced sign is unchanged. Ordered nonexception groups in one domain visit these complement components monotonically. Exceptional groups can separate runs, but cannot split a run from the same component into two: a magnitude range between two nonexception ranges in the same component lies entirely in that component and hence cannot itself be exceptional. Therefore at most four contiguous runs occur per domain.

On each run, replacement by the same threshold \(G\) turns its trace into
\[
                           h\cdot(1,a_i)>G
\]
on an interval of the whole label order (arbitrary internal ordering of each group). This is one planar halfplane window. All groups are now accounted for without duplication. We obtain the exact decomposition
\[
 \boxed{\text{Every actual free-ball trace is a disjoint union of at most
 eight planar halfplane windows and seven exceptional-group ball subtraces.}}
                                                                    \tag{3}
\]
Closed threshold coincidences are exceptional by construction, so no general-position assumption on ball parameters or directions is used.

## 4. All-threshold strong nets, with explicit exceptional cost

Write \(M_j=|G_j|\), \(R=N/k\), \(1\le k\le N\). By the main chapter 12 upper theorem for arbitrary ordered lists of planar points tested by halfplanes in order intervals, there is a common strong net of size \(O(R[1+\ln\ln(4R)])\) at absolute window threshold \(k/16\). This theorem concerns the planar windows themselves; their being *subtraces of actual balls* here is ensured by (3).

For each group \(G_j\) with \(M_j\ge k/14\), also choose a strong net for ordinary free-ball traces on that group's entire stock at threshold \(k/14\). Its ordinary fixed-VC cost is \(O((M_j/k)\ln(2+M_j/k))\), including the harmless constant-rounding cases. Groups smaller than the threshold contribute nothing.

An actual heavy ball has total at least \(k\) hits. If its eight windows in (3) contribute at least \(k/2\), some window has at least \(k/16\). Otherwise some of the seven exceptional groups has at least \(k/14\). In either case the proposed union hits the ball. Hence
\[
 \boxed{\displaystyle
  \tau_k(P)\le C R[1+\ln\ln(4R)]
      +\frac{C}{k}\sum_{j:M_j\ge k/14}
                          M_j\ln(2+M_j/k).}                         \tag{4}
\]
If the absolute threshold used in a component net is below one, selecting all of that component respects these displayed bounds. All constants are absolute; only the required gap (1) depends on the stock's directional precision.

In particular, if \(\max_j M_j\le k\,\operatorname{polylog}(2N)\), the entire right side is \(O(R[1+\ln\ln(4N)])\). If \(\max_j M_j\le kN^{o(1)}\), it is \(o(R\ln N)\) in every fixed polynomial window with \(R\ge N^{1-b}\).

## 5. Integrated cost and storage consequences

Let \(u\le k\le v\) run over dyadic thresholds in a fixed polynomial window \(u=N^a,v=N^b\), \(0<a<b<1\), up to integer rounding. Write \(p_j=M_j/N\). Multiply (4) by \(k/N\) and sum. The first term costs \(O(\ln(2N)[1+\ln\ln(4N)])\). For a given group, the exceptional term only runs up to \(14M_j\), and
\[
 \sum_{\substack{k\ {\rm dyadic}\\u\le k\le14M_j}}
             \ln(2+M_j/k)
              \le C(1+\ln_+^2(M_j/u)).
\]
Indeed the logarithm at \(k=u\,2^t\) is at most a fixed constant plus \((\ln(M_j/u)-t\ln 2)_+\), and there are only a bounded number of extra terms after \(k>M_j\). Thus
\[
 \boxed{\displaystyle
 \sum_{\substack{k\ {\rm dyadic}\\N^a\le k\le N^b}}
                 \frac{k\tau_k(P)}{N}
   \le C\ln(2N)[1+\ln\ln(4N)]
             + C\sum_j p_j\,\ln_+^2(M_j/N^a).}                      \tag{5}
\]
Here \(\ln_+x=\max\{0,\ln x\}\); an additional absolute constant from the sum of the \(p_j\)'s is absorbed.

The same dyadic sum of free three-dimensional worst-case values is \(\Theta_{a,b}((\ln N)^2)\). The main storage comparison proof applies to this weighted sum as well: any \(s\) stored grouped-gap samples serving a fixed positive fraction \(\eta\) of the unrestricted maximum on the whole window have total available weighted sum at least \(\eta\) times that unrestricted sum. Consequently, if every stored sample has \(\max_jM_j\le N^a\operatorname{polylog}N\), at least \(\Omega_{a,b,\eta}(\ln N/\ln\ln N)\) of them are required. More generally a uniform weighted group-tail condition
\[
                \sum_j p_j\ln_+^2(M_j/N^a)=o((\ln N)^2)
\]
forces a diverging number of such stored samples. These restrictions hold without a bit bound.

This does not establish a global decomposition of an arbitrary free-three-dimensional stock into such radial bands. Large exceptional bands can carry their own hard geometry; their contribution is explicitly retained in (4) and (5). Nor does it change the original theorem's sharp single-threshold result for the singleton-lacunary model.

## 6. Independent exact literal-ball control

The rational replay uses 48 actual positions in 12 groups with internal radial-scale ratios up to \(2^{64}\), including many internal consecutive ratios far below the required intergroup ratio \(2^{18}\). Direction rows have integer coordinates bounded by 3, with explicit basis-expansion bound \(T=488\) from integer minor/Cramer bounds, and \(D_{\max}\le19\). The chosen gap satisfies (1) with these certified constants. Some rows lie along three independent scalar-coordinate patterns, so all three magnitude spans can actually occur.

It generates 708 physical balls with positive exact squared radius, including both signs of \(C\), scale-center cancellations, and several independent magnitude-span scales simultaneously. For each one it computes the physical squared power, checks its literal equality to \(s_i(H_i-g_i)\), and independently decomposes the trace using the grouped domains, magnitude span intersections, and windows. Every reconstructed sign is checked directly against physical membership. The controls contain up to three \(H\)-spans, four windows and three exceptional groups, 7,156 strict intergroup magnitude gap checks, and 33,984 physical signed-power and reconstructed sign comparisons. There are 648 nonempty ball traces. Across the bank 1,457 windows and 894 exceptional-group traces are used, including 216 marked middle groups and 678 magnitude-span exceptions.

The claimed worst decomposition caps of eight and seven are proved analytically above; the observed smaller maxima do not assert tighter universal constants. The replay does not compare net cardinalities by numerical optimization and does not replace any of the weighted summation arguments.

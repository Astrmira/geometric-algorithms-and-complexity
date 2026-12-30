# Actual projected affine-bit exclusions: interval and gcd certificates, without integer factorization

NAV, with C7's distinct lattice/harmonic antecedent credited. Frozen 2026-12-28. C7 confirms no identical local minimum-width omitted-gcd scope acquisition. This is an arithmetic certificate acquisition theorem for an actual rational affine readout, not a claim that all discrete projected exclusions have this form. No raw experiment.

## 1. Exact scaling, interval, and residue

For an actual rational affine readout \(y(x)=c+\sum_j a_jx_j\), with verified Boolean basis bits, the necessary exact condition is \(y\in\{0,1\}\). Choose any explicit positive integer common denominator \(D\), e.g. the product of the denominators of all the rational coefficients and the constant (bit length at most their total bit length). Multiply to obtain
\[
L(x)=C+\sum_j b_jx_j\in\{0,D\},\qquad C,b_j\in\mathbb Z.
\]
Negative coefficients may be oriented positive via complementing the corresponding actual Boolean bits and updating the integer constant. Keep the inverse bit transformation. Delete zero coefficients. Write
\[
L(t)=m+\sum_{j=1}^k w_j t_j,\qquad w_j>0,\quad M=m+\sum_j w_j.
\]
All quantities and identities are exact integers of polynomial bit length; no modular heuristic or assumed parity relation is involved.

For a partial pattern on an actual scope \(T\), put
\[
l=m+\sum_{j\in T:t_j=1}w_j,\qquad
u=M-\sum_{j\in T:t_j=0}w_j,\qquad
g=\gcd\{w_j:j\notin T\}.
\]
Use \(g=0\) when the omitted set is empty. Every completion has scaled value in \([l,u]\) and congruent to \(l\) modulo \(g\); when \(g=0\) the value is exactly \(l=u\). It follows that a pattern is certainly forbidden if each of the two targets \(v\in\{0,D\}\) is excluded either by the interval \(v\notin[l,u]\) or by \(g\nmid(v-l)\) (for \(g=0\), read this as \(v\ne l\)). Call this a **combined interval-gcd certificate** on scope \(T\). A pure interval certificate and a pure residue certificate are special cases. The test is polynomial for a given pattern. It is sufficient, not necessary for true projected infeasibility, because discrete subset sums can miss a value within their containing interval and residue coset.

For a necessary tolerant condition with tolerance \(\epsilon\ge0\), the allowed scaled integers form the union of the integer points of the two rational intervals \([-D\epsilon,D\epsilon]\) and \([D(1-\epsilon),D(1+\epsilon)]\). Intersect each with the actual completion interval \([l,u]\), round endpoints inward by exact integer ceiling/floor, and check if the resulting integer interval contains any number congruent to \(l\bmod g\) (or equal to \(l\) for \(g=0\)). This is likewise a sound certificate for a given partial pattern. The exact minimum-width search below uses the two exact targets \(0,D\); we do not apply its two-modulus argument indiscriminately to an arbitrarily large set of tolerated target integers.

## 2. Pairwise coprime composite basis in polynomial bit time

We need no algorithm for factoring a large integer into primes. Given the positive weights \(w_1,\ldots,w_k\), form a list of distinct numbers greater than 1 occurring among them. Track each weight as a product of powers of the listed numbers (weight 1 is the empty product).

While distinct listed bases \(a,b\) have \(d=\gcd(a,b)>1\), remove \(a,b\), and insert \(d,a/d,b/d\), ignoring 1 and merging equal numbers and duplicates of other existing list entries. Rewrite every tracked exponent vector using \(a=d(a/d), b=d(b/d)\), adding the exponents if factors coincide. This preserves the exact values, including when \(d=a\) or \(d=b\). At each step the product of the DISTINCT listed bases decreases by at least the factor \(d\ge2\): if there were no duplicates its replacement factor would be
\[
d(a/d)(b/d)/(ab)=1/d;
\]
merging duplicates only reduces the new product further. Since every base is an integer at least 2, the number of steps is at most the initial sum of binary logarithms of the weights, and the number of listed bases is bounded by the same quantity. Every actual base is at most the maximum original weight; every tracked exponent is bounded by the binary logarithm of its weight because the representation remains an exact product of bases at least 2. Pair scans, Euclidean gcd computations, integer division and exponent bookkeeping have polynomial bit cost in the input. The procedure therefore terminates in polynomial bit time.

At termination write the pairwise coprime (possibly composite) bases as \(a_1,\ldots,a_p\), and the exact represented weights as
\[
w_j=\prod_{i=1}^p a_i^{e_{ji}}.
\]
One may verify the pairwise gcds and all representations directly. For any nonempty omitted index set \(U\), its gcd is
\[
\gcd\{w_j:j\in U\}=\prod_i a_i^{\min_{j\in U}e_{ji}},
\]
since the bases are pairwise coprime; no primality within a base is required.

Make a candidate list of moduli \(m'=a_i^e\) for each base and every integer power \(1\le e\le\max_j e_{ji}\). The sum of these maximum exponents is at most \(\sum_{i,j}e_{ji}\), polynomial in the total input bit size. The candidate moduli have polynomial bit size. For each candidate compute the exact actual support
\[
S_{m'}=\{j:m'\nmid w_j\}.
\]
This is the scope of the coefficient terms not killed modulo \(m'\). All these supports are acquired mechanically.

## 3. Complete width-h search in the exact interval-gcd certificate system

Suppose there exists a combined certificate on some scope \(T\) of size at most \(h\) (clip \(h\) to \(k\)). If the omitted set is empty, all actual nonconstant variables are already fixed, so it is a pure interval point certificate. Otherwise use the actual factorization-free gcd description from Section 2.

For each target not excluded by the interval but excluded by \(g\nmid(v-l)\), there exists a listed modulus \(m'=a_i^{e_i}>1\) dividing \(g\) with \(m'\nmid(v-l)\). Indeed \(g\) is the product of pairwise coprime basis powers; divisibility by each such entire factor power would imply divisibility by their product. This includes composite factors and does not require choosing an individual prime. There are at most TWO targets, hence at most two supporting moduli. Since each chosen modulus divides the gcd of all omitted weights, its nondivisible support lies inside \(T\).

Let \(S\) be the union of the at most two supports so chosen; \(S=\varnothing\) if the original exclusions were both interval-based. Preserve the original fixed bits on \(S\). Every weight outside \(S\) is divisible by every chosen modulus.

Extend the partial pattern to a scope of exactly \(h\) if necessary by fixing any additional bits. This only shrinks its completion interval. Its residue exclusions modulo the chosen moduli are unchanged, since the newly fixed weights lie outside \(S\); an added selected term is a multiple of each such modulus.

Now sort the weights outside \(S\) in decreasing order, with actual IDs breaking ties, and replace the fixed indices outside \(S\) by the \(h-|S|\) largest such weights via the previously proved same-bit interval-exchange argument. Each swap replaces a smaller fixed weight by a larger formerly unfixed weight, retaining its oriented bit. If that bit is 1, the lower endpoint increases and upper stays fixed; if 0, upper decreases and lower stays fixed. No interval exclusion is lost. The change of the fixed sum is a difference of multiples of all the chosen moduli, so no chosen residue exclusion is lost. Every formerly excluded target is still excluded. The new actual omitted gcd, if any, is divisible by the chosen moduli, because every index of every nondivisible support remains fixed. Thus the direct combined certificate test on the new scope passes as well (if no variables remain omitted, use the actual point value).

This proves the following exhaustive algorithm for existence of some combined certificate of width at most \(h\):

1. Enumerate the empty union, each single candidate modulus support, and each union of two such supports; discard any union \(S\) with \(|S|>h\).
2. For each retained union augment by the largest \(h-|S|\) weights outside \(S\), giving a scope \(T'\) of size \(h\). (Identical scopes may be deduplicated.)
3. Test all \(2^h\) patterns on this scope using the exact interval-gcd test of Section 1. Return any positive witness, translating its bits back to the actual basis orientation. If all fail, no combined certificate of width at most \(h\) exists.

Soundness follows directly from the actual interval and gcd bounds. Completeness is the exchange proof above. The number of candidate unions is polynomial in the input bit size; the total time is \(2^h\operatorname{poly}(\mathrm{input})\). The \(h=0\) and \(h=k\) cases are covered. Scope existence is monotone in \(h\), using extensions of partial patterns. Thus a minimum width within a cap is mechanically acquired by the same doubling/monotone search argument as the top-coefficient interval theorem, with \(2^{O(h_*)}\operatorname{poly}(\mathrm{input})\) time when the minimum positive width \(h_*\) is found. An exhausted cap without complete tests is UNKNOWN.

For pure residue certificates one can even avoid the top-coefficient augmentation: the pattern restricted to the union of the two chosen supports preserves both residue exclusions, since all removed fixed terms were divisible by the chosen moduli. Enumeration of patterns on those unions suffices. For mixed interval-residue certificates the augmentation/exchange is important.

This is strictly factorization-free and avoids the \(k^h\) scope enumeration of the previous generic projected-scope theorem for the existence of SOME short combined certificate. It does not enumerate every useful projected clause, nor decide feasibility of arbitrary subset sums. The modulus-support method can also be used as a fast one-sided acquisition search for tolerated integer targets via the exact per-pattern test of Section 1; completeness of the two-support search is only proved for TWO exact targets.

## 4. Actual local bank use, and strict per-readout control

Every acquired witness is a forbidden pattern on its actual basis coordinates for all exact Boolean completions satisfying the corresponding actual affine readout condition. Add that exact clause and its scope to the local support-hypergraph bank, keeping all original conditions. Then the earlier shattering-count prefix acquisition applies, as does the weighted bounded-local-loss version when the particular relaxations are deliberately specified. A certificate alone supplies no physical proof-load bound for arbitrary parity-defective words: the actual readout identity and physical row residual relations must be accounted for separately. In particular an exact residue certificate is not automatically a small continuous interval-margin certificate.

A strict elementary per-readout example, for \(k\ge3\), is
\[
y(x)=x_1/3+\sum_{j=2}^k x_j.
\]
On every one-bit scope and every pattern, the full completion interval meets \(\{0,1\}\): fixing \(x_1=1\) leaves the interval from \(1/3\) to at least \(1+1/3\); fixing \(x_1=0\) allows 0; fixing another bit to 0 allows 0; fixing it to 1 allows 1. Thus no unary interval-only certificate exists. Scale by \(D=3\): the first weight is 1 and all others are 3. For \(T=\{1\}\), pattern \(x_1=1\) gives residue 1 modulo the omitted gcd 3, excluding both 0 and 3. The mechanical gcd-free basis algorithm has the single base 3 with nondivisible support \(\{1\}\), and acquires a genuine unary exclusion. The full exact designated readout is Boolean exactly when \(x_1=0\) and at most one of the other bits is selected.

The expression itself can be realized as an actual affine readout of ordinary positive logical rows after a Boolean-necessary forcezero pin: use the prior five-row attenuation stage giving \(p=x_1/3\) (from \(p=q,s=2p,s+p=x_1\) with actual positive complement rows), then successively add the other independent bits by the prior two-row positive sum/complement construction. All auxiliary labels at distinct stages are fresh and the resulting real affine readout is exactly the expression above. This is a strict comparison for this individual readout's projection certificate, not a claim that other exact auxiliary Boolean conditions cannot reveal the same pin more simply. We do not assert a raw cubic/log-girth realization or a physical method boundary for all certificate systems.

The procedure is useful when the resulting actual certificate support bank has measured small independence or small prefix count. It establishes no universal such property, no general small physical defect, and no NP inclusion.

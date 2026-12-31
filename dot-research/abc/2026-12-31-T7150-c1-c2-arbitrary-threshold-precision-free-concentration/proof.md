# C1/C2: precision-free inverse concentration at arbitrary threshold by relative sampling

This theorem transfers the precision-free local-cover law of c2_precision_free_local_cover_concentration and the precision-free short-log-band law of c2_precision_free_short_log_bands_light_scales from the critical k~ln N regime to an arbitrary threshold. The essential quantifier point is that their weighted-entropy parameters depend on the product ell K/ln n, not separately on the tail exponent ell and the constant relating the row size K to ln n. Thus we can choose the concentration complexity before choosing the sample size, avoiding a sampling-VC-complexity circularity.

## 1. Inverse theorem

Let P consist of N distinct sites in R^3, with arbitrary real coordinates and arbitrary numerical spread. Fix any integer threshold k and put R=N/k. Take a family F of actual ordinary-ball traces **each of size exactly k**. For any fixed c>0 and 0<epsilon<=1 there are constants
\[
             M_1,M_2<\infty,\quad \delta>0,\quad \beta>0
\]
depending only on c,epsilon, such that for all sufficiently large R there is a subset of fewer than c R ln R labels that hits every member of F failing either of the following properties:
1. In every real ball of radius r>0, all but epsilon k local actual hits lie in the union of at most M_1 balls of radius r R^{-delta}.
2. About every real apex u and in every positive radial band [l,h] with h/l<=R^{beta epsilon}, all but epsilon k band-hit labels lie in at most M_2 base-16 radial bins [16^j,16^{j+1}) of actual Euclidean distance to u.

The same hitting set handles both conditions simultaneously, not separate surviving subfamilies. In particular, by spending any prescribed fixed positive fraction of a full logarithmic transversal budget, every remaining exact-k trace satisfies both spatial and radial concentration properties. This is a necessary structural restriction on expensive thresholds, not a linear or sublogarithmic general strong-net bound. The constants are chosen for c and epsilon; we do not claim one fixed M_1,M_2,delta,beta works for arbitrary c tending to zero. For a general >=k range family one can first restrict to actual exact-k subtraces by shrinking/generic strictification where appropriate; the conclusions above then concern those chosen subtraces, not all the original heavier full traces.

## 2. Uniform versions of the weighted law theorems

We spell out why the sample can be chosen after fixing the concentration constants. In the weighted theorem and both precision-free consequences, replace the common exact row size k by a positive real reference K, with each actual row size at most 2K and, in this application, at least K/2. Allow parameters ell,K to vary along n->infinity as long as
\[
        K\longrightarrow\infty,\quad K=O(\ln n),\quad
        0<\ell\le1,\qquad \ell K/\ln n\ge\lambda_0>0,            \tag{1}
\]
where lambda_0 is fixed and the O(ln n) coefficient is allowed to be an arbitrary fixed constant. The law is
\[
  \pi\{I:|I\cap A|\ge t\}
       \le n^{-1}(\ln n)^C e^{-\ell t}                          \tag{2}
\]
on actual rows and every positive integral t (take the event empty for t beyond the maximum row size). The fixed prefactor exponent C is harmless.

The aggregate mark density is now 1/(c_d K), with c_d>0 a fixed density constant. Review the actual weighted proof in c2_weighted_tail_linear_group_code, including its §7 refinement:
- the height tie condition uses actual overlap below c_d K/16; the tie-class probability is at most n^{-1+gamma}log^{O(1)}n exp(-ell c_d K/16+O(1));
- choose d_*=min(1/10,lambda_0/10^4), delta_tree=c_d d_* and gamma<=delta_tree/4, so its tie-class and active good-comparison bounds hold uniformly by (1);
- the active overlap threshold is t_v=max(1,ceil([ln(1/p_v)-(1-gamma)ln n+(C+5)ln ln n]_+/ell)); the scaled error t_v/(c_d K) is bounded by the corresponding numerator divided by lambda_0 c_d ln n, plus 1/(c_d K);
- the initial probability cut p_v<=n^{-1+gamma} still costs only O(h(eta)ln n) conditional entropy, because at its preceding levels t_v/(c_d K)=O((C+5)ln ln n/(lambda_0 c_d ln n)+1/(c_d K))=o(1);
- the second cut at p_v<=n^{-1-delta_tree} needs only O(c_d ln n) rounds. The information-tail recurrence has coefficient O(1/(c_d ln n)) with constant depending only on lambda_0 and the fixed sign-transfer geometry, since 1/(ell K)<=1/(lambda_0 ln n). Use y=z+gamma+c_d eta and the scaled log ln(ec_d/y), exactly as in the earlier proof.
Thus a fixed kappa=kappa(lambda_0)>0 permits initial per-label group exponent theta and exceptional-mass exponent gamma with theta+gamma<=kappa c_d. The choice of eta and the mark count can depend on lambda_0,c_d only. All O(ln ln n) and fixed prefactor terms vanish for large n; the O(ln n) coefficient of K or the value of ell individually need not enter these choices. The finite threshold rounding uses ell<=1 and K->infinity.

For this reference K the two geometric theorems change only as follows.
- In the local-cover theorem, if a row has more than epsilon' K local uncovered hits use crowd removal with at least K/j hits per small ball, so at most 2j small balls are removed. The heavy-bottom cover adds one, and take M_1=2j+1. All remaining local shallow selection, the deep exponent ell epsilon' K/2, triple separation, sign-transfer and group coding (40m_c+2)/j are precisely as before, with K replacing k. The weighted density c_d=epsilon'/4 is unchanged. Choose j sufficiently large using lambda_0 in place of ell a in every exponent comparison.
- In the short-log-band theorem, replace the crowd-bin removal count 1/omega by 2/omega, since each row has at most 2K labels. The residual failure threshold, equal-mass pools and zero-angular class overlaps use epsilon' K/24 or their corresponding rounded constants, exactly as before. The latter exponential term is at least lambda_0 epsilon' ln n/24, so beta and the exceptional exponent can be chosen uniformly depending on lambda_0. The density c_d=epsilon'/200 and weighted linear allowance are unchanged.
These changes prove both law theorems under (1)–(2), with all concentration parameters chosen solely from lambda_0 and the desired fractional loss epsilon' (and the fixed dimension/geometry). This includes the claimed variable trace size and does not silently require all sampled trace sizes to be equal.

## 3. A self-contained relative sampling lemma

For use below, take any finite set of N physical labels and a range class whose trace count on every t-label substock is bounded by C_0(1+t)^v, with fixed C_0,v. Let p=1/R and let 0<eta_0<=1 be fixed. There is a constant D=D(C_0,v,eta_0) such that if m=ceil(D R ln R)<=N, one can choose a uniform-without-replacement sample realization S of m distinct labels satisfying simultaneously for all ranges A,
\[
       \left|\frac{|S\cap A|}{m}-\frac{|A|}{N}\right|
                 \le\eta_0\max\left(\frac{|A|}{N},\frac1R\right).
\tag{3}
\]
If the intended m exceeds N, take all N labels instead and (3) is exact.

Here is the elementary double-sample proof, including the relative rather than absolute error. Let S_1,S_2 be independent uniform m-subsets of the stock. For a fixed range A of full-stock fraction mu and B=max(mu,p), the variance of its sampled fraction is at most mu/m by the usual without-replacement second-moment formula. Thus by Chebyshev S_2 has error <=eta_0 B/2 with probability at least 1/2 for m p large. If S_1 is a bad sample, choose one witnessing A. Conditionally on S_1 and its chosen A, independently sample S_2; with at least 1/2 probability the two observed fractions t_1,t_2 satisfy
\[
 d=|t_1-t_2|\ge\eta_0 B/2,\quad
    d\ge(\eta_0/4)\max(\bar t,p),\qquad \bar t=(t_1+t_2)/2.
\tag{4}
\]
The second inequality follows since t_2<=mu+eta_0 B/2 and
max(bar t,p)<=max(t_2+d/2,p)<=(1+eta_0/2)B+d/2<=4d/eta_0.
So a bad first sample has at least half its probability represented by a two-sample event (4).

Condition on S_1 union S_2 and S_1 intersect S_2. Their symmetric difference has even cardinality. Its equal split can be sampled by a uniformly random perfect matching of those labels followed by independent fair swaps in every pair; this gives the uniform ordered equal split by permutation symmetry. For any fixed range pattern on the union, the difference m(t_1-t_2) is a sum of independent signed unit variables over pairs with one hit, conditional also on the matching. There are at most 2m bar t such pairs. The common intersection cancels from the difference but is counted twice in 2m bar t, which is a valid upper bound. Hoeffding for these independent signs gives for the threshold in (4) a probability at most
\[
                     2\exp(-\eta_0^2 m p/64);
\]
when bar t=0 the event is impossible. Indeed max(bar t,p)^2/bar t>=p. This bound is independent of the fixed union and matching, and the range pattern count on the union is at most C_0(1+2m)^v. Union bound and the factor-two symmetrization give bad probability at most 4 C_0(1+2m)^v exp(-eta_0^2 m/R/64), tending to zero by choosing the fixed D large enough. This proves (3) without a log N loss and without replicated labels.

## 4. The exponential overlap law on a hard sampled family

Assume, toward contradiction, that for some arbitrarily large R the subfamily F_bad of rows violating either desired concentration property has transversal >=c R ln R. This also implies k>=c ln R, since the entire original stock has size N. We may take c<=1 without loss by decreasing it.

Fix the intended sample size m=min(N,ceil(D R ln R)), where D will be chosen below *after* the two concentration complexities. For any sample S satisfying (3) on the original k-traces (among other sets), set K=m/R. Each sampled trace I'=I intersect S then has size in [K/2,2K], using eta_0<=1/4. The family of distinct sampled traces consists of actual ball traces on the sample stock of m distinct labels. Its transversal is at least c R ln R: a hitting set of sampled traces is also a hitting set of every corresponding original trace, including when several original traces map to one sampled trace.

Here m>=c R ln R and m<=D R ln R+1 in the hard case, hence ln m~ln R and K->infinity, K<=D ln R+1. Use an independent label selection probability
\[
                      p_0=\frac{cR\ln R}{4m}\le1/4.
\]
For every sampled actual row A and integral t>=1 up to its maximum feasible size, define a cover group G_{A,t}={I':|I' intersect A|>=t} and give it price exp(-ell t), ell=p_0/2. The actual restrictions of sampled ball traces on the at most 2K labels of A number O((1+K)^5) by the ordinary ball VC trace bound. The probability that the independent p_0 sample has failed to hit some group member is therefore at most O((1+K)^5 exp(-p_0 t)). Repair this group if necessary by adding all of A, cost at most 2K. For any integral collection of groups covering the sampled family, the baseline expected global sample cost is p_0 m=c R ln R/4, and the expected sum of repairs is at most a fixed polynomial in 1+K times the sum of its group prices. Since the transversal is >=c R ln R, the minimum integral group-cover price is at least c R ln R divided by such a polynomial.

The group universe is finite and nonempty (each actual row belongs to its own group). The weighted set-cover integrality gap is <=1+ln of the number of distinct sampled traces by the usual elementary greedy bound. There are at most O(m^5) actual traces. Consequently the optimum fractional group-cover value, equivalently its finite nonnegative dual optimum, is at least m/(ln m)^{O(1)} for fixed c,D. Normalize the dual weights on the actual sampled rows to a probability law pi. Its dual constraints imply exactly
\[
     \pi\{I':|I'\cap A|\ge t\}\le
                   m^{-1}(\ln m)^C e^{-\ell t}                 \tag{5}
\]
for a fixed finite prefactor exponent C (any fixed multiplicative constants are absorbed for large m). Importantly
\[
          \ell K=\frac{c R\ln R}{8m}\frac mR
                              =\frac{c\ln R}{8},
                  \qquad \frac{\ell K}{\ln m}\ge c/16          \tag{6}
\]
for all sufficiently large R. This lower bound is independent of D, including the case m=N where no subsampling was necessary. Also ell<=1. Thus (1) holds with lambda_0=c/16. The law has variable actual row sizes but the reference K obeys exactly the uniform weighted assumptions already checked.

## 5. Choose concentration complexity, then the relative sample

Choose epsilon'=epsilon/2. Using lambda_0=c/16 in §2, fix the local-cover constants (M_1,delta) and the short-band constants (M_2,beta_0) for this reference loss epsilon'. Their exceptional law mass exponents are positive constants fixed at this stage, independent of D. For the original inverse theorem choose beta=beta_0/2.

Now build the relative-sampling range class specifically to transfer violations of those two properties:
- all original actual k-traces;
- every set I intersect B(u,r) minus a union of at most M_1 balls, with I any actual original ball trace and all balls real, any radii;
- every set I intersect a positive radial band about some apex u minus the union of at most M_2 base-16 radial bin annuli about u.
All these are fixed Boolean combinations of at most a fixed number of actual balls (at most M_1+2 or 2M_2+3). On any finite stock the indicated open/closed endpoint choices have polynomial trace count, by the ordinary-ball halfspace lift: each component ball has O((1+t)^5) possible traces on t labels, so the products count all combinations. Fixed half-open annulus conventions, ties and strict inequalities are therefore included. The growth exponent v is now fixed by M_1,M_2. Use eta_0=epsilon/16 in the relative lemma of §3 and choose D sufficiently large for that range class. There is no feedback to the previously chosen concentration parameters because (6), not ell or K individually, controls them. If m=N simply use the whole stock.

Every range in either residual class is contained in its original exact-k I, hence its full-stock fraction is at most 1/R. Its sampled count therefore differs from (m/N)|A| by at most eta_0 K, uniformly by (3).

An original trace failing the local-cover property has a real patch where every union of M_1 balls of radius r R^{-delta} leaves >epsilon k actual original local labels. For the sampled stock m>=R for large R; each union of M_1 balls of the sample theorem's smaller radius r m^{-delta} is also an allowed original cover after enlargement. Thus its original residual size exceeds epsilon k; its sampled residual size exceeds (epsilon-eta_0)K>epsilon' K. The sampled actual trace consequently fails the sample local theorem.

An original trace failing the short-band property has a real apex and band h/l<=R^{beta epsilon}=R^{beta_0 epsilon'}; since m>=R this band obeys the sample law theorem ratio h/l<=m^{beta_0 epsilon'}. For every union of at most M_2 actual base-16 annuli the original residual size exceeds epsilon k, so the sample residual exceeds (epsilon-eta_0)K>epsilon' K. The sampled trace fails the sample short-log-band theorem as well (or at least that one property if its original failure was radial).

Thus each distinct sampled trace has at least one genuine original failure witness and still violates one of the two concentration properties on the sample. On the other hand its law (5) satisfies (1)–(2) by (6). Both precision-free weighted law theorems hold on this same sample family, and together exclude only a union of two probability sets each tending to zero. In particular there must be a sampled row satisfying **both** properties. This contradiction rules out transversal >=c R ln R for the violating family at all sufficiently large R.

It follows that the violating family has a hitting set of size strictly less than c R ln R, proving §1. The proof allows us to take F as the family of all exact-k true ball traces of the stock; the surviving concentration then holds across the full range class and all apexes, patches and short bands. It does not assert that the entire radial spectrum can be concatenated at a loss independent of its spread, nor that small cover balls can be converted to a common linear-net partition over different traces or thresholds. Those are remaining geometric issues at the center of C1/C2.


The companion exact replay verifies 9,422 hypergeometric normalization/variance cases and 24,402 relative two-sample discrepancy implications; exhaustive perfect matchings and swaps through ten symmetric-difference labels confirm uniform equal splits. On a true line-embedded distinct physical stock of N=1,600 with a proper balanced sample of m=800, 640 mixed actual ball/patch/half-open annulus residuals give 1,024,000 physical-predicate bank checks and 291 strict residual-failure transfers. Deliberate true local (five components) and radial (ten components) residuals check the balanced-sample discrepancy bounds, with additional explicit tiny-ball and radial-bin covering obstruction controls. These are finite controls for the relative and geometric transfer interfaces, not hard-law constructions or a numerical substitute for the asymptotic proof.

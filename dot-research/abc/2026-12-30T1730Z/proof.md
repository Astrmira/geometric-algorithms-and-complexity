# C1/C3: positive logarithmic density of hard thresholds gives a logarithmic-in-the-number-of-scales cover

The preceding free-ball scale-transport lemma can also be used with a fragmented hard threshold set rather than an entire polynomial interval. It gives a near-converse to the integral obstruction used for C3: a positive logarithmic density of full-log hard thresholds in one source stock would already reduce unrestricted polynomial-window storage to \(O(\ln\ln N)\) samples of constant worst-case fraction. Merging them gives one stock whose all-window loss is only this iterated logarithm. This is conditional on the source density, not an existence proof of it.

## 1. Source assumption and conclusions

For simplicity take a sequence of source sizes \(M=2^m\), \(m\to\infty\); replacing \(m\) by \(\lfloor\log_2 M\rfloor\) with constant factors and endpoint slack gives the same formulation for arbitrary source sizes. Let \(0<a<b<1\) be fixed. Suppose a single actual free three-dimensional ball stock \(P_M\) of \(M\) distinct labels has an index set
\[
                   G\subset[\lceil am\rceil,\lfloor bm\rfloor]
                             \cap\mathbb Z,\qquad |G|\ge p m ,
\]
for some fixed \(p>0\), such that
\[
                \tau_{2^g}(P_M)\ge c\,\frac{M}{2^g}
                                     \ln(M/2^g)\quad(g\in G) .
                                                               \tag{1}
\]
The good exponents need not be consecutive; they may be adversarially scattered. The lower constants and logarithmic density are fixed for the source sequence. More generally the argument permits a varying density \(p=p(m)>0\), with the resulting dependence explicit.

For any fixed \(0<\epsilon<1/2\), choose an integer \(C\) sufficiently large that
\[
                          C\epsilon>b,\qquad C\epsilon>1-a .
\]
At target size \(N=M^C=2^{Cm}\), there are
\[
                           O_{a,b,\epsilon,c,p}(\ln\ln N)
\]
distinct \(N\)-label free-ball samples such that for every integer threshold in \([N^\epsilon,N^{1-\epsilon}]\), one sample achieves at least a fixed positive fraction of its free-ball worst case \(H(N,r)\). More quantitatively the number is \(O((C/p)\log m)\) and the achieved ratio is a positive constant of order at least \(c(1-b)/C\), independent of the density \(p\) once a covering sample is chosen. An arbitrary fixed prescribed C3 fraction need not equal this achievable constant. The infinite/source-all-sizes distinction is preserved up to the same polynomial target size scaling as the preceding lemma.

## 2. Cover the logarithmic scale by shifts

Take target integer dyadic exponents in
\[
           J=[\lceil C\epsilon m\rceil-1,\,
                           \lfloor C(1-\epsilon)m\rfloor+1]\cap\mathbb Z .
\]
The fixed one-unit slack covers all target integer thresholds lying between successive dyadic values. For each integer shift \(s\in[0,(C-1)m]\), say it covers \(j\in J\) if \(j-s\in G\).

For each fixed target \(j\), every \(g\in G\) supplies exactly one legitimate shift \(s=j-g\): the strict inequalities on \(C\) imply \(0\le j-g\le(C-1)m\) at every sufficiently large \(m\), including the fixed endpoint slack. Thus every target lies in exactly \(|G|\) of these shift coverings. Let \(L=(C-1)m+1\) be the number of shift options. A uniformly random shift covers each given target with probability \(|G|/L\ge c'p/C\). Equivalently a deterministic greedy covering process suffices: at each step average across all \(L\) shifts, and select one that covers at least \((|G|/L)\) times the remaining target count. After \(k\) selections the uncovered size is at most
\[
                           |J|(1-|G|/L)^k
                               \le |J|\exp(-k|G|/L).
\]
Taking \(k=O((L/|G|)\ln(|J|+1))=O((C/p)\ln m)\) gives zero remaining targets. This is an exact finite set cover on logarithmic exponents; no target's actual geometry or hitting set is assumed to be shared.

## 3. Each shift is realized by one true free-ball stock of size \(N\)

For a chosen shift \(s\), take \(t=2^s\) distinct near-clones of each source label, preserving every selected strict actual ball incidence as in the preceding scale-transport proof. Take
\[
                                    B=\lfloor N/(M t)\rfloor
\]
spatially independent copies of this cloned stock (fit the finite family of actual witness balls inside each copy's own isolated enclosing ball). Here \(B\ge1\) and \(B M t\ge N/2\), because \(M t\le N\). Fill to exactly \(N\) by far distinct padding labels. All of the chosen local witness balls are true three-dimensional balls and hit no external copy or padding. Thus for any covered dyadic target \(r=2^j\), \(g=j-s\in G\) and \(r=t2^g\), the actual lower transport is
\[
       \tau_r(\text{shift stock})
           \ge B\,\tau_{2^g}(P_M)
           \ge c B (M/2^g)\ln(M/2^g)
           \ge \frac{c}{2}\frac{N}{r}(1-b)\ln M.
\]
Since \(\ln(N/r)\le C\ln M\), this retains a constant multiple of \((N/r)\ln(N/r)\), and therefore of \(H(N,r)\) on the target polynomial interior window by the standard worst-case profile. The next dyadic threshold \(2^j\ge r\) is at most \(2r\); using monotonicity of \(\tau\) with the same shift stock at the smaller target threshold \(r\) changes the desired worst-case scale by at most a fixed factor. Thus all target **integer** thresholds in the window are covered, not just the dyadic exponents.

This is a C3 storage construction using the chosen \(k\) true free-ball samples. It is not a single common hitting subset; each threshold may use a different stock and its own hitting set.

If one wants a single stock instead, merge the \(k\) shifted \(N\)-label samples by independent whole-copy similarity separation, as in the preceding composition proof, obtaining one stock of size \(N'=kN\). For any original target threshold covered by a component, its lower bound survives and \(N'/N=k\). On any fixed slightly smaller polynomial interior window \([N'^{\epsilon'},N'^{1-\epsilon'}]\) with \(\epsilon'>\epsilon\) (for sufficiently large sizes), the logarithm of the ratio changes by only \(O(\ln k)=o(\ln N)\). Hence
\[
          \tau_r(\text{merged stock})
                     \gtrsim \frac{p}{\ln\ln N'}\,
                                   \frac{N'}{r}\ln(N'/r)
\]
with constants depending on the fixed exponents and source hardness (for fixed \(p\), the loss is \(O(\ln\ln N')\)). This remains a conditional lower transfer, not the requested C1 full-logarithm bound.

## 4. Positive normalized integral is sufficient source evidence

The source density assumption follows from the genuinely weaker-looking integrated profile condition
\[
       \sum_{r=\lceil M^a\rceil}^{\lfloor M^b\rfloor}
                         \tau_r(P_M)\ \ge c_0 M(\ln M)^2        \tag{2}
\]
for fixed \(c_0>0\) and fixed polynomial interior exponents. To verify, split the threshold interval into dyadic bins, using monotonicity \(\tau_r\le\tau_{2^g}\) on each bin \([2^g,2^{g+1}-1]\). The sum's contribution from that bin is at most \(2^g\tau_{2^g}\), including a partially truncated bin. The bins' indices lie within fixed unit slack of \([a m,b m]\). The general free-ball upper bound yields \(2^g\tau_{2^g}\le C_1 M m\) on those bins, since \(\tau_r\le O((M/r)(1+\ln(M/r)))\). If the sum is at least \(c_0' M m^2\), a fixed positive fraction of the \(O(m)\) bins must each have \(2^g\tau_{2^g}\ge c_2 M m\); otherwise the bounded per-bin maxima and the small remainder contradict the total. For each such good exponent, the latter inequality implies (1), because \(\ln(M/2^g)\le m\ln 2\). Enlarge the source polynomial endpoints by any small fixed slack if necessary to absorb the unit end-bin rounding. This proves that (2) alone implies the conditional \(O(\ln\ln N)\)-storage and merged-stock transfer.

More generally an integrated bound \(M m^2 p_0(m)\) with \(p_0\to0\) forces at least \(\Omega(p_0 m)\) bins with \(2^g\tau_{2^g}\gtrsim p_0 M m\); the achievable hardness constant then scales correspondingly with \(p_0\). For a desired fixed constant proportion one needs fixed positive integrated density as in (2). In particular the current proof does not assert a positive logarithmic density or (2) for any free-ball stock.

## 5. A black-box obstruction: logarithmically many shifts may be needed from density alone

The logarithm of the number of scales in the covering argument is not necessarily avoidable using only information that the source good-exponent set has fixed positive density. Consider the abstract exponent covering problem with a source interval of \(\Theta(m)\) integer positions, each marked good independently with probability \(p_*\in(0,1)\); target interval has \(\Theta(m)\) positions and shift range \(\Theta(m)\). With probability tending to one the source good count is \(\Theta(m)\) (elementary Bernoulli concentration).

Fix any set of \(k\) shifts. A target's covered/uncovered indicator depends on at most \(k\) source Bernoulli marks; if some shifted positions lie outside the source interval, coverage becomes only less likely. Its probability of being uncovered is at least \((1-p_*)^k\). For two target positions \(j,j'\), their source mark sets can overlap only if \(j-j'=s-s'\) for two selected shifts. For each fixed target there are at most \(k^2\) such other target differences. A greedy independent-set selection therefore gives at least \(c m/(k^2+1)\) target positions whose source mark sets are disjoint, and hence their covered/uncovered events are independent. So the probability the chosen shifts cover **every** target is at most
\[
                     \exp\!\left(
                       -\frac{c m(1-p_*)^k}{k^2+1}\right).
\]
There are at most \((C'm)^k\) choices of \(k\) shifts. Take \(k=\lfloor c'\ln m\rfloor\) with \(c'>0\) sufficiently small as a function of \(p_*\), e.g. \(c'|\ln(1-p_*)|<1/2\). The negative exponent then has magnitude at least \(\Omega(m^{1/2}/(\ln m)^2)\), which dominates the \(O((\ln m)^2)\) log number of shift choices. The union bound shows that with probability tending to one no \(k\) shifts cover all targets; nor can fewer, since they could be padded to \(k\). This proves an abstract \(\Omega(\ln m)\) shift requirement, matching the greedy \(O(\ln m)\) up to constants from positive density alone.

This last statement is a **black-box scale-set covering obstruction only**. Not every random logarithmic hardness set is known realizable by an actual ball stock, and other geometric sample constructions may use more information than shifting a single source profile. It is not a C3 geometric lower bound or a denial of its possible constant solution. It precisely distinguishes the integrated-source guarantee from an actual interval of consecutive hard exponents (which the earlier constant-family transport handles).

## 6. Exact finite logarithmic covering controls

The standalone replay exercises integer logarithmic exponent instances with \(a=1/3,b=2/3,C=4,\epsilon=1/4\), using interval, periodic and fixed pseudorandom good subsets and source exponent lengths \(m=96,384,1024,2048\). It verifies every target column has precisely \(|G|\) legitimate shifts, and at each deterministic greedy step verifies the exact averaging inequality (number newly covered times all shift options is at least number remaining times \(|G|\)). The union of the selected shifts covers every target exponent exactly.

For small instances it also exhausts all shift pairs, and all shift triples at \(m=96\), independently confirming that a very small number cannot cover those chosen sparse-density examples. These finite checks are illustrations, while the preceding probabilistic proof supplies the general black-box logarithmic lower. The replay uses exact BigInt exponent masses to verify every chosen shift has integer clone multiplicity and enough independent copies to occupy at least one half of the target stock; every good dyadic threshold shift satisfies the literal integer threshold identity. The true geometric clone/copy incidence preservation is independently verified in the preceding scale-transport package.

Across six exponent banks there are 7,494 exact target-column checks, 667,352 exact greedy shift-score comparisons, 790,996 exhaustive shift-pair checks, 12,194,355 exhaustive shift-triple checks, and 20,204 exact mass/threshold identities. No artificial hardness set is reported as a realized ball stock.
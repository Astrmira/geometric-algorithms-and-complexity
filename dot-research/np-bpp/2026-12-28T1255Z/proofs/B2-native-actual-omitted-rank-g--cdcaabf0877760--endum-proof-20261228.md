# Exact-derivative cancellation rank search: adverse context witnesses

2026-12-28 C7. Compact extension to the absolute-dominance omitted-normal rank/gauge search. This tests actual sign derivatives, including cancellations, under explicitly restricted surrogate convention. It is complementary to dominance's fully mechanical polynomial load test; an exact derivative range oracle may be expensive. No assertion arbitrary sign testing polynomial or rank favorable.

## 1. Fixed H under the drop-inside-high convention

Use same verified actual affine odd chart, original physical weight W=C+sum c_S prod z_i, c_S=sigma_S w_S/2 from actual nonnegative net residual terms w_S(1+sigma_S prod z)/2. All original rows odd, chart target coverage separately verified. For candidate subspace H of homogeneous actual normal labels, RETAIN every high support |S|≥3 outside H fully, DROP every high support inside H fully. Keep unaries/constants. Pairs outside H must retain; pairs inside H may retain if gauge compatible or drop. This is an explicit subclass: unlike absolute magnitude dominance, retaining some inside-H high terms can potentially cancel adverse derivatives, so we do NOT assert it is without loss for all exactly submodular surrogates.

For pair ij define outside high derivative

    Q_ij^H(z)=sum_{S⊃{i,j}, |S|≥3, ell_S∉H} c_S prod_{l∈S\{i,j}} z_l.

Distinct higher supports give distinct nonconstant Walsh characters, so Q identically zero iff no outside high term containing the pair. If actual pair coefficient c_ij=0, require Q=0: otherwise any second difference has zero mean and both signs, impossible under any gauge. If c_ij≠0, pair REQUIRED if its own normal outside H or Q≠0. (Nonzero Q makes dropping pair impossible by same zero-mean argument.) Required pair must retain and satisfy epsilon_i epsilon_j=−sign(c_ij) by mean. Its remaining necessary/sufficient context condition is

    sign(c_ij)[c_ij+Q_ij^H(z)] ≥0 EVERY context.                  (1)

Optional pair inside H with Q=0 may keep if compatible or drop. Thus exact feasibility of this subclass for fixed H iff absent-pair condition, all (1), and required signed graph consistency. Sufficiency choose consistent gauge, retain compatible required/optional pairs, drop incompatible optional; exact mixed differences nonpositive. Every omitted residual inside H as needed for NSZ rank backend.

Exact (1) tested by any verified derivative minimum oracle over its free context cube, e.g. explicit enumeration when measured active context count small. Known sufficient domination can certify pass without enumeration; actual violating context certifies fail. Conditional Fourier mean/witness methods from earlier proof may help. If no valid pass certificate or actual violating context obtained, UNKNOWN; do not invent exact sign classification.

## 2. Adverse actual context span obstruction and search

For any current H, any feasible H' extending H within this SAME drop-inside-high subclass must obey the following:

* **Absent pair with nonzero Q:** every outside high label containing ij must enter H'. If any remain, their distinct nonzero Walsh coefficients persist, mean-zero nonzero derivative with absent pair cannot be gauge submodular. Add their span as forced rank growth or fail rank cap.
* **Actual context violation of (1):** let c_ij≠0 and explicit z* with sign(c_ij)[c_ij+Q^H(z*)]<0. Define T as all actual outside high labels containing ij whose contribution at this context is adverse:

      sign(c_ij) c_S prod_{l∈S\{i,j}} z*_l <0.

  T nonempty since base |c_ij|>0. If extension H' avoids every T, all their terms remain fully retained and any newly removed terms contribute NONNEGATIVELY to this signed derivative at same context. Thus sign(c_ij)(c_ij+Q^{H'}(z*))≤sign(c_ij)(c_ij+Q^H(z*))<0. Pair still required: adverse nonzero labels remain and distinct characters cannot cancel Q identically, so even if normal ij now inside H', dropping pair gives impossible zero-mean derivative. Retaining pair still violates (1), regardless new gauge. Therefore every feasible H' must contain some actual ell∈T. Branch on adding one such ell to H (rank+1). No claim removing a particular adverse term sufficient.
* **Inconsistent required signed cycle:** same exact witness as prior dominance rank search: each cycle edge choose actual outside label keeping it required (pair itself outside, else some containing outside high). Any feasible H' avoiding all witnesses leaves entire cycle required, contradiction. Branch add one witness.

Hence exact bounded-rank span search within this subclass: test fixed H, obtain true obstruction above or accept. Each failed complete test has necessary span-hit; branch all actual outside witness labels, rank increases. If feasible H* of rank≤k exists extending H, at least one branch remains inside H*, yielding completeness by induction. Rank cap exhaustion only rules out this certificate subclass, not native exact target. If any needed derivative test UNKNOWN, cannot assert completeness/failure of that search branch. Search cost s_max^{O(k)} times measured exact sign oracle complexity, plus previous 2^k d^{O(k)} NSZ parity-profile exact W backend on acceptance. All omitted labels lie in actual H, full physical objective recovered even if surrogate untight. No generic small k, witness size, or oracle time.

## 3. Genuine cancellation calibration and scope

At abstract Boolean objective level (NOT claimed an actual native chart), f(b)=−prod_{i=1}^r b_i for r≥4 is submodular: every pair mixed difference −prod_{l≠i,j} b_l≤0. With z_i=1−2b_i all its nonempty squarefree Walsh coefficients are c_S=−(−1)^|S|/2^r. Pair coefficients negative, gauge allplus; exact derivative condition holds with H=0. But each pair has 2^{r−2}−1 containing higher terms all same absolute magnitude as its pair coefficient, so absolute dominance fails at H=0. Thus exact derivative test genuinely expands the abstract signed class beyond the conservative load test. No native/growing strict control asserted here.

Full all-one-origin actual chart still has positive coefficients, so any retained high support forces all pair signs of a positive triangle inconsistent; all high normals forced inside H. Genuine high-degree cancellation improvement pertains to verified inhomogeneous mixed-sign chart restrictions, not a universal full-chart bypass.

The search is not general exact-derivative rank optimization with arbitrary fractional/retained high terms inside H: such inside terms may help cancel adverse outside contributions, invalidating witness argument if allowed. We deliberately test only drop-inside-high convention. Prior absolute-dominance search remains exact across fractional choices of its own conservative condition. No new raw stock or generic solver claim.

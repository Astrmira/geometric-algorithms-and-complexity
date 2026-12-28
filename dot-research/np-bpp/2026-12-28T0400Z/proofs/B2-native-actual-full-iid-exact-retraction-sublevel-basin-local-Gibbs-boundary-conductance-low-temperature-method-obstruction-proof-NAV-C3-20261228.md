# Actual exact-retraction sublevel basins imply a local low-temperature Gibbs conductance obstruction

NAV, 2026-12-28. Narrow method limitation for near-word acquisition, derived from newly proved uniform sparse relative syndrome expansion and actual legal linear Hamming exact retraction on full IID exact-rank highgirth images. Two distinct true repeated physical exact words yield separate decoder basins within the guaranteed ultra-near legal defect sublevel. Any stationary reversible Gibbs chain over actual LEGAL Boolean material words whose positive-probability transitions flip at most b physical bits, at sufficiently low temperature beta≥100 ln(2N), cannot mix quickly across these basins: boundary mass exponentially suppressed at defect threshold d_0. This is an actual conductance lower bound for that particular sampler/temperature/step-size class, NOT arbitrary local search, annealing schedules, nonlocal fiber/block moves, Markov chains at other temperatures, approximate source solvers, or an NP time lower bound. Does not supply initial near word. Pure math, no raw run.

Mothers: B2-native-actual-full-iid-exact-rank-final-separated-sparse-relative-syndrome-expansion-small-support-forest-ultranear-legal-linear-Hamming-exact-retraction-proof-NAV-C3-20261228.md (19,464 bytes; actual final sparse syndrome expansion and Hamming≤32D for D≤L^{7/8}/(1000 ln(eL)); C3 independently core PASS, C7 audit requested), and C3 stronger connected-exploration fixed-density sparse theorem with linear retraction up to c delta L/ln(e n_0) (20,153 bytes freshly frozen; NAV independently checked initial exploration and stronger threshold). The proof below applies to EITHER actual proven threshold d_0; no need choose strongest. Actual exact-rank full IID lift theorem with genuine exact repeated kernel and physical connected/loggirth/fixedgap elsewhere. Ninefold full deck decoder optional to identify typed fibers, not needed for conductance existence. 

## 1. Exact LEGAL sublevel and separated decoder basins

Let actual accepted proper square cubic native graph on N=n_0 L physical materials/rows be a full IID exact-rank logarithmic-girth lift with all the good uniform sparse/entropy/clean repair events of prior linear exact retraction. Consider LEGAL state space
    Omega={x in {0,1}^N : |x|≤N/3},
energy D(x)=#actual parity-even rows (true native legal residual, integer). Base exact-rank property says every physical exact legal odd word is the repetition of a genuine base exact word. This in particular implies any two distinct actual physical exact words s,t differ in at least L material positions (one or more base fibers differ). Could strengthen to2L because equal weight, not needed.

Assume actual graph YES with at least two distinct exact legal words. This is nonempty explicit case: among the previously constructed neutral-tag occurrence-cloud YES bases, any one true neutral logical zero variable (exists as every exact positive row has two zeros) has private equality-cloud pair a,b with a+b=1. Swapping one such true base pair gives a second distinct valid actual base exact word, hence repeated lift has two. This may only change auxiliary phase, so the obstruction can be physical sampling of all words even if source solution unique; if desired choose a source with ≥2 distinct exact assignments (e.g. connected identity permutation source), then corresponding physical exact words also distinct. No claim every arbitrary image NO/YES has two.

Choose positive integer d_0 tending infinity as graph size grows, within the proven decoder threshold. E.g. floor(L^{7/8}/(1000 ln(eL))) for original sparse theorem, or floor(delta L/(1000 ln(e n_0))) for C3 fixed-density extension with its verified constant delta and large n_0. All that matters for this argument is:
  (a) d_0/L →0;
  (b) for every actual legal x with D(x)≤d_0 on same good graph, a fixed deterministic exact decoder T(x) exists and is a repeated genuine exact word with dist_H(x,T(x))≤32 D(x).
Use actual typed fiber majority (or blind exact-normal-class majority) from linear retraction proof, deterministic ties; in that regime no ambiguous tie. Exact s has T(s)=s (distance bound0). This theorem simultaneous ALL x, not fixing a sampled near target in advance. No claim arbitrary raw graph has it; exact accepted IID image good event as parent.

For each exact s define
    S_s={x∈Omega : D(x)≤d_0, T(x)=s}.
These are actual disjoint subsets of finite state space (decoder deterministic), each contains s, so nonempty. ALL x in S_s satisfy dist(x,s)≤32 d_0. For any s!=t and x∈S_s,y∈S_t,
    dist(x,y) ≥ dist(s,t)−dist(x,s)−dist(y,t)
              ≥ L−64 d_0.
Thus on this guaranteed sublevel, different exact decoder basins separated in actual material Hamming, not hypothetical source distance. No assertion that each basin all Hamming ball or internally connected.

## 2. Actual b-local reversible Gibbs chain and boundary transition energy

Consider ANY discrete-time Markov chain P on Omega with stationary distribution
    pi_beta(x)=Z^{-1} exp(−beta D(x)),
    Z=sum_{legal x} exp(−beta D(x)),
and assume reversible with respect to pi_beta (standard Gibbs sampler/Metropolis-type local dynamics). Irreducibility/aperiodicity can be assumed if asking finite mixing time; without them generic mixing to this full positive pi may already fail. The bound below only uses stationarity, but we explicitly scope to stationary reversible sampler. Transitions may depend arbitrarily on actual graph, state and source knowledge, including self-loops, except positive-probability transitions satisfy
                      dist_H(x,y)≤b,
where b a fixed or variable integer ≤d_0/6. No transitions through illegal words, state space actual legal. If b=0 trivial no movement; assume positive. Temperature beta≥100 ln(2N), in energy units of D counting actual rows (if energy normalized by N, this corresponds to inverse temp multiplied by N). This is explicitly low temp, not a statement for high-temp dynamics.

Because d_0=o(L) and b≤d_0/6, eventually b<L−64d_0. Therefore a transition from x∈S_s to y∉S_s with P(x,y)>0 CANNOT go to any other decoder basin in the sublevel (distance too large). Since every legal word with D≤d_0 belongs to some basin by prior decoder, such an exit requires D(y)>d_0. A single material bit flip affects at most3 actual row parities by cubic degree, so any allowed b-local transition changes D by at most3b. Hence every x inside S_s with positive transition probability to outside satisfies
                   D(x)>d_0−3b ≥ d_0/2.                 (1)
This is actual energy barrier near sublevel for local step size, not a statement about paths outside legal or large-scale source/block moves. It does not use unknown exact target in defining actual transitions; S_s proof comparison only.

## 3. Gibbs conductance bound, choose basin with stationary mass ≤1/2

Because at least two nonempty disjoint basins have positive Gibbs masses (each contains an exact word with positive pi), at least one S=S_s has 0<pi(S)≤1/2. Select such for proof; no hidden target used by sampler. Normalizing Z unknown and cancels. Define stationary outgoing flow
    Q_pi(S,S^c)=sum_{x∈S,y∉S} pi(x) P(x,y),
    Phi(S)= Q_pi(S,S^c)/pi(S).
If Phi=0 then no flow and mixing obstruction trivial; assume >0. Since transition row sums at most1 and (1), Q_pi≤sum_{x∈S:D(x)>d_0−3b} pi(x). Every x∈S at Hamming distance≤32 d_0 from exact s, so count
    |S| ≤ sum_{j≤32d_0} binom(N,j) ≤ (32d_0+1) N^(32d_0).
For large N 32d_0<N, otherwise coarse bound safe as binomial convention; actual d_0=o(L) and L≤N. Exact state s has D=0, hence pi(S)≥pi(s)=1/Z. Therefore
    Phi(S) ≤ (32d_0+1) N^(32d_0) exp(−beta(d_0−3b)).     (2)
One does not need estimate number of other exact solutions or global partition Z. With b≤d_0/6, beta≥100 ln(2N), exponent log bound ≤ ln(32d_0+1)+32 d_0 ln N−50 d_0 ln(2N). Since d_0 integer≥1 and N large, (32d_0+1)≤33^{d_0}≤N^{d_0}, so
    Phi(S) ≤ exp(−17 d_0 ln N)                             (3)
(conservative ignore additional negative constants). Any constants ≥~66 logN inverse temperature suffice with corresponding exponent; stated 100 safe. Bound uniform over actual transition mechanism satisfying locality/stationarity, not mixing heuristic specific to Metropolis acceptance.

For completeness direct mixing lower bound from this flow (no need quote spectral Cheeger or reversible-chain theorem). Start stationary process X0~pi, then condition on X0∈S, so initial law μ=pi conditioned on S (can be unknown to algorithm). At any time j in unconditioned stationary process, probability X_j∈S,X_{j+1}∉S is Q_pi. Conditional on X0∈S, union bound over first t steps gives probability ever leaving S by t at most t Q_pi/pi(S)=t Phi(S). Thus μ P^t(S)≥1−t Phi. For t≤1/(8 Phi),
    TV(μ P^t,pi) ≥ μ P^t(S)−pi(S) ≥7/8−1/2=3/8.
By convexity of TV (μ mixture over starting actual states in S), at least one deterministic start state x∈S also has TV(P^t(x,.),pi)≥3/8. Hence usual worst-start mixing time at TV1/4 exceeds floor(1/(8Phi)), and from (3) is ≥exp(Ω(d_0 ln N)) for this low-temperature b-local chain. If Phi=0, state basin closed and chain cannot mix to full pi from S. No assumption pi mixer algorithm can start precisely stationary conditioned; argument is lower bound on some start. Reversibility not actually needed for this calculation, but we scope stated reversible Gibbs class. The barrier pertains to mixing to FULL physical pi, not e.g. sampling only source-equivalence quotient where auxiliary cloud phase basins collapsed.

## 4. Honest implications and limitations

This proves a genuine method-obstruction on the actual YES exact-rank IID highgirth image when using LOCAL physical bit-moves and very LOW temperature to try to obtain/count/sample near or exact words by global Gibbs mixing. The near-legal linear Hamming retraction alone does not imply good global mixing: disjoint actual repeat basins and tiny boundary flow among them are natural. The same actual source may have easy exact inverse/source solver if source tractable, so this is not instance hardness. On NO images there are no exact basins and this argument not applicable. On arbitrary highgirth raw graph no uniform retraction assumed.

The proof does NOT bound the time to hit SOME exact/near word from arbitrary initial distribution or warm start (especially a method content with any basin), does not rule out annealing schedules with higher temperatures, nonstationary/adaptive optimization, arbitrary large moves flipping whole L-fibers or source-variable blocks, or generic local algorithms not targeting this Gibbs stationary measure. No universal time exponent/lower bound for solving original NP or proof of NP inclusion. It only excludes rapid WORST-START MIXING of the explicitly stated reversible stationary very-low-temp local chain. A nonlocal move may jump directly between repeated exact solutions changing at least L materials, beyond b cap; true full-deck/source inverse makes such moves expressible, though source-level coordination remains arbitrary. Initial near-word acquisition with no source oracle still open. No new raw stock or temperature experiment.

# Entropy amortization for actual Fourier-shift affine rechart: positive raw and signed conditioned retain chains

2026-12-27. Immutable supplement to the actual signed Fourier dictionary approximate shift / saturation / sparse basis branch proof, 30,841B. New exact entropy potential bounds cumulative independent affine pins of this SPECIFIC acquisition mechanism. On raw allones-positive dictionary, at most O(log N) strict or low-slack main-retain pins, regardless of adaptivity. Signed conditioned charts admit a related weighted entropy charge even with coefficient cancellations. This both bounds the useful measured mechanism and explains why high raw dimension cannot be eliminated by strict shift pins alone. Not a runtime lower bound or a generic absolute-slack theorem.

## 1. Positive raw chart: exact Shannon loss per useful shift

Use physical affine chart x_v=1+<a_v,u> in F2, i.e. raw allones origin and only homogeneous retained pins so far. The actual signed normal dictionary f(a) is simply a nonnegative integer frequency, mass sum_a f(a)=N (including zero normal if present). Define probability p(a)=f(a)/N. Its Shannon entropy in bits is H(p)<=log_2 |supp(p)|<=log_2 N.

For nonzero current shift e, write normalized overlap
  M_e = sum_a min(p(a), p(a+e)).
By disjoint-pair grouping, ||f-T_e f||_1=2N(1-M_e). Hence the strict safe pin criterion ||f-T_e f||_1<2N/3 gives M_e>2/3. Anti-signed criterion s=-1 is impossible in this positive chart because ||f+T_e f||_1=2N. Retaining chi_e=+1 is a homogeneous pin and preserves allones origin and positive physical frequency. Its new dictionary is exactly the pushforward of p by quotient of the current normal space by span e: each pair {a,a+e} merges. Conditional entropy loss is
  H(p)-H(p_after) = sum_unordered_pairs (p(a)+p(a+e)) h_2(p(a)/(p(a)+p(a+e)))
                 >= 2 sum_unordered_pairs min(p(a),p(a+e)) = M_e,
with zero pairs ignored. Here binary h_2(t)>=2 min(t,1-t) by concavity and its values 0,1,0 at t=0,1/2,1. Thus every productive strict retained affine pin decreases entropy by >2/3 bits.

Even if one acquires a whole basis of qualifying shifts in a single round, the same bound counts each independent pin: choose an independent subset from the qualifying list, restrict them successively. Pushforward to any previous quotient commutes with translation by a surviving shift and contracts L1 by triangle inequality, so each projected shift retains at least its original overlap; independence ensures it is not zero. Equivalently the conditional entropies of independent bits given all other coordinates give the same chain bound. Hence across ALL adaptive rounds the TOTAL count of independent strict pins is < (3/2) H(p_initial) <= (3/2) log_2 N. A final zero-dimension or direct exact word result can of course stop earlier. Extra pins from other nonlinear proof systems are not counted by this theorem. Positive origin preservation is essential.

For the low-absolute-slack opposite-branch solver, let B be the maximum permitted sparse basis mismatch count. In this positive chart retaining chi_e=+ gives opposite branch mass L_opp=||f-T_e f||_1/2=N(1-M_e). The useful side condition is strict NO or b_opp=floor((L_opp-N/3)/2)<=B. Because N divisible by3 and actual coefficients integral, useful implies
  L_opp <= N/3+2B+1,
  M_e >= 2/3-(2B+1)/N = gamma.
For retain chi_e=-, the opposite same-sign branch mass is ||f+T_e f||_1/2=N, so its b_opp=N/3. Thus if B<N/3 (in particular B=O(log N)), such a negative retain step is not useful. Every successful side resolution either returns an actual exact word and stops, or if side exactly NO it retains the positive sign and positive chart. When gamma>0, the number of independent main-retain pins along the entire adaptive chain is at most H(p_initial)/gamma. For B=o(N) it is O(log N); the same exact sparse-basis side complexity from the mother applies. This is a statement about the main chain, not the number of arbitrary side enumeration operations. It does NOT show a useful shift exists at all, nor that the residual problem is easy.

## 2. Signed conditioned chart: aligned versus cancellation mass and a finite potential

Now permit arbitrary actual affine offsets and signed frequency f(a)=sum_{v:a_v=a}(2b_v-1), mass L=||f||_1<=N. Retain chi_e=s, opposite chi_e=-s. Group coefficients into unordered pairs {a,a+e}, writing p=f(a),q=f(a+e) (here p,q signed integers, not probability). On the retained chart their quotient coefficient is p+s q up to one harmless overall sign, on the opposite chart p-s q. The two actual mass values are
  L_ret=sum_pairs |p+s q|, L_opp=sum_pairs |p-s q|.
Call a pair aligned when p and s q have the same sign (either zero coefficient contributes no overlap), anti-aligned otherwise. Define C_+ as sum over aligned pairs 2 min(|p|,|q|), C_- analogously over anti-aligned pairs. Direct two-number identities give
  L_opp=L-C_+, L_ret=L-C_-.
In particular current mass is nonincreasing along any retain step. For useful opposite branch with absolute sparse basis slack b_opp<=B or strict NO, L_opp<=N/3+2B+1 as above. Thus C_+ >= (L-N/3-2B-1)_+ (always nonnegative).

Use unnormalized actual-coefficient potential
  Psi(f)= sum_{a:f(a)!=0} phi(|f(a)|),
  phi(w)=w log_2(N/w)+w/ln 2, phi(0)=0.
On 0<w<=N, derivative phi'(w)=log_2(N/w)>=0, so phi is nondecreasing. If two aligned magnitudes u,v merge, their contribution loses exactly
  phi(u)+phi(v)-phi(u+v)=(u+v) h_2(u/(u+v))>=2 min(u,v).
The added linear term cancels here. If anti-aligned, they cancel to magnitude |u-v|<=max(u,v), hence phi(|u-v|)<=phi(max(u,v))<=phi(u)+phi(v) because phi nonnegative and nondecreasing. Zero cases immediate. Distinct translation pairs become distinct quotient normals; any choice of representative/sign gauge doesn't change absolute magnitude. Therefore the actual signed retain step satisfies
  Psi(f)-Psi(f_ret) >= C_+ >= (L-N/3-2B-1)_+.
This is exact even when many coefficient cancellations occur. Adding the linear term was important: raw unnormalized w log(N/w) alone is not necessarily nondecreasing for w>N/e. No unverified entropy monotonicity under deletion is used.

Initially each nonzero coefficient magnitude is integer >=1 and total L<=N, so
  0<=Psi(f)<=N(log_2 N+1/ln 2).
Summing along any sequence of productive retain steps after exact resolution of their opposite branches yields the cumulative bound
  sum_steps (L_current-N/3-2B-1)_+ <= Psi(f_initial) <= N(log_2 N+1/ln 2).
For example while L_current>=N/3+delta*N with fixed delta>0 and 2B+1<=delta*N/2, each such step costs at least delta*N/2, hence at most 2(log_2 N+1/ln2)/delta such steps. This general signed bound applies after prior genuine affine pins with offsets; unlike the allones case positive shifts aren't required, and cancellation may reduce L toward the saturation threshold. Once L is within absolute 2B+1 of N/3, the mother sparse-basis solver resolves the entire current chart efficiently; intermediate relative slack alone does not imply that absolute small slack. The potential does not prove a useful shift exists, a universal number of signed pins without a margin, a low-dimensional residual, or polynomial/QP solving of every native B2 instance. It is a rigorous amortized bound on a real measured shift mechanism, not a lower bound on other affine or nonlinear target acquisition.

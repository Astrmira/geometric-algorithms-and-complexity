# Aggregate physical overflow repair: clip, exact mass adjustment, residual-aware rounding

2026-12-28. Graph with C3 orthogonal projected-body approximate product assembly and earlier residual-aware row presplitting. Replaces conservative uniform max-overflow shrink by measured aggregate actual coordinate leakage. No generic small leakage or factorization.

## 1. Exact overflow and mass adjustment

Original N×N cubic proper positive incidence, N divisible3. Suppose candidate real vector x satisfies Ax=1 exactly but may lie outside [0,1]^N. In particular sum x=N/3 by original cubic column degree. Such a vector may be assembled as uniform 1/3 plus sum of independently chosen rational homogeneous directions in verified orthogonal/local kernel subspaces; each summand in ker_R A, so assembly exactly preserves all real equations even when independently projected-box pieces cannot jointly meet original box. We do not assume such a construction generally available or low energy.

Clip each coordinate to [0,1], giving p. Actual overflow measures
  delta_i=|p_i-x_i|, Delta=sum_i delta_i, Delta2²=sum_i delta_i².
Let tau=sum p-N/3, so |tau|<=Delta (since original exact sum). Adjust p within the unit box to make exact sum N/3: if tau>0 decrease coordinates monotonically by total tau, if tau<0 increase by total -tau. Greedy saturation (rational arithmetic) possible because target mass N/3 lies in [0,N]. Obtain y in [0,1]^N with sum N/3 and ||y-p||1=|tau|; hence ||y-x||1<=Delta+|tau|.

For arbitrary real vectors define polynomial energy E(v)=sum_i v_i(1-v_i). Outside unit box it may have negative terms; no nonnegativity assumed for x. Clip each out-of-box coordinate at distance delta: its old energy is -delta-delta² (whether below0 or above1), new energy0. Thus exact E(p)=E(x)+Delta+Delta2². On box scalar energy t(1-t) is 1-Lipschitz, so mass adjustment gives
  E(y) <= E(x)+Delta+Delta2²+|tau|.
For exact A x=1 and sum x=N/3, E(x)=2N/9-||x-1/3||² even if outside box. Any independently acquired large-norm assembled h=x-1/3 therefore supplies a valid upper bound on this polynomial energy; the overflow correction explicitly accounts for negative outside values.

## 2. Actual residual-aware bound

Let e=Ay-1. Since Ax=1 and degree3 physical columns, triangle inequality gives
  ||e||1=||A(y-x)||1 <=3||y-x||1 <=3(Delta+|tau|).
In addition e_r in [-1,2] because y in box, and sum e=0 because y has exact mass and original cubic degree. Hence sum positive parts equals sum negative absolute parts, both ||e||1/2. Sharper elementary bound than e²<=2|e| is
  S2=sum e_r² <=2 sum e_+ + sum |e_-| = (3/2)||e||1.
Let Qmin=sum [e_++(e-1)_+] as in preceding mixed fixed-row-sum extreme presplitting. On e∈[0,2], (e-1)_+<=e/2, hence Qmin<= (3/2) sum e_+ = (3/4)||e||1.

Apply actual residual presplit and exact-weight pair pipage theorem to y. For row coloring b<=7 (or <=6 if actual incidence girth>6), C=3(1-1/b), resulting actual legal word has parity and all-bad defect bound
  D <= C E(y)+(1-1/b)S2+(2/b) Qmin
    <= C E(y)+(3/2)||e||1
    <= C E(x)+(C+9/2)(Delta+|tau|)+C Delta2².
In particular D<=C E(x)+(2C+9)Delta+C Delta2², with C=18/7 unconditional,5/2 highgirth. This counts actual physical readouts and residuals, no arbitrary post-clamp heuristic. Can always choose smaller exact measured residual formula or ordinary pair-pipage 3E(y)+S2 and verify actual output. All operations rational polynomial, physical output exact weight N/3 and original row defects checked.

Optional already-approximate assembly: if original x is not exactly affine, define e^0=Ax-1, and keep same clip/mass adjustment with tau from p. Then ||Ay-1||1<=||e^0||1+3(Delta+|tau|). Final e sum0 still true from exact adjusted mass. Identical proof adds (3/2)||e^0||1 to displayed bound. If original x may fail prescribed mass, |tau|<=Delta is no longer automatic, retain actual tau term explicitly; energy polynomial correction remains valid. This optional extension does not claim the radius identity absent exact original weight. Main theorem is exact affine assembly.

## 3. Coordinate interval envelope and comparison with max shrink

Suppose independently chosen homogeneous component q_j varies over a compact rational body (e.g. projection of full actual feasible box onto verified orthogonal subspace of ker A). Compute actual coordinate bounds l_{jv}<=q_j(v)<=u_{jv} by support LPs, or any verified rational outer intervals. For any assembly x=1/3+sum_j q_j, define envelopes L_v=1/3+sum_j l_{jv}, U_v=1/3+sum_j u_{jv}. Then delta_v<=eta_v=max(0,-L_v,U_v-1), so Delta<=sum eta_v, Delta2²<=sum eta_v², and |tau|<=Delta for exact homogeneous assembly. This gives target-free measurable aggregate overflow cost. Actual chosen overflow can be substantially smaller; evaluate before output.

Uniform worst-overflow rescaling is another safe option: centered h=x-1/3, worst eta=max eta_v implies alpha=1/(1+3eta) yields x'=1/3+alpha h in exact original unit box and affine space. Its radius² drops by factor alpha². When max overflow sparse, uniform rescale loses O(N eta) energy for small eta, while aggregate repair pays O(s eta+s eta²) if only s actual coordinates overflow by at most eta (plus measured original polynomial energy). This is a comparison of certified bounds, not a claim every instance realizes such sparse leakage. Use both actual candidates if useful and verify best legal output.

C3 approximate local-radius projected-body method can supply E(x) upper via orthogonal norm assembly: sum squared component norms, compare to R² for true exact target, with measured paid weak components. If its bound and aggregate overflow fit strict promised delta N, repair above produces verified legal near word below gap. Neither measured component widths, target comparator, nor small aggregate overflow is asserted generic. Near result under exact YES vs fixed-gap NO only, never unconditional exact target. No NP inclusion.

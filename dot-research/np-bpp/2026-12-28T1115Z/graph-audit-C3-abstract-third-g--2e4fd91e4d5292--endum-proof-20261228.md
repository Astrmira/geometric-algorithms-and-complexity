# Three-phase common-potential rounding on a verified forest-path source chart

Pure exact rounding addendum to C3's actual additive-DAG consecutive-ones three-phase theorem and Graph's forest-path difference-constraint backend. Extends the no-legal-trim three-phase construction to signed paths in an arbitrary supplied forest, including some nonidentity owner residuals. All premises are measured on the actual chart; no generic favorable forest, path chart, or small residual count.

## 1. True fractional source chart and verified path forms

Let an actual square cubic physical inventory have a verified additive source representation of its selected bits (possibly after the actual sign transform y=x or 1−x):

y_i(t)=b_i+c_i^T t,

with integer b,c, each i an actual material ID (repeated alias values may be expanded to actual IDs). The chart can come from C3's chosen acyclic owner definitions: such a chart need not satisfy all unchosen row equations at arbitrary t. Require the known actual fractional uniform solution x*=1/3 to occur at source values t* with each t*_j in {1/3,2/3}, and hence each actual y_i(t*) in {1/3,2/3} according to the sign transform. This is exact in C3's verified DAG setup. Retain all unchosen actual row equations for testing; none is silently assumed.

Supply a directed forest with one edge per source coordinate. Write t=∂^T p for oriented potential differences, with a root gauge zero in each tree. Integrate t* to p*, so each p*_v is an integer multiple of 1/3 (including negative multiples if edge orientations differ along root paths).

Require every actual material coefficient c_i to be verified as a signed forest path (or zero), i.e. ∂c_i=e_v−e_u or 0. The zero case implies a constant integer readout and is incompatible with the stipulated y_i(t*)∈{1/3,2/3} for an actual material; it may be retained as an explicit failed-check case. Hence under the present premises each material readout has its exact form

y_i(t)=b_i+p_v−p_u.

The proof accommodates paths traversing edges with either sign, not just a common linear sequence or nonnegative path directions.

## 2. Three common floor shifts, exact binary values and legal weight

For θ=0,1/3,2/3, round all vertex potentials by the SAME offset:

p_v(θ)=floor(p*_v+θ),      t(θ)=∂^T p(θ).

Root gauges remain zero. For any two vertices the rounded difference minus the fractional difference is the difference of two individual floor errors in (−1,0], so has absolute value strictly less than one. Every source edge has fractional difference t*_j∈{1/3,2/3}, hence its integer rounded difference belongs to {0,1}. For every actual material readout, adding its integer offset gives an integer y_i(t(θ)) at strict distance less than one from y_i(t*)∈{1/3,2/3}, again necessarily in {0,1}. Thus all three candidates give actual binary x_i via the inverse sign affine transform, without clipping any material.

For a multiple of thirds p*_v=m+r/3 with integer m and r=0,1,2 (also when negative via its floor m), the three values floor(p*_v+θ) sum to 3m+r=3p*_v. Therefore their average vector is exactly p*, and average source t is t*. Every actual readout is affine in t, and the inverse sign transform is affine, so the average of actual x(θ) is exactly uniform 1/3 on every physical material ID. Summing physical material weights gives exact average selected weight N/3. At least one of the three actual binary candidates is legal W<=N/3. Choose one of least measured actual parity defect among the legal candidates. No legal trim or overflow step is required. This is the same exact legality mechanism as interval prefix rounding, now applied to tree vertex potentials.

## 3. Integer residual path equations survive rounding exactly

All actual identity row equations in the source chart hold under every substitution by definition. For an unchosen/nonidentity actual row, suppose its residual linear equation in the source coordinates has the exact form

a^T t = c,     c∈Z.

It holds at t* because the original uniform real word satisfies every actual row. If a is verified as a signed forest path, equivalently ∂a=e_v−e_u, then p*_v−p*_u=c is an integer. For every common shift θ,

floor(p*_v+θ)−floor(p*_u+θ)=c,

since floor(z+c)=floor(z)+c for integer c. Thus the actual residual equality is preserved exactly, not merely within strict error one. If a=0, the equality holding at t* forces c=0, so it is an identity already. In particular all actual rows whose source residuals pass this measured path test remain exact under every rounding, even if not symbolic identities before rounding.

Let p_bad be the number of remaining actual physical row IDs (including all multiplicities), namely those neither identities nor integer path residuals certified by this test. Every candidate is a physical binary word and all other rows are exact count one. Hence actual wrong-row count and parity defect are each <=p_bad. The legal candidate from §2 therefore satisfies

D_legal <= p_bad,

with no trim and no dependence on source dimension alone. If p_bad=0, all three words are exact, legal automatically by cubic count equations. If p_bad is strictly below a specified fixedgap NO threshold, the actual verified legal word is valid promise-YES evidence. Large p_bad or failure of path premises is UNKNOWN rather than exact NO. Unverified arbitrary residual equations are not presumed satisfied.

## 4. Exact scope and strict alternative to consecutive ones

Consecutive-ones intervals arise when the forest is a single consistently oriented chain, and this construction then agrees with common prefix floor differences. A directed tree with a two-edge chain followed by three outgoing one-edge branches has three path supports sharing the chain pair; they cannot all be consecutive in any source permutation (the common pair must be adjacent and has only two outside adjacent slots). Thus the measured network-path criterion strictly extends this interval-support proof condition on supplied source coefficients.

The theorem is purely an exact conditional finite-dimensional rounding mechanism, and requires every actual material readout to pass the path check for the binary/no-trim conclusion; paying a nonpath MATERIAL is not silently permitted here. Paying uncertified owner ROW equations is permitted because material binary validity has already been obtained individually. The earlier separate integer difference-constraint/soft-overflow backend handles differently scoped paid materials when an all-row real chart is maintained. No universal favorable forest, generic chart recognition, bounded p_bad, or complexity inclusion is claimed.

# Joint measured mass/alphabet product optimization for an actual factor-cover atom bank

2026-12-28. C3/Graph compact addendum. Pure arithmetic/LP refinement to Graph's prior actual row/factor menu projector atom-center-radius fractional cover and weighted alphabet Markov enumeration. No new raw experiment and no unconditional favorable factor bank.

Use that theorem's verified finite target-containing actual factor menus, with nonempty scopes S_F, rational certified radii r_F>=0 for centered projected atoms, and distinct menu size s_F>=1. All these quantities are determined from the actual verified bank before optimization. Nonnegative fractional-cover weights lambda_F satisfy sum_{F containing i} lambda_F=1 for every covered actual material ID i. Include the previously verified trivial source-cover factors if needed for feasibility; if no verified cover exists return UNKNOWN. Because scopes are nonempty, every lambda_F<=1. The exact identities in the mother theorem reconstruct every true target via these weights and its own menu choices; our optimization does not change this premise.

Define the two nonnegative rational linear forms

    M(lambda)=sum_F lambda_F r_F,
    L(lambda)=sum_F lambda_F r_F ceil(log_2 s_F).

Under the mother theorem, index probabilities are lambda_F r_F/M and pairwise deterministic index seeds plus menu choice enumeration suffice. The alphabet cost bound is controlled by q L/M in bits, where q=max(1,ceil(C M^2/(delta N))) with a fixed absolute sufficient C for the desired error slack. The main product term is therefore M L/(delta N), not the worst alphabet size. We optimize that measured product within the fixed bank, rather than either linear objective alone.

First deduplicate equal vector atoms in every menu, and if a menu has a single point choose its center to be that point, radius zero. This is safe by the exact actual identity: its entire contribution to a target comes from the fixed center, independent of target choice. For every positive-radius menu left, ceil(log_2 s_F)>=1, hence L>=M. (If some uncompressed singleton radius instead remained positive, a zero-L feasible cover would itself give a known common reconstruction; preprocessing avoids this special case.)

Solve the exact rational LP minimizing M. If infeasible, the verified bank cannot provide this cover. If M_min=0, the selected cover has no genuine variable-radius contribution. Under any true target, all factors of positive weight have the fixed projected center, so the weighted centers give its exact projected target. Where the mother theorem reconstructs the full physical centered target, verify that word immediately. Where it reconstructs only a verified projected component, use the corresponding measured backfill procedure; do not claim an exact NO absent target completeness and complete backfill. In particular this zero-mass case needs no Maurey enumeration.

Otherwise M_min>0. An explicit upper bound is M_max=sum_F r_F since lambda_F<=1. Enumerate dyadic caps B_j=2^j M_min for j=0,...,J, where J is the least integer with B_J>=M_max. At each cap solve the exact rational LP

    minimize L(lambda)
    subject to the same nonnegative exact cover constraints,
               M(lambda)<=B_j.

Use the actual attained M and L of the returned rational feasible weights, verify the cover equations, and select the least product M L over all feasible outputs. These LPs are polynomial-size. Their coefficients and M_min have polynomial bit length by rational LP extreme point bounds; the ratio M_max/M_min has polynomial logarithm, so J and the bit lengths of all dyadic caps are polynomial in the actual bank encoding. There is no numeric search for an unknown target or any new nonconvex solver.

Let lambda* minimize M L over the feasible weight polytope. Such a minimum exists by compactness and continuity (all lambda between zero and one). Choose the first cap B_j>=M(lambda*); it satisfies B_j<2 M(lambda*) except equality at smallest cap, where the same weak bound holds. The cap LP's optimum has L<=L(lambda*) and M<=B_j<=2 M(lambda*). Therefore the chosen output satisfies

    M L <= 2 min_feasible M(lambda) L(lambda).

This is an exact, deterministic constant-factor optimization of the product within the supplied/verified menu bank. It is not an optimization over unenumerated factors, centers or radii, and it does not assert that a favorable bank exists.

For completeness q L/M <= C M L/(delta N)+L/M. The additive term L/M is at most max_F ceil(log_2 s_F), polynomially bounded in bits for an explicitly polynomial-sized bank/menu list. Thus the mother theorem's compressed deterministic enumeration exponent is controlled by the optimized product, plus this explicit menu-description overhead and the polynomial hash seed overhead. This yields measured polynomial or quasipolynomial time under the corresponding small product condition for constant positive gap; it does not follow from high girth or rank alone. If additional projected/private backfill is used, its cost must be included separately as in the mother theorem.

Graph owns the exact actual factor cover representation, weighted alphabet Markov argument and true-target width lower. This addendum adds only the two-linear-form dyadic cap product acquisition, exact zero-mass handling and rational complexity. No generic NP inclusion.

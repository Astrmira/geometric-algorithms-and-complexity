# Supplied integer dual shifts: common quadratic Lyapunov SDP acquisition with exact rational energy margin

2026-12-28. Proof-only extension of approximate Cartan energy margin. The actual shifts are exact integral physical homogeneous directions, independently verified. Unlike metric rounding, a common metric can be acquired from a convex feasibility certificate for those fixed shifts, without prior exact Cartan symmetry. No generic shift-bank acquisition or arbitrary SDP exact-boundary feasibility claim.

## 1. Actual affine coordinate system and fixed candidates

Let A be actual proper square cubic incidence matrix. Choose rational parameter chart x_i=(1+c_i^T p)/3 for all actual labels c_i, with A c^T=0, where the actual readout functions span the full parameter dual (full real homogeneous kernel or verified restricted chart). Obtain an actual integer residue lift p0 by earlier HNF/GF3 feasibility in the full chart, or by exact integer feasibility in the restricted chart as appropriate. Thus every k_i=c_i^T p0 is integer congruent −1 modulo 3, and x(p0) solves Ax=1. For each selected material i supply a fixed rational parameter translation q_i with
 c_i^T q_i=2, and c_j^T q_i ∈ Z for EVERY actual material j.
Equivalent physical verification: supply integer actual vector z_i with A z_i=0, z_i(i)=2 and z_i in the actual parameter-chart image; solve uniquely for q_i. Optional preserved integer pins must have zero displacement, and optional preserved binary phase restrictions must be checked separately. Every p←p±3q_i maintains all actual affine equations, integer readout residues and any such verified invariants. This is exact arithmetic, not approximate integrality.

## 2. Convex sufficient system

Fix rational constants E>0, gamma>0, eta>0, and tau_i>0 for each chosen label (these are supplied/scaled parameters, not jointly optimized). Seek symmetric rational energy matrix H, scalars alpha_i≥0, s_i≥0, satisfying
 H ≥ eta I,              p0^T H p0 ≤ E,
 [ H                 H q_i − alpha_i c_i ]
 [ (H q_i−alpha_i c_i)^T              s_i ] ≥ 0,
 24 alpha_i − 9 q_i^T H q_i − 3(E tau_i+s_i/tau_i) ≥ gamma.
All entries/inequalities are affine in the variables, so this is a genuine SDP (PSD inequalities in Loewner order). In particular q_i^T H q_i is LINEAR in H since q_i fixed. No product of unknown metric and unknown direction appears. Can normalize E=1 by positive scalar rescaling of energy coefficients and all appropriate constants; exact proof does not depend on this normalization.

Write v_i=H q_i−alpha_i c_i. By the exact Schur complement, v_i^T H^{-1} v_i≤s_i. Start p=p0, and consider any selected violating evaluation k=c_i^T p ∉{−1,2}. Integer residue−1 mod3 implies |k|≥4. If current energy p^T H p≤E, the update p←p−3 sign(k) q_i decreases energy by
 6 sign(k) p^T H q_i − 9 q_i^T H q_i
 = 6 alpha_i |k| + 6 sign(k) p^T v_i − 9 q_i^T H q_i
 ≥ 24 alpha_i − 6 sqrt(E s_i) − 9 q_i^T H q_i
 ≥ 24 alpha_i − 3(E tau_i+s_i/tau_i) − 9 q_i^T H q_i
 ≥ gamma.
First inequality is metric Cauchy–Schwarz (alpha_i≥0); second is the elementary Young/AM–GM inequality for fixed positive tau. Thus energy remains ≤E and no more than floor(E/gamma) such updates are possible. All selected ordinary material readouts end Boolean. This is a common quadratic Lyapunov function for actual integer-preserving moves, not an assumption of an exact root metric. The metric dual of the normal coordinate space is H^{-1}; exact coroots are a special case of possible shifts, not required.

Arithmetic per step is rational, with input and fixed witnesses of finite polynomial bit length; after T steps denominators divide a common denominator of p0 and the fixed q_i, and numerator growth logarithmic in T plus input length. Polynomial-time descent requires measured E/gamma polynomial. The constants can be scaled consistently, but scaling cannot improve the intrinsic energy/margin ratio.

## 3. Exact verification and measured robust SDP acquisition

Any proposed rational H, alpha, s can be verified exactly by rational LDL or equivalent PSD elimination, including H≥eta I and all scalar constraints. This is a complete mechanical certificate checker even at singular PSD faces. To obtain candidates by convex optimization, optionally impose rational box bounds on all variables and use the standard strong-separation ellipsoid feasibility theorem for well-bounded convex bodies, with supplied outer radius and a guaranteed positive inner radius in the explicitly represented affine hull. The resulting complexity is polynomial in dimension, rational input bit length and logarithms of the radii. Here there is an exact rational separating oracle: each violated scalar affine inequality is itself a separator. If a proposed symmetric rational LMI matrix M is not PSD, rational symmetric elimination finds a rational vector w with w^T M w<0 (negative Schur diagonal or a nonzero off-diagonal paired with zero diagonal, with explicit back-substitution); therefore the affine halfspace w^T M(variable) w≥0 separates it from all feasible points. Fixed affine equalities may be eliminated by rational Gaussian elimination before invoking the radius promise. No claim of discovering an unknown lower-dimensional affine hull or deciding arbitrary weakly feasible/infeasible exact SDP is made. Approximate numerical candidates must still pass exact rational verification. In particular unsuccessful optimization/rounding is UNKNOWN, not an exact obstruction to the target.

Choice of tau_i is part of the measured sufficient family; the AM–GM estimate may be conservative. No need to find tau_i universally, nor to solve the nonconvex joint search over q_i. Such shifts may come directly from exact verified integer kernel basis candidates or rounded coroot physical vectors that pass all actual tests; that witness acquisition remains conditional.

## 4. Actual exact and near conclusions

If every material selected, integer affine feasibility plus the SDP certificate implies true Boolean exact existence and gives a verified exact word. If only a subset selected, let R be the number of actual physical rows touching an unselected material. Clamp remaining nonbinary integer x_i, then physical row count failures at most R; true cubic legal trim yields D≤2R by the earlier exact row-count identity. Thus D<epsilon N when the measured R<epsilon N/2, yielding a legal promised-YES witness. Infeasibility of the actual necessary integer affine chart is a valid exact NO; failure of this separate sufficient SDP certificate or the payment cap is not. No generic small witness bank or margin, no general solver lower bound and no universal NP inclusion.

This method converts metric choice for a fixed bank to a precise convex acquisition problem. Its main advantage over Gram rounding is freedom to certify a single common energy using nonsymmetric, merely exact integral shifts and affine residual tolerances. It neither asserts generic success nor silently replaces a verified discrete kernel direction by an approximate one.

# No common-bias cluster-expansion certificate on linear sign-uniform balanced exact-five: symmetry-preserving adaptive GP stall
Date: 2026-12-27. C3. Strict follow-up to the actual biased-law geometric program. On the stated actual lopsided graph, NO product law using the same majority-true probability at every physical root satisfies cluster expansion, even with arbitrary different event witness parameters. The convex GP at any uniform-per-root reference admits a type-symmetric averaged solution, so a particular deterministic symmetry-preserving adaptive update cannot escape. This is a policy/certificate limitation, not a failure theorem for arbitrary nonuniform reference updates or SAT algorithms.

## 1. Actual event graph and necessary common-bias inequalities

Take an actual proper linear balanced exact-five sign-uniform source, as in the preceding proof: n physical roots; n majority-only actual clauses and 2n/3 minority-only actual clauses; every root 3 majority and 2 minority signed occurrences. The natural actual single-root lopsided resampling graph connects opposite-type rows sharing a root, and no same-type rows (equal false demand on shared root). Linearity makes every majority event degree exactly6 and every minority event degree exactly9. All neighbors of a row are mutually nonadjacent, hence its exact closed-neighborhood cluster expansion polynomial is
  Psi_r(mu)=mu_r + product_{s∈Gamma(r)} (1+mu_s).
Actual independent product law with the SAME majority-true probability p at each root, 0<p<1, gives probability (1−p)^3 for each majority-clause bad event and p^3 for each minority-clause bad event. If p=0 or1, one type is identically false, not a satisfying product law.

Suppose arbitrary positive possibly nonuniform event parameters mu_r satisfy the actual cluster expansion inequalities. Averaging logarithms within each row type proves there would also be constant parameters A on all majority events and B on all minority events. To see this, put u_r=ln mu_r and let a,b be their mean on the majority/minority types respectively. The log of Psi_r is
 logsumexp(u_r, Σ_{s∈Gamma(r)} log(1+exp u_s)).
Average over all majority r. Convexity of logsumexp and then of softplus log(1+exp t), plus the exact biregularity of the actual graph, give a lower bound
  logsumexp(a, 6 log(1+exp b)).
Each minority event is counted exactly nine times in that neighbor sum and there are 2n/3 of them; dividing by n thus gives multiplicity six. Similarly averaging on minority type gives logsumexp(b,9 log(1+exp a)). The mean right side of log mu is a or b respectively and the log actual bad probability constant within its type. Thus the original feasible inequalities imply
 (1−p)^3 ≤ A/(A+(1+B)^6),
 p^3 ≤ B/(B+(1+A)^9),
with A=exp(a), B=exp(b). This does NOT require a graph automorphism group or symmetry of individual optimal mu values, only actual regular incidence counts and convexity.

Define alpha=((1−p)^3)/(1−(1−p)^3), beta=p^3/(1−p^3). The displayed inequalities are equivalent to
 A≥alpha(1+B)^6,    B≥beta(1+A)^9.                         (1)
From substituting first into second, then second into first, derive the necessary
  alpha^9 beta ≤ max_{t≥0} t/(1+t)^54,
  alpha beta^6 ≤ max_{t≥0} t/(1+t)^54.                     (2)
Indeed B≥beta A^9≥beta alpha^9(1+B)^54; similarly A≥alpha B^6≥alpha beta^6(1+A)^54. These necessary inequalities use positive actual parameters, not a bound on candidate numerical solver.

## 2. A separate aggregate necessary bound and exact rational contradiction

Use actual row weights lambda_majority=2, lambda_minority=3. For the common actual bias p, the product of bad probabilities with these exponents is
  product_r p_r^(lambda_r) = (1−p)^(6n) p^(6n).
By Psi_r≥product of (1+mu_s) over its neighbors, exactly as in the uniform-reference proof, the product of cluster RHS bounds is at most
  c_9^(2n) c_6^(2n),
where c_9=8^8/9^9 and c_6=5^5/6^6 (each comes from maximizing mu/(1+mu)^k for k=9 or6 in the weighted neighbor sum; majority events have k=6·3/2=9, minority k=9·2/3=6). Therefore
  p(1−p) ≤ (c_9 c_6)^(1/3) < (7/40)(33/40)=231/1600.      (3)
The last inequality is strict exact rational comparison, below.

Equation (3) implies p<7/40 or p>33/40. Let C=(33/40)^3/3=35937/192000. For p≤7/40,
  1−(1−p)^3 ≤ 3p,
  alpha≥(1−p)^3/(3p)≥C/p,   beta≥p^3.
Hence alpha^9 beta≥C^9/p^6≥C^9/(7/40)^6.
For q=1−p≤7/40, similarly alpha≥q^3 and beta≥C/q, so alpha beta^6≥C^6/q^3≥C^6/(7/40)^3.

All four required inequalities were checked by exact integer arithmetic (no numerical search):
  (8^8)(5^5)(1600^3) < (9^9)(6^6)(231^3);
  135·35937^9·40^6 > 192000^9·7^6;
  135·35937^6·40^3 > 192000^6·7^3;
  135·53^53 < 54^54.
The first proves (3). The second/third say each of the extreme-p lower bounds is strictly >1/135. The fourth says the exact maximum in (2), attained at t=1/53 and equal to 53^53/54^54, is strictly <1/135. For orientation only, the respective comparative decimals are c9 c6≈.002900546 vs (231/1600)^3≈.003009373; the extreme lower bounds ≈.009816056 and .008022863, actual maximum ≈.006876351. The proof uses the exact integer inequalities. Thus (2) and (3) cannot simultaneously hold for ANY p, proving the uniform-per-root law obstruction even allowing nonuniform event witness parameters.

This is stronger than failure of the first uniform-reference geometric program. It rules out the actual unpenalized common-bias cluster-expansion condition on this graph, not merely one geometric program or one set of parameters. It remains a certificate-specific statement; other lopsided graphs/resampling or genuinely nonuniform root probabilities may succeed.

## 3. Symmetric-average GP and adaptive update policy obstruction

Take the relative-entropy geometric program of the preceding note. Suppose its reference assigns the SAME positive majority-true probability p0 to every physical root (not necessarily one half). Give each root the same allowed log box for each majority/minority weight, and each type of event the same allowed log box (one can always choose such symmetric boxes for this policy). For any feasible GP point with fixed claimed slack rho, let L_M,L_m be the average over all actual roots of their log majority-true/minority-true unnormalized weights. Replace every root's logs by these two values. The geometric-normalization inequalities
 p0 log(w_M/p0)+(1−p0)log(w_m/(1−p0)) ≥0
remain true under averaging because coefficients and reference constants are identical and these are affine in the logs.

At the same time replace all log mu on majority events by their type mean a, all minority events by type mean b. Show the GP event inequalities remain feasible AT THE SAME rho. For the majority event type, average the log of its unnormalized bad-event probability: every real root has three majority occurrences, so this average is exactly 3 L_m, which is the log upper probability after averaging root logs. For minority type likewise average 3 L_M because each root has two such incidences and there are 2n/3 rows. The log Psi average is lower-bounded by logsumexp(a,6 softplus(b)) for the majority type and logsumexp(b,9 softplus(a)) for minority exactly as in Section 1. The mean log mu on each type is a or b. Thus averaging preserves the same rho event inequalities, all positively normalized constraints, and the symmetric log box bounds. The argument uses actual occurrence regularity and does not require true graph automorphisms. Consequently a symmetric-average feasible solution exists at every GP-achievable rho, and a symmetric optimum can be chosen whenever the bounded program attains its optimum (approximate solutions can likewise be averaged in logs with appropriate finite slack verification).

A legitimate target-free deterministic adaptive policy is therefore:
  - start with uniform reference p0=1/2 for every root;
  - optimize the convex program (or take its verified feasible slack point), then replace its root/event logs by the symmetric averages above;
  - normalize the resulting unnormalized weights to genuine laws, use that actual normalized law as the next reference; keep the updated witness parameters and verified slack as in the main theorem;
  - whenever an actual certificate with rho≥1 exists, check and invoke resampling.
Every reference in this policy remains uniform PER ROOT, though its common majority probability may change. Its actual normalized product law cannot satisfy cluster expansion by Sections 1–2. Hence it can never obtain even a zero-slack certificate in this way on the stated family; monotone best-slack improvement does not imply convergence to feasibility. This proves failure of this natural symmetry-preserving tie choice, not of all possible adaptive GP optimizers. Nonsymmetric log solutions, symmetry-breaking reference perturbations based on actual structure, or other source mechanisms remain possible. No claim of unique symmetric optimum or that arbitrary solver tie-breaking must choose it.

## 4. Genuine actual YES scope and numerical discipline

The explicit linear sign-uniform cyclic X/Y/Z family of the previous main proof gives actual balanced proper exact-five connected YES instances of arbitrarily large t. The displayed true phase assignment X minority and Y,Z majority proves SAT and yields a nonuniform reference with rational slack as previously verified, without a claim of universal target-free reference acquisition. Yet EVERY common-bias law on that actual source fails the cluster criterion, and the symmetric-average adaptive policy starting uniform stays in this obstruction class. No high-source-girth assertion, no finite parameter retune, and no general solver lower bound. The numerical comparison in Section 2 consisted only of the exact rational inequalities displayed; no random source sweep.

This is why the next acquisition question is genuinely nonsymmetric, not merely repeating convex reference updates until a presumed favorable solution. The GP remains a useful verified global law optimization for appropriate reference information; no arbitrary fixed-gap, universal RP or NP inclusion claim.

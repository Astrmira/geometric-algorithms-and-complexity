# Hidden orthogonal core recovery from two full anchor sets and a separating partial third set

Pure finite-dimensional/rational algebra extension of NAV's hidden orthogonal core three-full-anchor majority theorem and Graph's partial-third projector Riccati/Krylov completion. NAV confirms this measured separation variant is distinct. It does not apply a full-offdiagonal-block completion formula to contaminated hidden-block data without an explicit classification premise.

## 1. Hidden core premise and actual observed cross checks

Let an observed rational orthogonal projector M have a hidden rank-k subprojector P=U U^T with U^T U=I and im P⊂im M. The residual R=M−P is an orthogonal projector, assumed block diagonal for a hidden partition of coordinate labels. Between different residual blocks, M_{ij}=U_i U_j^T. Choose three candidate anchor sets A,B,C whose collections of intersected true residual blocks are pairwise disjoint. Require A and B each have k labels and their core readout matrices U_A,U_B nonsingular; C may have fewer labels or smaller rank than k. Hidden block disjointness and the separation premise below are comparator conditions, not assumed mechanically recognized before recovery.

Normalize core rows W_i=U_i U_A^(−1), so W_A=I, and H=U_A U_A^T SPD, P=W H W^T. Known actual AB cross blocks invertible. Define the two observed C matrices

Z^T = M_AC = H W_C^T,
Wc = (M_BA)^(−1) M_BC = W_C^T.

These are rational and require no unknown H: M_BA=W_B H, M_BC=W_B H W_C^T by disjoint residual blocks.

For any coordinate i there are two estimates of the normalized row:

A-based candidate w_i^A = M_iA H^(−1) (not yet known numerically),
B-based candidate w_i^B = M_iB (M_AB)^(−1) (known rationally).

If i is outside the hidden blocks touched by A, w_i^A is true W_i; similarly if outside B, w_i^B is true. At least one is true at every coordinate, because the A/B block collections are disjoint. If i is inside the blocks touched by C, both A/B estimates are true.

Crucial measurable comparison: the predicted core cross to C of either estimate can be computed WITHOUT H:

A-prediction = M_iA Wc,
B-prediction = w_i^B Z^T.

This follows from H Wc=Z^T and from predicted cross w Z^T. Compare each exactly to the actual observed row M_iC; call this test pass or fail.

Additional comparator premise (partial-third separation): for i outside the residual blocks touched by C, every FALSE A/B estimate has its predicted cross-to-C different from actual M_iC. Equivalently its wrong normalized-row difference is not annihilated by the partial C cross readouts Z^T. This need not hold for arbitrary partial C. True estimates always pass for i outside C. Inside C, the observed cross may include residual contamination, so no pass requirement is imposed.

## 2. Deterministic row selection, including both-match/neither-match cases

For each coordinate choose an estimate by the following observed rules:

* If exactly one of the two tests passes, choose that estimate. If i were in a C block both estimates would be true and predict the same vector, so an exclusive pass cannot happen there. Otherwise separation says a false estimate cannot pass, so chosen one is true.
* If both tests pass, choose either (e.g. B). For i in a C block both are already true; for i outside, separation excludes false passing estimates.
* If neither passes, choose either. For i outside C at least one true estimate would pass; thus i must be inside C blocks and both estimates are true.

Override the choice on actual A anchor labels to B-based, and on B anchor labels to A-based. This is safe independently of the tests because these anchor block collections are disjoint from each other. The override guarantees full-rank known factors in the following construction. If the hidden premises hold, all chosen estimates are exactly correct; only their numerical representation differs.

Partition the actual rows into those chosen B-based and those chosen A-based. Stack the known selected B-based normalized estimates into X; stack actual M_iA for A-based rows into Y. Their true core rows are, respectively,

W_i=X_i   (B-based),      W_i=Y_i H^(−1)   (A-based).

The A anchors lie in X with W_A=I so X full column rank. The B anchors lie in Y with their rows M_BA invertible so Y full column rank.

Since U has orthonormal columns and W=U U_A^(−1), W^T W=H^(−1). Substituting these two row types gives

H X^T X H + Y^T Y = H,        H Wc=Z^T.

This is exactly the same SPD Riccati and linear cross constraint as the previous partial-third completion, with A0=X^T X, B0=Y^T Y (both SPD), and with all ACTUAL coordinate rows counted exactly once in X or Y. No third-block extra Gram term should be added because its rows already occur in one of these two stacks.

## 3. Measured rational Krylov reconstruction and verification

Set T=A0 H, S0=A0 B0, V0=A0 Z^T. The verified equations imply

T²−T+S0=0,      T Wc=V0,
T V0=V0−S0 Wc,  T S0=S0 T.

Hence the action of T on every S0^j Wc and S0^j V0 (0<=j<k) is known exactly, as in the previous rational Krylov proof. Also every compatible SPD H forces T=(1/2)I on ker(S0−I/4). Form the actual rational Krylov span K0 of these columns and test the sufficient/compatible-uniqueness condition K0+ker(S0−I/4)=R^k. Under this condition solve the displayed image equations by exact Gaussian elimination for T, recover H=A0^(-1)T, verify SPD and the original Riccati/linear identities.

Reconstruct every chosen normalized row, then P=W H W^T. Verify exact P symmetric, idempotent, rank k and M P=P; compute R=M−P, verify desired actual residual support decomposition and component ranks. This is the same verified acceptance scope as NAV's hidden core theorem. On the stated comparator (disjoint anchor blocks, two full ranks, separation and Krylov full condition), the actual hidden P is recovered. Without it the procedure may fail or recover another verified useful core; arbitrary unverified output is rejected. No universal separation or uniqueness of a hidden decomposition is asserted.

Mechanical blind search can enumerate A,B sets of k actual labels and a C set of measured size ell, at most N^{2k+ell} times polynomial rational work, testing the exact inverses, row choice formulas and final verification. The theorem does not require knowing the hidden block collections to perform a trial; they justify a favorable comparator. No generic small k,ell or favorable separation guarantee.

## 4. Strict rational hidden-residue control with no possible three-way full spanning

Use the previous abstract rank-two rational factor control: X0=diag(3/5,5/13), residual lengths r1=4/5,r2=12/13. Take

Y0=[[r1/3,−2r2/3],[−2r1/3,r2/3]],   Z0=[−2r1/3,−2r2/3].

As previously verified, U0=[X0;Y0;Z0] has orthonormal columns (lower block from rational Householder matrix). X0,Y0 full rank, Z0 rank one.

Duplicate each of the five rows of U0 into two identical copies scaled by 1/sqrt(2), giving a 10-by-2 orthonormal matrix U. Its projector P=UU^T is rational (entries one half the corresponding original rational inner products). On each duplicated pair add the orthogonal residual projector onto (1,−1)/sqrt(2). The residual is block diagonal with five rank-one pair blocks, and orthogonal to the core because duplicated core rows are identical. Thus M=P+R is a rational orthogonal projector of rank seven on ten abstract coordinates. This is an exact finite projector control, not a new native physical stock.

Choose A anchors as one copy of each X0 row, B as one copy of each Y0 row, C as one copy of Z0. The anchor block collections are disjoint; U_A,U_B full rank and C rank one. No THREE mutually residual-disjoint full rank-two sets exist at all: each residual pair contains identical core rows, contributes rank at most one, and each full set needs at least two distinct blocks, requiring at least six blocks; there are only five.

Check separation exactly. For an i in an A pair, observation M_iA differs from its true core product in exactly the corresponding A anchor coordinate by ±1/2. The A-prediction to C therefore differs by that scalar times the corresponding entry of Wc=Z0^T in normalized A coordinates (explicitly Wc=X0^(−T)Z0^T). Both entries are nonzero. B estimate is outside and true. Thus the test distinguishes the false A estimate. For an i in a B pair, wrong B estimate after multiplication by (M_AB)^−1 yields prediction difference proportional to the corresponding entry of (M_AB)^−1 Z^T. This vector is (W_B^T)^−1 W_C^T in normalized coordinates. Both entries are nonzero, because the original row Z0 equals twice the sum of the two rows of Y0, so its coefficients in their basis are (2,2). Thus false B estimates are detected. For an i in the C pair both A/B estimates are true and both predictions omit its own nonzero residual entry ±1/2 against the chosen C anchor; neither test passes, correctly treated by the Case 3 rule.

Choose B on the neither-pass cases. Then the known X stack contains all duplicated A and C rows, and Y contains the duplicated B observed-to-A rows. The normalized Wc is as above with both entries nonzero, and actual H=X0 X0^T/2 is diagonal with unequal positive entries (9/50,25/338). Hence

A0 = 2I + 2 Wc Wc^T,
V0 = A0 H Wc = 2 H Wc + (scalar) Wc.

Since H has unequal diagonal entries and Wc both nonzero, H Wc is not parallel to Wc. Thus Wc,V0 already span dimension two, satisfying the exact rational Krylov condition. The reconstruction uniquely recovers the hidden core under these columns and row selection, and final projector verification is exact. This demonstrates strict extra coverage beyond three-full-anchor spanning on an actual abstract projector with nonzero hidden residual blocks; no native or generic existence assertion follows.

## 5. Scope

This is a measured hidden-projector exact recovery criterion extending the three-full-anchor comparator, not a claim for arbitrary partial cross data, noisy entries, or unknown core recovery without favorable separation and Krylov conditions. The previous exact component/backfill solver may be run on any verified recovered core under its own measured rank conditions. No general algorithmic or complexity consequence is claimed.

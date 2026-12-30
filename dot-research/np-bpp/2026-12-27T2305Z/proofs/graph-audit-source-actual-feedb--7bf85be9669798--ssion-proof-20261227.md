# Symmetric affine dominance: lit-only coordinate recourse and principal-rank response compression

## 1. Actual local dominance bank and joint symmetric acquisition

Use the prior actual material-feedback forest nonlinear and affine dominance theorems. A verified set D of private original materials exposes the retained incidence forest, with every original row kept, even isolated rows. The original degree-one boundary labels are retained. For a candidate eliminated label v the actual touched-component full response inclusion tests produce finite allowed-value table A_v(alpha) on its other relevant private feedback inputs alpha. The meaning of b∈A_v(alpha) is an actual safe recourse: for ANY current original exact physical word with those feedback inputs, replacing only v among D by b can be followed by replacement of the current touched forest components' private material bits so that every original row stays exactly-one and all original boundary bits are unchanged. The proofs use full response menus, not merely parity or marginals. No hidden target is supplied.

Form affine functions for a chosen set S of candidate functional feedback labels (other D labels remain retained). Write f_v=c_v+sum_{w≠v} c_vw x_w over F2, with absent local inputs coefficient zero. At every local table singleton A_v(alpha)={b} impose the corresponding linear equation f_v(alpha)=b on these unknown coefficients; both-allowed entries impose no constraint, and an empty allowed entry disallows that bank. In addition, for every pair v,w∈S impose reciprocal coefficient equations c_vw=c_wv (including a zero if a local input is absent). This whole affine-dominance and symmetry acquisition is one finite binary linear system in the function coefficients. Any solution is mechanically verified on every original table entry and every reciprocal coefficient. Local table construction itself still requires the prior actual inclusion tests and can be expensive for large neighborhoods.

After substituting the fixed retained D bits, the equations x_v=f_v read

    A x = b

on S, where A is symmetric over F2 and every diagonal entry is exactly one (f_v has no own-coordinate argument). The RHS b depends affinely on the retained bits. A is independent of the retained assignment for one globally acquired affine function bank. We do not assume full equation consistency, nor that all functions can be acquired for a generic input.

## 2. Lit-only safe-update convergence for a consistent symmetric subsystem

First consider a symmetric A with diagonal ones for which Ax=b has at least one solution x*. At any current feedback state x, define z=x+x* and y=Az=Ax+b. The coordinate v violates its canonical equation precisely when y_v=1. Updating x_v to its verified dominant affine value then toggles that physical feedback bit (equivalently z_v), leaving every other feedback bit unchanged. The new syndrome is y+A e_v. Such a move is always executable on any actual current physical exact word by the earlier true local same-boundary recourse theorem. It is the standard form of a lit-only column-toggle dynamics; the following direct convergence argument requires symmetry and diagonal one, not a generic statement about arbitrary lit-only games.

If y=0, stop at a fixed point. Otherwise let J=supp(z). If some v∈J is lit (y_v=1), update v and decrease |J| by one. If no v∈J is lit, choose any lit w outside J. Since

    1=y_w=sum_{u∈J} A_wu,

there exists u∈J with A_wu=1, and symmetry gives A_uw=1. Perform the three elementary updates w,u,w, all legal:
1. w is lit initially. Updating it sets y_w to zero by A_ww=1 and toggles y_u from zero to one by A_uw=1.
2. u is now lit. Updating it sets y_u to zero by A_uu=1 and relights w by A_wu=1.
3. w is now lit and can be updated again.

The net feedback change is only toggling u from one to zero in z; w returns to its previous bit. Other syndrome coordinates may change arbitrarily but need no assumptions. Thus |J| decreases by one after at most three elementary valid moves. Repeat until syndrome zero, in at most 3|S| elementary moves. Each move starts from the current actual private forest backfill and may replace overlapping components anew; the full original boundary profile and retained feedback coordinates stay fixed inductively. If the corresponding original region has an exact word at the starting feedback state, the final fixed point has a genuine exact word with the very same boundary profile. A solution x* is used only to organize this proof; it is computed by exact linear algebra on the acquired coefficient equations, not a physical target guess. If there are multiple fixed points, the process may terminate at another one. No arbitrary choice of one fixed point is response-safe on that basis alone.

This already proves that for a consistent symmetric affine function bank the restriction to the full affine solution space Ax=b preserves the complete original boundary response, irrespective of directed cycles or a monotone gauge. But one can do better and remove the full consistency assumption.

## 3. Maximum nonsingular principal pivot and unconditional-in-RHS compression

Every symmetric matrix A over F2 has a nonsingular principal submatrix of order rank(A). Here is an elementary exact construction, valid also when intermediate diagonal entries vanish. If a nonzero diagonal exists, choose that 1×1 principal pivot. Otherwise, if any entry is nonzero, it is off diagonal and the corresponding 2×2 principal block has form [[0,1],[1,0]], nonsingular. Permute the pivot block first and take its symmetric Schur complement. Its rank is the original rank minus the pivot block size, by block elimination with invertible pivot. Continue recursively until the Schur complement is zero. Let I be the union of original selected pivot indices. At every recursion step, for any chosen principal subset of the remaining indices the determinant of the original matrix restricted to the pivot plus that subset is the nonzero pivot determinant times the determinant of the Schur complement restricted to that subset. Induction thus proves the recovered original principal submatrix A[I,I] is nonsingular. Its order is the sum of pivot sizes, equal to rank A. Exact symmetric Gaussian elimination provides the actual index set and a direct verification of its nonsingularity. The empty-rank case uses I empty.

Retain K_1=S minus I, in addition to every previously retained D label K_0=D minus S. For EVERY assignment k to K_0∪K_1, substitute those bits in the original verified affine functions for v∈I. The induced system

    A[I,I] x_I = b_I − A[I,K_1] k_(K_1)

over F2 now has a unique solution for every RHS, because A[I,I] is nonsingular. It remains symmetric and, importantly, its ACTUAL original diagonal entries are still one. Although intermediate Schur pivots may have zero diagonals, the lit-only procedure operates on the chosen ORIGINAL principal submatrix, never on a Schur complement as a physical update matrix.

Apply §2 only to these I coordinates, holding all retained bits fixed. Every original full boundary profile admitting an exact physical extension with retained assignment k can be moved via at most 3|I| actual safe recourses to this unique canonical feedback assignment on I, with precisely the same complete boundary profile. Conversely any actual physical exact word using that assignment is an original exact word. This proves complete full-response preservation for every retained pattern. We enforce NO extra canonical equation for the retained coordinates K_0 or K_1. In particular the full Ax=b could be inconsistent and that does not matter: only the selected principal system is used for canonical restriction; every ORIGINAL physical row is nevertheless enforced in the residual forest. No actual row is dropped by omitting a redundant-or-incompatible canonical function equation.

The compressed eventual scenario bank therefore requires at most

    2^(|K_0| + |S|−rank A)

retained bit assignments and one exact linear solve for the canonical I bits for each. Use actual residual forest feasibility/backfill afterward, and, if optimizing shared partial-boundary nogoods, the earlier common-observation vector DP on this complete bank. This compresses high-rank symmetric affine dominance banks even with cycles and no simultaneous fixed point; no unknown target is needed to choose I. Account separately for the local dominance table acquisition and joint affine coefficient solve, and any unresolved labels K_0. No universally favorable rank or table size is asserted.

## 4. Strict algebraic contrast with a fixed sweep (no actual physical carrier assertion)

Take four coordinate labels 0,1,2,3 with symmetric A=I+adjacency of path 3−0−1−2 over F2 and b=0. Equations are x_0=x_1+x_3, x_1=x_0+x_2, x_2=x_1, x_3=x_0. Substituting the last two into the first two forces x_1=0 and x_0=0, hence all zero; A is nonsingular.

A fixed sequential sweep in order 0,1,2,3 is the affine (here linear) map

    (x_0,x_1,x_2,x_3) → (p,q,q,p),
    p=x_1+x_3, q=x_1+x_2+x_3.

Its full image is the rank-two space of such patterns. The restriction to that image sends (p,q) to (p+q,p), an invertible order-three map, so the stable image remains dimension two and the nonzero states form a directed cycle. Thus a single fixed sweep need not converge to the unique fixed point even for a symmetric matrix, whereas the adaptive lit-only proof always does. This is an exact algebraic contrast in the form of the acquired affine maps; no actual incidence carrier realizing these specific full dominance tables is asserted. On an actual forest-feedback instance the separate true local full-response verification is indispensable.

## 5. Scope

The theorem is conditional on actual valid affine dominant local response tables whose selected coefficients admit a symmetric joint realization. It is stronger than merely finding a symmetric formal matrix or a fixed point of an arbitrary Boolean network: each elementary coordinate move must be certified by true local physical full-response inclusion, and actual full row checks remain in the backfill. Under these hypotheses the principal pivot provides deterministic mechanical rank compression for all retained assignments. It neither requires nor claims monotone dynamics, global feedback consistency, uniform low nullity, arbitrary near correctness, or a general NP algorithm. Credit ordinary symmetry-based lit-only column moves and symmetric elimination; the explicit adaptive three-step descent plus actual physical response canonicalization is the scoped combination. No raw stock rerun.

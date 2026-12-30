# Actual bounded-occurrence source Walsh barrier under arbitrary low-rank original parity pins
2026-12-27 | B4 | Pure mathematics | Method obstruction for the paid overlap and high-energy folding progress tests

The high-energy single-difference and gap-paid weighted overlap algorithms are useful after real semantic compression, but cannot be invoked unconditionally on the original bounded-occurrence source cube. In fact arbitrary polylogarithmic-rank original parity preconditioning, even with dense normals and adaptively chosen signs, cannot overcome this issue on a linear proper exact5 source. The proof uses actual physical pivot coordinates and a coefficient perturbation bound, much sharper than counting low-weight vectors of a pin span.

## 1. Raw physical variable Fourier budgets

Let a proper OR3 source on n actual physical truth bits have m counted clauses, each bit in at most d clauses. Use the actual unweighted physical defect \(D(x)\) counting false original clauses. It has Walsh coefficients \(a_u\) on normals \(u\in\mathbb F_2^n\); include zero in the support convention even if its coefficient vanishes. Every original frequency has physical Hamming weight <=3. A clause's false indicator is the product of three factors \((1\pm(-1)^{x_v})/2\); each of its eight distinct frequency subsets has coefficient magnitude 1/8. A clause incident to a particular variable contributes to exactly four coefficients containing that physical variable. Signs across different clauses may cancel; the absolute contribution only decreases upon combining equal normals. Thus for each actual physical coordinate v,
\[
 |\{u:a_u\ne0,\ u_v=1\}|\le4d,\qquad
 \sum_{u:u_v=1}|a_u|\le d/2.
\]
The same bound works for OR clauses of arity at most three (a single incident row contributes at most four such subsets and total magnitude 1/2). For unit NAE3 defect, one row has constant 1/4 and three signed pair terms of magnitude 1/4; each variable occurs in two of those pair terms, so the same bounds hold. The lower bounds in Section 4 below are for the stated linear proper OR3 source.

For any nonzero direction z in the original coordinates, choose ANY v with z_v=1. Every unordered overlap pair {u,u+z} has exactly one normal containing v. The pairs are disjoint. Consequently the raw ordered overlap satisfies \(r_A(z)\le 8d\). For weighted folding, excluding zero orbit {0,z}, the pair's weight \(\min(|a_u|,|a_{u+z}|)\) is at most the coefficient magnitude of its member containing v. The zero orbit contributes separately |a_z|, with that same coordinate v in z; it does not overlap any other pair. Thus
\[
 |a_z|+W_z\le d/2,\qquad z\ne 0.
\]
This includes zero when a_z=0; no assumption that the entire direction support is small is needed.

## 2. Pivot split after ANY bank of k original independent parity pins

Let Hx=b be a rank-k actual parity constraint bank on the original physical truth bits, of arbitrary row weights and right hand side. It is consistent because the k rows are independent on the full cube. Choose any k physical pivot columns J for which H(:,J) is invertible. Parameterize the slice by the n-k ACTUAL NONPIVOT truth bits:
\[
 x_J=H_J^{-1}(b-H_{\bar J}x_{\bar J}).
\]
Every original Walsh character supported outside J remains exactly its original normal on these free bits, with no additional sign. Characters touching J may become arbitrary free-coordinate normals with signs. Call the original nonzero coefficients supported outside J the clean coefficients; distinguish the original constant term mu as clean too. The original number of nonzero frequencies touching J is at most
\[
 B\le4dk
\]
by the coordinate count above (union bound). Their original total absolute mass is at most
\[
 T\le dk/2 .
\]
Every such coefficient is mapped linearly to one signed free-coordinate coefficient, including the constant if appropriate. After combining identical normals, write the actual restricted spectrum as a clean spectrum plus perturbation e. Then
\[
 \sum_{u\text{ free normals}}|e_u|\le T ,
\]
including the perturbation of the constant. The clean frequency set is injected into the free coordinate space (it is literally a subset of the original frequencies avoiding J); there are no clean-clean cancellations caused by the parity quotient.

This holds for the entire cumulative bank of k independent pins even if its signs and normals were chosen by an adaptive algorithm. No limit on individual pin weight is used. Original physical pivots, not a guessed semantic basis, supply this representation.

Let M be original support size including the adjoined zero, and M' the actual new size under the same convention. Removing all touched original frequency identities from the clean stock discards at most B; a clean nonzero frequency can vanish only if at least one touched coefficient maps to its free normal, and so at most B further clean frequencies can vanish. The zero is still adjoined. Therefore
\[
 M'\ge M-2B\ge M-8dk .
\]
Any actual new frequency not belonging to the clean stock must be a perturbation frequency and there are at most B such new frequencies. For every nonzero new direction z, clean-clean overlap pairs are pairs of original frequencies both avoiding J, translated by the same actual nonzero vector supported outside J. Their ordered count is at most 8d by Section 1. All remaining ordered overlap pairs involve at least one of at most B new non-clean frequencies. Each such point has at most one outgoing and one incoming mate along the fixed z, so
\[
 r_{A'}(z)\le8d+2B\le8d(k+1).
\]
In particular the new additive energy obeys
\[
 {\cal E}(A')\le (M')^2+8d(k+1)((M')^2-M')
              \le (1+8d(k+1))(M')^2.
\]
For a required high-energy ratio \({\cal E}(A')\ge(M')^3/K\), this necessitates
\[
 M'\le K(1+8d(k+1)).
\]
Hence merely adding a few arbitrary parity constraints cannot turn a linear-sized bounded-occurrence frequency set into a high-energy set with small K.

## 3. Weighted folding and exact spectral error under the same pivot split

Let the clean nonconstant coefficients on the free bits be c_u (zero if absent), and actual restricted coefficients be \(a'_u=c_u+e_u\). For a nonzero free-coordinate direction z consider all disjoint involution pairs outside {0,z}, allowing zero coefficients for missing terms. For any such pair,
\[
 \min(|c_u+e_u|,|c_{u+z}+e_{u+z}|)
 \le \min(|c_u|,|c_{u+z}|)+|e_u|+|e_{u+z}|.
\]
Summing charges each perturbation magnitude at most once because pairs are disjoint. The zero-orbit isolated term satisfies \(|a'_z|\le |c_z|+|e_z|\), disjoint from those charges. The clean spectrum still obeys the original physical-variable coefficient budget d/2, since it is a subset of actual original coefficients avoiding J. By Section 1,
\[
 |a'_z|+W'_z
 \le |c_z|+W_z^{\rm clean}+\sum_{u\ne0}|e_u|
 \le d/2+T
 \le d(k+1)/2 .
\]
This is a weighted upper bound on the strongest-sign cancellation certificate, even if the coefficient signs have utterly changed under the earlier pins. In deriving it, the possible cancellation of an entire frequency coset is handled by the perturbation L1 mass, rather than assuming the old pair identities remain untouched.

Now compare the spectral error budget before and after this entire parity bank. Let original constant mu and nonconstant absolute-mass sum L be as before. Write \(L=L_{\rm clean}+T\), where T is precisely the original absolute mass of the frequencies touching the physical pivot set J (or use its upper bound). The new constant is \(\mu'=\mu+e_0\) and the new nonconstant mass satisfies
\[
 L'\ge L_{\rm clean}-\sum_{u\ne0}|e_u| .
\]
For any nondecreasing threshold allowance r' >= r, the weighted error budgets \(E=(r-\mu+L)/2\), \(E'=(r'-\mu'+L')/2\) thus satisfy
\[
 \begin{split}
 E'&\ge E-\frac{T+|e_0|+\sum_{u\ne0}|e_u|}{2}\\
   &\ge E-T\ge E-dk/2.
 \end{split}
\]
The factors include the possible constant shift explicitly. In particular no selection of signs for a low-rank actual parity bank can markedly reduce an originally linear error budget merely by quotienting and cancellation.

These two inequalities are a useful complementary method boundary: absolute weighted overlap can increase by at most O(dk), while the allowed error budget can decrease by at most O(dk), independently of the correction cost. They therefore apply even if the correction cost of the new pin were magically zero. A stricter actual correction price does not improve the overlap certificate.

## 4. Consequences on actual linear proper exact5 source stocks

Suppose the original proper OR3 source is linear, meaning that no two different actual clauses share two physical truth variables (regardless of literal signs). This is the relevant high-source-Berge-girth scope, not a claim that high girth of an eventual native B2 compiler alone forces source linearity. Assume every variable has degree exactly five, with arbitrary signs (balanced 3/2 is a special case), so m=5n/3. Because of linearity, every one of the three pair frequencies and the triple frequency per row is distinct from the corresponding frequencies of all other rows. Each has magnitude 1/8. The constant is m/8. Thus M>=4m+1 and L>=4m/8. In fact every singleton has nonzero coefficient since a sum of five signed 1/8 terms is nonzero, so M=1+n+4m, but the conservative bound suffices. At threshold r=0,
\[
 E\ge\frac{4m/8-m/8}{2}=3m/16.
\]
Any nonnegative initial threshold gives at least the same bound.

After ANY cumulative k-rank independent parity bank, arbitrary signs, with nondecreasing allowance, we have
\[
 \begin{split}
 M'&\ge 4m+1-8dk,\\
 E'&\ge 3m/16-dk/2,\\
 r_{A'}(z)&\le 8d(k+1),\\
 |a'_z|+W'_z&\le d(k+1)/2,
 \end{split}
\]
where d=5. In particular high-energy progress with chosen cap K can only occur if
\[
 4m+1-8dk\le K(1+8d(k+1)).
\]
If the right-hand budget remains positive, the paid overlap certificate of the earlier weighted theorem at contraction eta can only occur if
\[
 d(k+1)/2\ge 2\eta(3m/16-dk/2).
\]
Equivalently, the latter requires
\[
 k\ge \frac{3\eta m/(4d)-1}{1+2\eta}.
\]
The inequalities are necessary conditions, not sufficient. For fixed positive K (as upper energy-ratio cap) and fixed positive eta, nontrivial progress from these specific tests therefore requires linear original pin rank, up to constants. For K=O(log^C n) or eta=Omega(log^{-C}n), the necessary rank is still order n divided by a polylogarithmic factor, not polylogarithmic. In particular after ANY polylogarithmic rank bank, measured M',E' remain linear and both the ordered pair counts and weighted overlaps are at most polylogarithmic. There cannot be a bootstrap from a handful of arbitrary original parity constraints into either relative shrink regime. Here the dependence on k is LINEAR, not the weaker O(k^6) obtained by counting weight-at-most-six vectors in a pin-span coset.

Even the elementary small exact terminals of those particular spectral solvers do not automatically arise. For exact5 the original singleton coefficients are nonzero. All n-k nonpivot singleton characters are clean and distinct; at most B<=4dk of them can be cancelled by touched contributions, giving actual frequency rank at least \(n-k-4dk\). Its code excess (number of nonconstant normals minus their rank) is at least
\[
 M'-1-(n-k)\ge 4m-n-(8d-1)k.
\]
Thus small frequency rank, small support, small code excess and small weighted-error enumeration terminals are all absent for k=polylog n in this stated raw source family. Another independently verified terminal could still solve the chart.

## 5. Scope and research decision

This is purely an actual source-spectrum obstruction for the stated high-energy distinct-support folding and weighted relative-overlap contraction mechanisms (and the listed trivial spectral terminals), not a hardness lower bound for SAT, B2, arbitrary Fourier-based algorithms, or all gap-paid methods. The family conditions refer to proper bounded-occurrence physical source clauses. A verified semantic chart with many genuine independent constraints may be perfectly useful: in particular a high-rank exact alias or W-only quotient can replace the original physical coordinate representation and create nontrivial frequency multiplicities. The theorem says that merely imposing polylogarithmically many original parity constraints, even fully adaptive and dense, does not supply such a transformation in this linear-source scope.

The implication for the positive direction is to seek a genuine semantic compression or many verified actual target-safe equations, and then independently measure the true chart's spectral overlap and correction costs, rather than assume generic high-additive-energy structure. No synthetic control or stock retuning is used here; all inequalities hold on every input in the stated physical source class. No separate source girth amplification, solver lower bound, or NP inclusion claim is made.

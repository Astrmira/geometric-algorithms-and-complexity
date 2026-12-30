# Full-jet quartic large-transverse directions: cubic shallow-pair localization without a key-spread loss

This isolates the remaining local projection step for the genuine secondary rank-two quartic full-first-jet branch. It does not prove its arbitrary-transverse linear net endpoint. The previous uniformly convex/concave localization has a cubic analogue: after selecting one actual extreme-key label and separately treating one fixed tail interval, every relevant shallow pair can be localized to a family of close and one-wide/one-narrow key pools of linear total membership. This removes a potential extra logarithm due to arbitrary key spread. The affine replacement of the physical radial coordinate on the resulting cubic-width pools is not established here.

## 1. Abstract lemma and genuine scope

Fix constants $c,C,E>0$ and a bounded key interval I. On a pointwise layer let $\epsilon>0$, $w=\epsilon^{1/3}$. Consider an arbitrary stock with actual scalar keys $t_i\in I$ (ties allowed) and a family of actual score witnesses satisfying
\[
           |\mathrm{score}_i-f(t_i)|\le E\epsilon,\qquad
              c\le f'''(t)\le C\quad(t\in I),
                                                        \tag{1}
\]
where $f\in C^3(I)$ may vary with the query. Actual positive scores are hits, negative scores misses (these are the true original separated decision signs). The analogous negative-sign third-derivative case reverses the key order.

Fix L≥2. Include one original maximum-key label $i_{\max}$ in the eventual net. Queries not hit by it satisfy $f(t_{\max})\le E\epsilon$. Define a **fixed tail window** of stock labels
\[
                    t_{\max}-K_1 w\le t_i\le t_{\max},
\]
with K_1 chosen sufficiently large in terms of c,C,E. Treating the heavy-trace portion in this tail by a separate net would reduce to the remaining substock outside the tail (at half the original absolute threshold). On the latter, every unhit original query still misses the *same original maximum label*, regardless of subsequent restrictions to substocks.

**Lemma.** On any restriction of m labels from outside this fixed tail, all co-hit pairs of such maximum-missing queries with at most L hits on the restriction are contained either in O_L(m) explicitly chargeable exception pairs, or in candidate pools of total membership O_L(m), where each pool is:
- one key interval of width O(w) (a close pool); or
- the union of one wide key interval of width O(w) and one narrow interval of width $O(\epsilon/\Delta^2)$, at separation $\Delta\gg w$ (a far pool).

The pools and exception pair lists are chosen using only the restriction's ordered keys, epsilon and L, not the original query. Empty bins between keys have no cost. The same actual witnesses remain separated when further restricted to any candidate pool. No assumptions on pair codegree, key precision or spread, or other projected geometry are needed.

For the full-first-jet secondary quartic graph of **T2035**, in the omitted large-transverse nearly orthogonal $b''$ regime, $b_0''$ and $b_0'''$ are independent. Thus if $\|A\|/s^2$ is sufficiently large and $|A\cdot b_0''|/\|A\|$ is sufficiently small, then $|A\cdot b_0'''|/\|A\|$ is bounded below. The normalized actual graph score $f=(n\cdot\Psi(t,b_j(t))-k)/\|A\|$ consequently has $|f'''|\ge c$ with fixed sign on a sufficiently small common interval, since the other chain-rule derivative terms are $O(s^2/\|A\|)$ and $A=n^\mathsf T\partial_q\Psi$ varies by $O(s^2)$ there. The actual off-graph score loss is $O(\epsilon)$, where $\epsilon=\rho/s^2$ and original residual $\delta\le\rho$. This is exactly (1), with the original decisions, as in T2035's derivation for second derivatives. Thus the lemma applies to that genuine remaining direction subfamily at each pointwise layer. It does not assume the analogous cubic bound when $b_0''$ and $b_0'''$ are dependent (which can occur at a secondary order-three root).

## 2. The maximum-key obstruction is a divided-difference identity

First if a hit at t has $f'(t)\ge0$ and $f''(t)\ge0$, then for all u≥t, Taylor's integral derivative bounds give
\[
          f(u)\ge -E\epsilon+(c/6)(u-t)^3 .
\]
For $u=t_{\max}$ with $u-t\ge K_1 w$ this is greater than E epsilon by the choice of K_1, contradicting that the original maximum label is an actual miss. Thus any such hit lies in the fixed tail. This argument does not depend on how the current stock is restricted and uses the actual global maximum's sign only.

Now suppose two actual hits have distinct keys $a<b$ outside that tail, and an actual miss has intermediate key t with $x=t-a\ge K_2 w$ and $y=b-t\ge K_2 w$ for a sufficiently large constant K_2. Write divided differences of f with repeated nodes in their ordinary Hermite sense. The actual scores and (1) give $f(a),f(b)\ge-E\epsilon$ and $f(t)\le E\epsilon$. Therefore
\[
      f[a,t,b]\ge-\frac{2E\epsilon}{xy}.                         \tag{2}
\]
Using $f[a,t,b,b]\ge c/6$ (third divided differences equal $f'''(\xi)/3!$ with the standard continuous repeated-node interpretation), the exact recurrence gives
\[
    f[t,b,b]=f[a,t,b]+(b-a)f[a,t,b,b]
            \ge-\frac{2E\epsilon}{xy}+\frac{c(x+y)}6 .
\]
In particular this is positive for x,y≫w. Similarly
\[
 \begin{aligned}
 f'(b)&=f[t,b]+(b-t)f[t,b,b]\\
      &\ge\frac{c y(x+y)}6-\frac{2E\epsilon}{y}
                               -\frac{2E\epsilon}{x}>0,\\
 \tfrac12 f''(b)&=f[b,b,b]
                 =f[t,b,b]+(b-t)f[t,b,b,b]>0 .
 \end{aligned}                                                    \tag{3}
\]
Each strict inequality follows by taking K_2 sufficiently large, since both gaps are at least K_2 epsilon^(1/3). The exact recurrence for the final line uses $f[t,b,b,b]\ge c/6$. Thus b would be a growing hit outside the fixed tail, a contradiction.

We obtain: for any co-hit pair outside that tail, **every retained label in the closed intermediate key interval $[a+K_2w,b-K_2w]$ is an actual hit**, if that interval is nonempty. If its endpoints coincide, the same proof (with both gaps positive) applies to a hypothetical miss there. Equal-key pairs are treated as close and require no divided differences.

## 3. Bounded rank separation independent of occupied key gaps

Partition the scalar key axis into fixed half-open bins of width w. Ignore empty bins and order the occupied ones. If two shallow co-hit labels outside the fixed tail belong to different bins, all occupied bins between them except a fixed O(1) number within K_2 w of either endpoint lie entirely in the forced-hit interval of §2. Each such occupied bin contributes at least one hit to the actual restriction. Hence endpoint bin ranks differ by at most L+O(1), also when the endpoints are metrically close enough that the middle forced interval is empty. In particular the **fixed candidate-bin graph** of all such near rank pairs has maximum degree O_L(1), not merely bounded average degree. The sum of label populations counted over these bin pairs and the within-bin pools is O_L(m). Arbitrarily large empty gaps or arbitrarily small occupied spacing do not alter this bound.

For two candidate bins whose physical combined span is O(w), their union is a close pool. It remains to narrow one endpoint of the far bin pairs. This next step uses both lower and upper third derivative bounds.

## 4. Far bins: one small population or one large derivative

Let actual co-hit keys a<b lie in a far candidate-bin pair, separated by $\Delta=b-a\gg w$. Fix the far constant sufficiently large once and for all (bin gap and Delta differ only by O(w)). Each original bin has diameter ≤w.

If $|f''(a)|>4C\Delta$ or $|f''(b)|>4C\Delta$, then $f''$ has the same sign and magnitude comparable to that large endpoint magnitude throughout $[a,b]$ and both bins by its derivative bound C. Consequently $|f'(b)-f'(a)|$ is at least c times that magnitude times Delta. One of the two actual endpoint derivatives is at least half that lower bound. Its sign and a fixed fraction of its magnitude persist throughout its own whole fixed bin, since the derivative change on width w is only $O(|f''_{\rm large}|w)$. In particular that derivative has magnitude $\gtrsim\Delta^2$ there.

Otherwise both end second derivatives are O(Delta), and the same holds throughout the interval and both bins. If either actual endpoint has $|f'|\ge c_0\Delta^2$ for sufficiently small fixed $c_0>0$, its sign and magnitude $\gtrsim\Delta^2$ persist throughout its bin by the O(Delta) second derivative bound and w≪Delta.

Only the case of both endpoint first derivatives of magnitude less than $c_0\Delta^2$ remains. Since $(f')''=f'''\ge c$, strong convexity of $f'$ gives
\[
        f'(u)\le c_0\Delta^2-\frac c2(u-a)(b-u)
                                      \quad(a\le u\le b).
\]
Integrating,
\[
     f(b)-f(a)\le (c_0-c/12)\Delta^3\le-c\Delta^3/24
\]
on choosing $c_0=c/24$. The actual hit at b implies $f(a)\ge c\Delta^3/24-E\epsilon$. Throughout the entire bin containing a the variation is $O(\Delta^2 w+\Delta w^2)$, by the first derivative bound at a and the second derivative bound on its bin. For sufficiently far Delta/w this is much smaller than $\Delta^3$. Hence throughout that bin $f>E\epsilon$ and *every actual label in it is a hit*. This bin has population at most L in the actual restriction. Its pairs against the other bin can therefore be explicitly enumerated at O_L of the combined population. Whether a bin has population ≤L is query-independent, so enumerate all such candidate-bin pairs directly.

Thus for a remaining far pair with both populations >L, some endpoint lies in a whole bin where $|f'|\ge c_3\Delta^2$ with constant sign.

## 5. Narrow strips and bounded total membership

For a fixed bin where $f'\ge d>0$ throughout, an actual hit at t forces every bin label whose key is at least $t+K_3\epsilon/d$ to be an actual hit, by monotonic derivative growth and (1) for sufficiently large K_3. Apart from its last L labels in order, all shallow hits must therefore lie in a **fixed final strip** of that width ending at the actual $(L+1)$-st key from the end. For $f'\le-d$ use the first L labels and fixed initial strip. Tied keys exactly at the rank boundary stay in the strip (only the L particular exception labels are enumerated). The lower derivative bound from §4 is in terms of the fixed *bin gap* up to a universal constant, so for each far candidate-bin pair we can set $d=c_4(\text{bin gap})^2$ independent of the actual query.

Enumerate at most first/last L exceptions of each bin against all labels in its paired bin, costing O_L of the two bin populations. For the remaining pairs use four fixed candidate pool unions: choose the narrow endpoint bin and its strip sign. Each union consists of the other entire wide bin of width w and the corresponding narrow end strip of width O(epsilon/Delta²). Their memberships sum to O_L of the two bin populations. Summing over the bounded-degree candidate-bin graph of §3 proves the lemma.

## 6. What is still needed for a uniform physical net theorem

If an actual hereditary shallow-pair count O_L(m_pool poly(2+rho/gamma)) could be obtained on each of these close and far pools for the full-first-jet physical graph, the main paired-projection shallow packing argument, together with the separate fixed tail net, would immediately give pointwise $O(R\ln(2+\rho/\gamma))$ and hence the bare mean linear endpoint for this large-transverse quartic subfamily. The new lemma proves all combinatorial localization and rank-window membership needed for such a projection proof, with no bit-spread dependence.

It does **not** establish that projection bound. The close width is now $w=\epsilon^{1/3}$, not the earlier quadratic scale $\sqrt{\epsilon}$; the physical radial height's Lipschitz variation after only first-order affine Taylor removal on the actual affine key box can be as large as $s^2 w^2\gg\rho=s^2 w^3$. Even with three actual primary keys and independent second/third graph jets, a bound on radial approximation values alone is insufficient for a common affine interpolation over a pair of fine boxes. In the far case a natural common radial map matches graph value, first and second derivatives at the wide anchor and value at the narrow one; independent b''/b''' make that parameter solve possible with gradient correction O(s²), but preserving the actual separated signs on paired subboxes at the required O(rho) metric scale still needs proof.

This note therefore freezes a genuine structural reduction of the remaining transverse quartic branch, not a completed net bound. The one-small-curvature-coordinate direction family is already closed independently by **c2_fulljet_single_curvature_derivative_chord_endpoint**. The intermediate large directions beyond it, and further secondary rank-one/full-jet degenerations, remain separate.

## Exact replay

The independent rational replay checks 73 strict actual queries, 2,836 original perturbed signs, 1,301 exact repeated-node divided-difference and growing-right endpoint identities on actual hit/miss triples, 170 forced-right maximum-label decisions, 233 occupied-bin rank checks on actual shallow co-hit pairs in  arbitrary restrictions, and 22 far pair cases (18 low-population bins; four persistent derivative checks, including two actual narrow rank strips and two exception labels). It includes 40 repeated/tied keys, key-bin widths 2^-26 and 2^-50, actual nonzero quartic perturbations of cubic key polynomials, very large empty gaps and deterministic key ties. The sign-negative version follows by exact key reflection as in the statement. These are exact tests of the combinatorial mechanism, not the still missing physical cubic-window radial interpolation.

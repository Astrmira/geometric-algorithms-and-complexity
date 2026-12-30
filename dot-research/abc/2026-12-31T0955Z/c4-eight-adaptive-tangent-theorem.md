# C4: exact rational adaptive tangent separation of the angular distortion envelope

This augments, without changing, the previously audited physical angular inequalities used in the seven- and eight-point two-metric charts. It is an exact cut generator, not by itself a higher global contrast result.

## Envelope and support
For an orientation-preserving linear map of singular-value ratio at most \(G>1\), an arc of projective angle length \(\pi u\), \(0\le u\le1\), has image length at most \(\pi f_G(u)\), where
\[
f_G(u)=\frac{2}{\pi}\arctan\left(G\tan\frac{\pi u}{2}\right).
\]
The endpoints are defined by continuity. In singular-vector coordinates the derivative of projective angle is \(1/(G^{-1}\cos^2 t+G\sin^2 t)\) up to interchanging axes, symmetric decreasing away from its maximum on the projective circle. Among intervals of fixed length its integral is maximal when centered at that maximum (layer-cake comparison with centered interval level sets). Integration gives the stated envelope. A smaller singular-value ratio gives a smaller envelope.

The derivative \(f'_G(u)=G/(\cos^2(\pi u/2)+G^2\sin^2(\pi u/2))\) strictly decreases in \(0<u<1\), so all tangents are global upper supports. For any rational \(s\in(1/G,G)\), let \(t^2=(G-s)/(G(sG-1))\). The exact tangent intercept is
\[
z_*=\frac2\pi\big(\arctan(Gt)-s\arctan t\big)\ge0.
\]
Choose the rational square-root bracket \(t_-\le t<t_+\) with denominator \(10^{11}\); independently bound arctangents by the alternating exact series and quadrant reductions from the pinned original \`tangent_rows\`. With rational \(\pi_-\le\pi\), the upper enclosure
\[
z_0=2(\operatorname{atan}_{+}(Gt_+)-s\operatorname{atan}_{-}(t_-))/\pi_-
\]
is valid, because its numerator is nonnegative and bounds the true nonnegative numerator. Rounding \(z_0\) upward to step \(10^{-7}\) gives rational \(z\ge z_*\). Every physical arc pair therefore obeys \(v-su-z\le0\).

This is the same analytic envelope and exact construction as the original pinned fixed-grid tangent_rows, except that a selected slope can be any rational strictly inside the full derivative interval, and intercept rounding is finer. The old base rows and other assumptions are unchanged.

## Adaptive single-child proof node
Build the finite permitted arc-pair bank from the original chart's crossing-phase arc constraints and all direction pairs ordered by the original shared-endpoint transitive relation. For ordinary angular pairs use either the direct ordered arc or its complement, both directions between the middle and endpoint frames (condition upper \(r_0\)) and between the two endpoints (condition upper \(G\)). For crossing-phase arcs use exactly the same \(U\le f_G(V)\) relation already justified in the old pinned chart proof; no new unproved arc identity is assumed.

If an approximate LP solution violates an envelope, choose a rational admissible nearby tangent slope and rigorously upper-rounded intercept. The branch stores only the pair-bank index and rational slope/intercept, adding one or several such physical inequalities to a single child. The checker reconstructs the bank from the pinned orientation chart and verifies the precise tangent construction before adding integer-normalized rows. Since these inequalities hold in every physical configuration of the chart, the sole child is exhaustive. The LP's floating-point value is never used as proof.

The accompanying independent exact interval control uses six contrast values including G=50, 54 rational slopes including near both derivative endpoints, 594 verified inequalities, of which 165 are at rational near-extremizing square-root bracket points. It uses a separate 28-term arctangent interval implementation and outward rational pi enclosure. No numerical optimum or general contrast exclusion is asserted by the finite control.

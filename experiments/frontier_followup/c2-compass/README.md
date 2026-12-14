# All-integer balls, including the radii themselves

For the binary table of depth k one can use **integer data, integer
centres and integer radii** with maximum bit length
$(5/9+o(1))k^2$. This is an unrestricted upper bound on physical
integer positions and radii, sharp to leading order under the
rotated parabolic restriction of [c2-turn](../c2-turn/README.md).
It does not improve its squared-radius bound or settle the general
lower bound. The issue is that rational Pythagorean parameters
separately short for each vertical label need not have a short
**common** denominator. We supply one with subquadratic bit cost.

## A common divisor mesh

There exists a positive integer B of $o(k^2)$ bits such that the
rational numbers v in $[1,2]$ with both $Bv$ and $B/v$ integral
form a $2^{-3k+2}$-net there.

Fix any $0<\epsilon<1$, let $N=2^{\lceil\epsilon k\rceil}$, and choose
$32k$ independent uniform integers $m_i\in[N,2N)$. Consider the
uniform distribution on the logs base 2 of all subset products,
taken modulo one (count subsets with multiplicity). At every
nonzero integer frequency $t\le 2^{7k}$ in absolute value the
expected squared Fourier coefficient is at most $(3/5)^{32k}$
for large k. Indeed each independent factor contributes
$(1+\Re\mathbb E e^{2\pi i t\log_2 m_i})/2$.

Here are elementary details of the uniform cancellation needed.
By conjugation take t positive. Up to $N^{1/2}$, Riemann summation
after factoring the phase at N has error $O(t/N)$ and the integral
on $[1,2]$ is $1/(1+2\pi i t/\log 2)$, of modulus below $0.12$.
For larger t put $b=\log_N t$ and $j=\lceil b+1/4\rceil$, bounded
in terms of $\epsilon$. When $j=1$, the phase $t\log_2 x$ has
monotone derivative of magnitude comparable to $N^{b-1}$,
between constant multiples of $N^{-1/2}$ and $N^{-1/4}$.
For $j\ge2$ put
$$
 H=\lfloor\min(N^{1/2},N^{(j-1/8-b)/(j-1)})\rfloor.
$$
Apply $j-1$ successive positive differences with increments between
$H N^{-1/(16j)}$ and H. The derivative of the resulting phase is
the iterated integral of the original j-th derivative, hence
monotone, of constant sign, and comparable in magnitude to
$N^{b-j}\prod h_i$. This is between constant multiples of
$N^{-13/16}$ and $N^{-1/8}$: without the cap the exponent before
increment losses is $-1/8$, with the cap it exceeds
$-5/4+(j-1)/2\ge-3/4$. Constants may depend on $\epsilon$.

A monotone phase derivative of constant sign and magnitude between
$\eta$ and $1/2$ gives a sum of size $O(1/\eta)$: telescope the
successive exponential differences after dividing by
$e^{2\pi i\Delta f}-1$, whose reciprocal has size and total
variation $O(1/\eta)$ by the cotangent identity. Thus these final
sums are $o(N)$. This transfers to the original sum: for a sequence
bounded by one supported on a length-N interval, averaging H
translates and applying Cauchy-Schwarz gives
$$
 |\textstyle\sum z_n/N|^2\le 2/H+
 (4/H)\sum_{h=1}^H |\textstyle\sum z_{n+h}\overline z_n/N|.
$$
Here H diverges polynomially, and the discarded increments are
$o(H)$ at each of the boundedly many steps. This proves the claim
uniformly for fixed $\epsilon$.

The expected sum of absolute nonconstant Fourier coefficients through
$2^{7k}$ is therefore at most $2^{7k+1}(3/5)^{16k}=o(1)$.
Choose a list making this below $1/2$. Convolution with the Fejér
kernel $|\sum_{a=0}^{Q-1}e^{2\pi i ax}|^2/Q$, $Q=2^{7k}$, is
everywhere at least $1/2$. Outside circular distance $2^{-3k}$ the
kernel is at most $2^{6k}/(4Q)$, so the subset logs are that dense.
Normalize each subset product by dividing by the largest power of
two not exceeding it; include 1 and 2 at the endpoints. Exponentiating
gives the stated mesh. With $B=2^{32k(1+\log_2 N)+1}\prod_i m_i$
both divisibilities hold and the bit cost is $O(\epsilon k^2+k)$
with absolute constants. Since this works eventually for each
fixed $\epsilon$, the minimum cost is $o(k^2)$. Existence is not
an efficiency claim: increasing B and checking its divisors and
the mesh gaps is a finite search.

## Integer rotation and signs

Use the Pythagorean variant of the
[height construction](../c2-sharp-height/README.md), with its
$M=2k2^k$, $P=k^2/3+O(k\log k)$, $R=2^P$.
Construct the rows using the original Pythagorean vertical labels,
but for **queries alone** replace each parameter $v=(6+T^0)/4$
by its mesh approximation u and use $T'=u-1/u$. Then
$|T'-T|\le 8\cdot 2^{-3k}$, so eventually all labels remain
in $[1,2]$. This changes the normalized score by at most
$32\cdot2^{-3k}$, since only $-(T-\tau)^2$ changes. This is
$o(M^{-2})$, below the available margin $1/(512M^2)$: the
[original errors](../c2-sharp-height/README.md) on inside horizontal
labels add to at most
$10/(65536k4^i)+44/(1024M^2)+5/(4096M)^2$ with an extra factor
$1/k$ on the first term at the root, against
$2b\delta+\delta^2\ge 1/(256k4^i)+1/(64M^2)$ below the root
and $1/(64M^2)$ at it. Outside horizontal labels the normalized
square exceeds $m^2+4^{-i}$ and $\tau^2-m^2\le(9/16)^2 4^{-i}+4/H_0$,
$H_0=1024M^2$.

Put $h=2^{\lceil P/3\rceil}$, $s=2h^2+1$. The three integer vectors
$$
 v_1=(-1,2h^2,2h),\quad v_2=(2h^2,-1,2h),\quad
 v_3=(-2h,-2h,2h^2-1)
$$
are orthogonal of length s. Transform all positions by the matrix
of these columns multiplied by $J=2^{32}M^2 B^2$, so the similarity
factor is $S=Js$. The new centres are integral since the unscaled
coordinates are $A_s,RT',-R(T')^2/2$ and $BT'$ is integral.
The radii $SRT'(u+1/u)/2$ are integers too.

Round transformed row points in the unimodular basis
$v_1,e_2,(0,h,1)$ by rounding coefficients to nearest integers.
The displacement is at most $2s$, and at most $2/h$ orthogonal to
$v_1$: subtract $v_1/(2h^2)$ from $e_2$ and $v_1/(2h)$ from the
third vector. Dividing by S yields at most
$2^{-24}/M^2$ and $2^{-24}/(M^2 R)$ respectively since $h^3\ge R$.
Thus the [same rounding estimate](../c2-turn/README.md) changes
the normalized score by at most $47\cdot 2^{-24}/M^2$ for bounded
horizontal distance, and still guarantees a miss past three.
All signs survive. Magnitudes are $O(SR)$ as required.

The optional replay uses the exact Pythagorean values with an
unoptimized actual common denominator (no mesh estimate is
inferred numerically). It checks the integer rotation, rounding,
true integer radii and every final sign for depths one through six.

# The sharp horizontal aspect exponent for the parabolic centre grid

Use the **full** depth-$k$ binary table before parity sampling, exactly
as in note 48. For arbitrary distinct $A_s$ and distinct $T_t\in[D,2D]$,
$D>0$, take
$$
 c_{st}=(A_s,T_t/\lambda,-T_t^2/(2\lambda)),\quad
 R_{st}^2=\|c_{st}\|^2-A_s^2,\qquad \lambda>0.
$$
All row positions are free. Write $B_A=\log_2(\operatorname{diam} A/
\min_{s\ne r}|A_s-A_r|)$. The optimal leading term is
$$
 \inf B_A=(1/3+o(1))k^2.
$$
This is horizontal aspect, not maximum numerator/denominator precision
or a claim for unrestricted C2. Note 90 already gives a quadratic
order barrier with much broader parallel centres. Here the horizontal
coordinate alone pays the cost, with a sharp coefficient in this
subclass. The original note 48 has $B_A=4k^2+O(k)$.

## Lower bound: near cancellation cannot recur in the interior

For a row $(a,y,z)$ the score for membership is
$G(T)-(A-a)^2$ with $G(T)=2yT/\lambda-zT^2/\lambda-y^2-z^2$.
For each required horizontal block $I$ a matched vertical label
cuts out exactly $I$ by an open interval, so the horizontal tree
is an interval tree in increasing $A$. Similarly the vertical
blocks are intervals in increasing $T$: positive scores at positive
$T$ form an interval (when $z\le0$ this follows from the nonpositive
intercept). At any vertical block having an outside label on each
side, necessarily $z>0$ and
$$
 G(T)=K(\tau^2-(T-\tau)^2)-\lambda^2K^2(1+\tau^2),
 \quad K=z/\lambda,\quad \tau=y/z\in[D,2D].
$$
Indeed the vertex lies between those two outsiders by the comparisons.
In particular $K<4K_0$, $K_0=D^2/(\lambda^2(1+D^2))$.

Let $L_i$ be the minimum horizontal diameter of a height-$i$ node.
For $6\le i\le k-8$, take a minimizer at height $i+2$ and one
of its two interior height-$i$ grandchildren $I$. Pick an interior
depth-$i$ vertical block $J$ with its entire range and the two immediate
neighbor labels in an interval of length $d\le 6D/2^i$: sum these
enlarged spans over interior blocks, counting each elementary gap
at most three times. For row $I\times J$ we have
$G(T)\le L_{i+2}^2$ on $J$, since the horizontal interval hits $I$
but misses both adjacent neighbors inside the grandparent.

We claim $K<K_0/4$. To see this take one representative each from
the 256 depth-$(i+8)$ descendants of $J$, in increasing order
$t_1,\ldots,t_{256}$ of their numeric $T$ values. There is an
interior index $j$ with
$$
 (t_j-t_{j-1})(t_{j+1}-t_j)
 \le (t_j-t_1)(t_{256}-t_j)/100.
$$
Indeed one closed half of the full span contains at least 128
representatives. Use a shortest gap there, using its right endpoint
if in the right half (left endpoint in the left half), omitting
the gap touching the extreme. Its ratio to the corresponding
long span is at most $1/126$, the other ratio at most one.

Put $P=(t_j-t_1)(t_{256}-t_j)$. Interpolating the quadratic at the
two extremes, both positive, gives $L_{i+2}^2\ge G(t_j)>KP$.
Now use any height-$(i+8)$ horizontal node and the vertical descendant
containing $t_j$. Its row has curvature $K'<4K_0$. For this row,
the two neighboring representatives miss all horizontal labels.
Consequently the spread of $(A-a')^2$ within the new horizontal
node is strictly less than $K'P/100$, by interpolation at those
neighbors. But the node contains at least three disjoint height-$(i+2)$
nodes, so there are three labels spaced successively by at least
$L_{i+2}$ (take the left ends). The spread is at least $L_{i+2}^2$
by quadratic interpolation at the middle label. This proves the claim.

Thus at matched $T$,
$G(T)\ge K(3\tau^2/4-d^2)\ge KD^2/2$, since the vertex lies
within the enlarged span. Interpolating at the neighboring outsiders
gives $(A_s-a)^2\ge G(T)-Kd^2\ge KD^2/4$ for $s\in I$, and the
spread of those squares is at most $Kd^2$. The labels might lie on
**both** sides of the row centre, a real possibility exploited below.
However at least one whole height-$(i-1)$ child lies on a single
side, because the two child intervals are disjoint. On that child
differences of squares dominate $\sqrt K D$ times label differences,
so $L_{i-1}\le \sqrt K d^2/D$. Since $L_{i+2}\ge\sqrt{K/2}D$,
$$
 L_{i+2}/L_{i-1}\ge 4^i/(36\sqrt 2).
$$
Multiply over every third $i$ to get $B_A\ge k^2/3-O(k)$.

## Upper bound: one large gap serves three levels

Take $D=1$, $n=2^k$, $C=2048k^2$, $M=2kn$, $H=64M^2$.
Starting with $L_0=0$, put
$$
 G_i=16C\max(1,L_i)
 \begin{cases}4^{i+1}&i\equiv2\pmod3,\\1&\text{otherwise},\end{cases}
 \qquad L_{i+1}=2L_i+G_i.
$$
These $G_i$ are horizontal gaps, unrelated to the score polynomial.
For bits indexed from the least significant end let
$$
 A_s=\sum_i s_i(L_i+G_i),\qquad
 T_t=1+M^{-1}\sum_i t_i(k+i)2^i .
$$
Height-$i$ horizontal nodes have width $L_i$, with sibling gap
$G_i$, increasing in $i$. The minimum gap is $16C$; hence
$B_A=\log_2(L_k/(16C))=k^2/3+O(k\log k)$ by summing digit costs.
Choose $R=1024MC n^2\max(1,L_k)$, $\lambda=1/R$.

At level $i$, put $U=2^i,V=n/U$. The vertical block has span
$2b\le 1/U$ and distance to any outside label at least $V/M$:
the gap at bit $j$ in units $1/M$ is $2^{j+1}+k-2\ge2^j$.
Put $\tau$ at its midpoint, $\delta=V/(2M)$, and
$$
 m=H^{-1}\lfloor H\sqrt{\tau^2-(b+\delta)^2}\rfloor .
$$
Here $3/5<m\le 2$ since $b+\delta\le3/(4U)$, and rounding
the square costs at most $4/H\le\delta^2/4$.
Use row $(a,\lambda\theta^2\tau,\lambda\theta^2)$, giving score
divided by $\theta^2$
$$
 \tau^2-(T-\tau)^2-((A-a)/\theta)^2
       -\lambda^2\theta^2(1+\tau^2).
$$

* For $i=0$ or $i\not\equiv0\pmod3$, set
  $\theta=CU^2\max(1,L_i)$. Shift $a$ from a block endpoint
  **outward** by $\theta m$. At $i\equiv2$ shift toward the
  sibling, at $i\equiv1$ away from the sibling, and at zero
  toward the sibling. For a root choose either side. The gap on
  the shift side, if any, is at least $16\theta$, using
  $G_{i+1}$ in the away case. Every inside distance divided by
  $\theta$ differs from $m$ by at most $1/(CU^2)$.
  On the opposite side the gap is at least $16\theta/U^2$,
  so the normalized squared distance exceeds $m^2+1/U^2$;
  the same is true on the shift side.
* For $i>0$ divisible by three put $a$ at the midpoint of
  the gap $G_{i-1}$ **inside** the block and take
  $\theta=\lceil G_{i-1}/(2m)\rceil$. Then
  $G_{i-1}/4\le\theta\le G_{i-1}$. Each inside normalized
  distance differs from $m$ by at most
  $(2+L_{i-1})/\theta\le1/(CU^2)$. Any outside distance
  crosses an additional gap at least $16C L_i$ and again has
  normalized square larger than $m^2+1/U^2$.

Thus outside horizontal labels always miss, since
$\tau^2-m^2\le(b+\delta)^2+\delta^2/4<1/U^2$.
For inside labels the squared distance error relative to $m^2$
is at most $5/(CU^2)<\delta^2/4$. The residual
$\lambda^2\theta^2(1+\tau^2)\le5/(1024 M)^2<\delta^2/4$
in both cases. The vertical test has ideal margin at least
$\delta^2$ on either side since $|T-\tau|\le b$ or
$|T-\tau|\ge b+2\delta$. This proves all strict decisions.

Multiplication of data and centres by $2HM^2R$ clears denominators;
square the factor for squared radii. This still uses $O(k^2)$ bits.
The factor $1/3$ concerns horizontal aspect only, not the total
integer encoding. Run `python -B check.py` for exhaustive integer
sphere signs at depths 1–6 and larger aspect bit lengths (last
column is $\lfloor k^2/3\rfloor$). The construction is not an
improvement in order for unrestricted C2.

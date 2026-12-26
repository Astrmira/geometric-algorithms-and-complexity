# 1747　固定同一个位置集合，两段时钟可令平移数和总矩之比任意大

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [七步消去](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#main) · [原来的一集检验](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [有限核验](../experiments/handbook_20261223/seven_step_clock_and_moments.py) · [English proof](#english)

<a id="main"></a>

给定非空有限整数集 $D$。对记录 $X=(a,b,c,z,\delta)$，令
$$
\begin{aligned}
   E(X)&=\{z\}\cup\bigcup_{x=a,b,c}\{x+j\delta:0\le j\le6\},\\
   L(X)&=\{z,z+\delta\}\cup\{a+j\delta:j=0,2,7\}
               \cup\bigcup_{x=b,c}\{x+j\delta:j=0,2,4,7\},\\
   F(X)&=b+c+z-a+7\delta.
\end{aligned}
$$
对 $f\in 3D-D$ 写
$$
      n_D(f)=\max_{\substack{F(X)=f\\ E(X)\subset D}}
                 |\{v:L(X)-v\subset D\}|.
$$
限制 $\delta=0$ 即为 1743 的 $m_D(f)$。最大值只需试 $\delta,v\in D-D$，由 $a,a+\delta,z,z-v$ 可知。输出确在 $3D-D$ 中，因为能用 $b+6\delta,c+\delta,z,a$ 表示。

**定理。** 对 $0<\beta<2$，1746 有可用的严格表，当且仅当有 $D$ 满足
$$
                         \sum_f n_D(f)^\beta>|D|^4.                \tag{1}
$$
对每个固定 $\beta>0$，
$$
     \boxed{\displaystyle
        \sup_{D,f}\frac{n_D(f)}{m_D(f)}=\infty,\qquad
        \sup_D\frac{\sum_f n_D(f)^\beta}{\sum_f m_D(f)^\beta}=\infty.} \tag{2}
$$
第二式比较的是同一集合上两种检验的数值。它没有证明 (1) 比原检验给出的最优指数更小，分母 $\sum m_D^\beta$ 也可能远小于 $|D|^4$。

**证明 (1)。** 对表取 $r$ 次直积，将所有前段及已移的后段读数合成一个 $D$，于是 $|D|\le35K_0^r$，至少 $S_0^r$ 个输出各有 $M_0^r$ 个平移。取充分大 $r$ 即可。反向对各 $f$ 选一个极大记录。取 $r$ 份，按各份所选平移数的乘积 $m$ 对输出词分组。至多 $(r+1)^{|3D-D|}$ 组，因为乘积由频数决定。若 (1) 成立，充分大 $r$ 时有一组的词数乘 $m^\beta$ 严格大于 $|D|^{4r}$。此组 $m\ge2$，因全部输出词至多 $|D|^{4r}$ 个。取这一组就得到表。

两种最大值都允许在有限秩自由阿贝尔群中计算。有限集合可用一个整数线性形式压为一维，并保留上述全部检验。确实，只需在 $D$、其差、输出以及用这些候选生成的有限多个式子上同时单射，先用 $a,b,c,z\in D$ 及 $\delta,v\in D-D$ 列全候选即可。因此不产生额外表示或平移。

**证明 (2)。** 令 $a,b,c,z,d,v_1,\ldots,v_N$ 为自由基。取 $X=(a,b,c,z,d)$ 及
$$
               D=E(X)\ \cup\ \bigcup_{i=1}^N(L(X)-v_i).
$$
则 $|D|=22+13N$，且 $n_D(F(X))\ge N$。下面核对 $m_D(F(X))=1$，包括所有可供选择的旧分解。

看 $a,b,c,z$ 四个坐标。任一旧分解的负号项必属 $a$，正号项分别属 $b,c,z$。投影到这四个坐标后，能同时平移这四项并留在 $D$ 的向量必为零，因为四个不同基向量的集合在平移后仍是自身。再看 $v_i$ 坐标块。每项只有 $0,-v_1,\ldots,-v_N$ 这些值。输出在这一块为零，故只有以下两种情况。

* 四项全在 $E(X)$ 中。若平移后仍在前段，由 $z$ 只有一个位置知平移为零。若移到同一后段，$d$ 的系数整体增加 $s=0$ 或 $1$，这是由 $z$ 决定的。$s=0$ 时 $a$ 的原系数只能为 $0,2$，$b,c$ 只能为 $0,2,4$，给不出奇数七。$s=1$ 时 $a$ 的原系数只能为 $1,6$，$b,c$ 只能为 $1,3,6$。两正系数之和若减去负系数得到七，和须为八或十三，均不可能。
* 负项与恰一正项在同一后段，另两项在前段。投影后同时出现 $0,-v_i$，而在 $\{0,-v_1,\ldots,-v_N\}$ 内有向差 $v_i$ 只有一种实现。故平移不改变这一块。若 $z$ 在前段，仍只能平移零。若 $z$ 在后段，任何非零平移都要让 $d$ 系数改变一，但同在后段的 $a$ 槽在 $\{0,2,7\}$ 中没有这种差。

于是每种旧分解恰有零平移。由 $N$ 任意得到第一个无界比。又因 $\delta=0$ 总可用，逐点 $n_D\ge m_D$，故任取 $N\ge2$ 即有严格总矩优势。对笛卡儿幂两种最大值均逐坐标相乘，输出集也是笛卡儿幂。总矩比因此取同次幂，压回整数即得第二式。$\square$

有限核验按整数逐项匹配所有旧分解。在 $N=13$ 时有 $191$ 个位置，指定输出有 $2622$ 种有序旧分解，每种都只能平移零，新记录允许 $13$ 个平移。

<a id="english"></a>

# An unbounded gain on the same set for the two parts of the clock

For a finite nonempty set $D$ of integers, let $E(X),L(X)$ be the early and unshifted late position sets of [1746](1746_seven_extra_steps_in_the_height_from_a_change_of_planar_coordinates.md#main) for $X=(a,b,c,z,\delta)$. Write
$$
     n_D(f)=\max_{\substack{b+c+z-a+7\delta=f\\ E(X)\subset D}}
                            |\{v:L(X)-v\subset D\}|.
$$
Taking $\delta=0$ gives the old $m_D(f)$. All outputs lie in $3D-D$ by using $b+6\delta,c+\delta,z,a$. The conditions on $a,a+\delta,z,z-v$ put both $\delta,v$ in $D-D$.

**Theorem.** For $0<\beta<2$ a strict table in 1746 exists exactly when some $D$ has $\sum_f n_D(f)^\beta>|D|^4$. For every fixed $\beta>0$ both $n_D(f)/m_D(f)$ and the ratio of their summed $\beta$-powers on the same set are unbounded. This comparison leaves open whether the optimal exponent improves, since the old sum can be much smaller than $|D|^4$.

**Proof.** Take the $r$-fold product of a strict table and unite all early and translated late sets to get $|D|\le35K_0^r$. At least $S_0^r$ outputs admit at least $M_0^r$ shifts each, giving the strict moment inequality for large $r$. Conversely, for each output use a maximizing record. Group length-$r$ output words by the product $m$ of their shift counts. There are at most $(r+1)^{|3D-D|}$ groups by frequencies. Under the strict moment inequality, some group has size times $m^\beta$ exceeding $|D|^{4r}$ for large $r$. This forces $m\ge2$ and gives the required table. All finite free abelian group calculations transfer to integers. Choose an integer linear form injective on the finite list of all candidates and expressions from $a,b,c,z\in D$, $\delta,v\in D-D$, including the output and the membership tests. These lists suffice also after projection.

Let $a,b,c,z,d,v_1,\ldots,v_N$ be a free basis. Put $X=(a,b,c,z,d)$ and
$$
                    D=E(X)\cup\bigcup_i (L(X)-v_i).
$$
Then $|D|=22+13N$ and $n_D(F(X))\ge N$. In every old decomposition the negative term belongs to the $a$ slot and the positive ones to $b,c,z$ in some order. Any simultaneous translation must preserve the first four coordinates, since it translates their set of four basis vectors into itself. In the $v_i$ coordinates the choices are $0,-v_1,\ldots,-v_N$ and the signed sum must be zero.

If all terms are early, a shift staying early vanishes by the $z$ slot. A shift into a late copy must add $s=0$ or $1$ to the four $d$ coefficients, again by $z$. For $s=0$ the early $a$ coefficient must be in $\{0,2\}$ and those of $b,c$ in $\{0,2,4\}$, precluding seven. For $s=1$ these sets are $\{1,6\}$ and $\{1,3,6\}$. The sum of the two positive coefficients would have to be eight or thirteen, both impossible.

Otherwise the negative term and exactly one positive term lie in the same late copy. The remaining terms are early. The directed difference between $0$ and $-v_i$ has a unique realization, so a translation preserves the copy of each term. An early $z$ forces zero shift. A late $z$ would require a change of one in the $d$ coefficient for a nonzero shift, impossible for the late $a$ set $\{0,2,7\}$. Thus every old decomposition admits only zero and $m_D(F(X))=1$.

This gives the unbounded pointwise ratio. Since $n_D\ge m_D$ everywhere, taking $N\ge2$ gives a strict ratio of total moments. On Cartesian powers both maxima multiply coordinatewise and the output set is the corresponding Cartesian power. Taking powers and returning to integers proves the second assertion. $\square$

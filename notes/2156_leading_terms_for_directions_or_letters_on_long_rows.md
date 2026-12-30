# 2156　方向数与字母数有一方占优时的首项

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1513](1513_the_order_of_average_multiplicity_for_rows_longer_than_a_cubed_logarithm.md) · [2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) · [2155](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md) · [有限核验](../experiments/handbook_20261223/rational_prefix_jets_directions_and_letters.py)

<a id="main"></a>

<a id="s1"></a>

## 1　行长超过每个固定的对数幂

取 [2155](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md) 的有理前缀，$a$ 固定。设
$$
      \frac{\ln q}{\ln\ln(4N)}\longrightarrow\infty,\qquad
      (a+1)/q\le\beta=o(1).
$$
令
$$
 b=\ln(1/\beta),\qquad
 F=\frac1{(a+1)!}\left(\frac{\ln N}{\ln q}\right)^{a+1},
       \qquad G=\frac{\ln(N/q)}b .
$$

**结论。** 若 $\max(F,G)\to\infty$，则
$$
      (1-o(1))\max(F,G)\le\sup I/D_*\le(1+o(1))(F+G).              \tag{1}
$$
特别地，一项是另一项的小量时，上下首项相同。两项同阶时这里保留差距。

**下界。** 对发散的 $F$ 用 [2155 第二节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s2)，令 $M/q\to\infty$ 而 $\ln M\sim\ln q$，则 $d\sim\ln N/\ln q$，每层覆盖 $1-o(1)$。对发散的 $G$ 用 [第三节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s3)，$\ln K=b+O(1)$，亦得所需首项。

**先用全表。** 写 $Z=\ln(2N)$。在 [2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) 中令
$$
 t'=\lfloor q/Z^6\rfloor,\quad
 t=\min(\lfloor\sqrt q/Z^6\rfloor,\lfloor\exp(b-\sqrt b)\rfloor).
$$
取 $A\to\infty$ 足够慢，$A\le Z,\ \ln A=o(\min(\ln t,\ln t'))$，并取 $V=t/A^2,\ V'=t'/A^2$。于是 $t\beta=o(1),\ E_0=o(q)$。令 $D=\ln N/\ln q$，有
$$
 r\le(1+o(1))D+o(1),\quad
 k\le (1+o(1))\max(2D,\,\ln N/b)+o(1).
$$
这里用到 $\lceil u\rceil-1\le u$。当 $D\to\infty$，$D=o(F)$ 且 $\ln N/b=(1+o(1))G$，所以得到 (1) 的上界。若 $D$ 有界，只得到第二项分子为 $\ln N$ 的版本。

**大行的取样。** 在 $D$ 有界时，由假设有 $G\to\infty$。写 $U=N/q$，取
$$
            s=\exp\!\left(\ln U\,/\,G^{1/(2a+2)}\right),\qquad
                  n=\lceil sU\rceil .
$$
则 $\ln U\to\infty,\ b=o(\ln s),\ \ln s=o(\ln U)$，从而 $s<q$。如 [2155 第四节](2155_sharp_weighted_multiplicity_for_ordered_rational_prefixes.md#s4) 取样。保留长度至少 $\lfloor s/2\rfloor$、相合比例至多 $\beta'=2\beta+s^{-1/4}$ 的行。该节给出的失败概率为 $o(1)$，入样长度的二阶矩至多 $\nu^2+\nu$，其中 $\nu$ 是该行的期望长度。故由 Cauchy 不等式，损失的关联权期望为 $o(nI/N)$。

现在 $\ln n\sim\ln U$，$\ln(1/\beta')\sim b$，且
$$
   \ln\lfloor s/2\rfloor\gg \ln\ln(4n),\qquad
   \frac{\ln n}{\ln\lfloor s/2\rfloor}\sim G^{1/(2a+2)} .
$$
第一式左边除以右边趋于无穷，因为 $G\le\ln U$。样本上的 $F$ 是 $O(\sqrt G)$，样本上第二项等于 $(1+o(1))G$。用上一段的全表估计，取期望后得 (1)。一般序列按 $D$ 的有界或趋于无穷的子列处理。证毕。

<a id="s2"></a>

## 2　固定对数幂的行长

若 $q=Z^{\alpha+o(1)}$，$\alpha>3$ 固定，$(a+1)/q\le\beta=o(1)$，则
$$
   \frac{1-o(1)}{(a+1)!\alpha^{a+1}}
   \le \frac{\sup I/D_*}{(Z/\ln Z)^{a+1}}
   \le \frac{1+o(1)}{(a+1)!(\alpha-2)^{a+1}}.                       \tag{2}
$$
下界仍取 $\ln M\sim\ln q,\ M/q\to\infty$。上界在 [2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) 取
$$
   t=1,\quad V=2,\quad A=\ln Z,\qquad
   t'=\left\lfloor\frac{q}{Z^2(\ln Z)^3}\right\rfloor,\quad
   V'=t'/A^2.
$$
于是 $k=O(Z\ln Z)$，$r\le(1+o(1))Z/((\alpha-2)\ln Z)$，$E_0=o(q)$。代入即得 (2)。在 $a=1$ 时这和 [1513](1513_the_order_of_average_multiplicity_for_rows_longer_than_a_cubed_logarithm.md) 给出的两常数相同，允许各行不用同一个横坐标。

# 2167　同一份扣除量把固定比例的重复费用从线性降到常数以下

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2165](2165_support_locality_and_repeated_charges_for_fixed_ratios.md) · [2166](2166_deducting_integer_relations_common_to_all_scales.md) · [有限核验](../experiments/handbook_20261223/sheared_lattices_and_common_deductions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　原例

继续 [2165](2165_support_locality_and_repeated_charges_for_fixed_ratios.md#s2) 的 $3n+1$ 个站点、$d=2$、$g=16\ln c$、$z_i=\delta^i$。在 [2166](2166_deducting_integer_relations_common_to_all_scales.md#s1) 中取
$$
    w_1(V)=3\ln\sqrt{1+c^2}\ \dim(V\cap U_1),\qquad w_2=0 .
$$
$U_1$ 是前 $2n$ 站各对的 $(c,-1)$ 张成的直和。交的维数随 $V$ 单调且超模。以下结论对任意固定 $n,c$ 及充分小的正 $\delta$ 成立。

在最粗的 $h_*=\delta$，第一级须核对
$$
                   3H(V)+L_{\delta}(A_1|_V)\ge w_1(V).
$$
只需考虑 $H(V)\le n\ln\sqrt{1+c^2}$ 的有限多个子空间。若把 $y$ 的末尾 $n+1$ 项改为零后在 $V$ 上仍有非零读数，左边随 $\delta\to0$ 趋于无穷。其余情形由 $\alpha_k$ 的有理无关性知 $V$ 向前 $2n$ 站的投影落在 $U_1$。这部分的投影格是正交坐标整数格放大 $\sqrt{1+c^2}$ 后的子格，秩至少为 $\dim(V\cap U_1)$。投影的核格体积至少为一，所以仅用 $3H(V)$ 就够。第二级由 $w_2=0$ 自动成立。

<a id="s2"></a>

## 2　每轮余项

在 $r^-_{2,h_i}(Y)$ 的极小点中令第一级为 $V$。观察阵 $Y=eI_N$。由高度界只需考虑有限个不随 $\delta$ 变化的 $V$。记 $S_i$ 为零站与 $z_i,\ldots,z_n$ 对应的坐标空间。则
$$
                              V\subset W_i=U_1\oplus S_i .
$$
否则 $A_1$ 在 $V$ 的某个固定有理向量上的读数是 $\delta$ 的一个多项式，有非零项的最低次数小于 $i$。除以 $h_i=\delta^i$ 后趋于无穷，与费用上界矛盾。

保持第二级不动，把第一级扩大为 $W_i$ 来试算原费用。第二级的投影行列式只减，减半费用中原有的第一项非负，故
$$
 \begin{split}
     0\le B_{i,2}
       &\le F_{1,h_i}(W_i)/g\\
       &=\frac1{2g}\ln\left(1+\sum_{l=i}^n\delta^{2(l-i)}\right)
           \le\frac{\ln3}{2g}.
 \end{split}
$$
第一项的高度恰由 $w_1$ 扣除。若只把 [2165](2165_support_locality_and_repeated_charges_for_fixed_ratios.md#s3) 的费用换成 [2166](2166_deducting_integer_relations_common_to_all_scales.md#s1) 的形式而取 $w_1=w_2=0$，原下界仍成立。在该证明里补空间的第二级高度系数从二变成三，$3\ln\sqrt{1+c^2}+3\ln\sqrt{1+c^4}<g$ 仍然够用。故是这一次共同扣除消掉了随 $n$ 线性增长的重复费用。

这个例子还允许把零站及 $z_i$ 以外的站点直接删去。这里特意保留全部站点，用来核对同一全表上两种计费的差别。它不解决经常更换整数关系时的估计。

# 2468　一行能继续到第 k 阶的导数，至多占满 d 减 k 维

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2466](2466_reading_chord_height_powers_in_a_rotating_determinant.md) · [2467](2467_two_divisibility_tests_from_truncated_reversion.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

在 [2467](2467_two_divisibility_tests_from_truncated_reversion.md) 的位置上再要求 $v$ 在两端为零，且 $\max |v|=1$。给 $m^{o(1)}$ 份 [2466 式 (1)](2466_reading_chord_height_powers_in_a_rotating_determinant.md#s1) 的数据，误差与系数上界按 [2464 第 1 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s1) 一致。将 $P_j'$ 的系数排成 $d$ 行的矩阵，$j$ 枚举这些数据。则按递减次序的第 $d-k+1$ 个奇异值 $\doteq0$，不够的补零。

若结论不成立，可取子列使这个奇异值至少为 $1/B$。这利用了一个简单的子列选择。若一个非负量对每个固定 $c>0$ 都有无穷多项大于 $e^{-m^c}$，依次用 $c=1,1/2,1/3,\ldots$ 取项即可。取实线性组合并减去常数，得到
$$
                         n=d-k+1
$$
份数据，导数 $A_j$ 的系数向量为标准正交组。所用系数至多 $B$，$Q_0$ 同步减去常数。记对应的 [2467 式 (1)](2467_two_divisibility_tests_from_truncated_reversion.md#s1) 为
$$
    A_j(x_p)v_p\doteq B_j(x_p),\qquad
    B_j^k\doteq A_j^{k-1}C_j,\qquad A_j B_h\doteq A_h B_j .          \tag{1}
$$

<a id="s2"></a>

## 2　把无穷远也算成一个根

按次数 $d-1,d,d+k-1$ 分别齐次化 $A_j,B_j,C_j$。于是 (1) 中两项系数比较的左右次数相同，最高项很小的情况也包括在内。先讨论 $\|B_1\|_{\rm coeff}\ge 1/B$ 的子列。若没有这样的子列，则 $B_1\doteq0$，可直接到第 4 节取零仿射式。

这里用齐次二元式的一个粗估计。将非零 $f$ 分解为常因子乘以系数向量模为一的一次因子。若次数是 $m^{o(1)}$，常因子模与系数范数之比在 $[1/B,B]$ 内。上端用单位球上避开全部根半径 $1/(10+10\deg f)$ 的一点，按射影弦距离取球，球面积比例为半径平方。下端直接展开。于是乘积系数范数与各系数范数的积至多相差 $B$ 倍，也适用于这里的 $k$ 次幂。由 (1) 依次得所有 $B_j,C_j$ 的系数范数都至少为 $1/B$。

对全部根取共同的分组，重数保留。取充分小的固定 $\beta>0$，使 $2\beta$ 小于 (1) 所用的全部误差指数。若总根数为 $N$，可在 $e^{-m^{2\beta}}$ 和 $e^{-m^\beta}$ 之间选 $r_0$，使距离在 $[r_0,100(N+1)r_0]$ 的根对为空。确实该区间的对数长度可以容纳远多于 $N^2$ 个如此分开的备选档。按距离小于 $r_0$ 连通分组，每组直径至多 $Nr_0$，组间距大于 $100(N+1)r_0$。以组内任一点为中心、$3(N+1)r_0$ 为半径画圆。

每条圆周上，按单位代表求值，(1) 中各个乘积模都至少为 $r_0^{m^{o(1)}}/B$，由分解式可知。误差相对可忽略。把中心用酉变换搬到零点再用 Rouché 定理，两个相比较的乘积在圆内有相同根数。这一步对次数下降或根相撞不要求任何判别式下界。

<a id="s3"></a>

## 3　若不能配齐，所有导数就共用一份高重数因子

固定一组，记三个根数为 $a_j,b_j,c_j$，由第 2 节有
$$
        k b_j=(k-1)a_j+c_j,\qquad b_j-a_j=b_h-a_h .
$$
若 $b_1<a_1$，则对每个 $j$ 都有 $a_j\ge k$。于是所有 $A_j$ 都与含有同一份 $k$ 重一次因子的式子相差 $\doteq0$。只须把本组的 $k$ 个根都移到中心，随代表的相位调整常因子。单位一次因子的改变量是 $O(Nr_0)$，展开乘积只花 $B$。但次数 $d-1$ 的齐次二元式中这只有 $d-k$ 维，无法以这种误差容纳 $d-k+1$ 个标准正交向量。

故每一组都有 $b_1\ge a_1$。将 $B_1$ 的根逐组配给 $A_1$，余下恰好一个根。仍用上述移动，得到一次齐次式，去齐次后记作 $V(X)$，满足
$$
              B_1\doteq A_1 V,\qquad\deg V\le1,\quad
                          \|V\|_{\rm coeff}\le B .                   \tag{2}
$$
该式为实系数时直接使用，若为复系数可取实部。

<a id="s4"></a>

## 4　也要控制那些接近导数零点的位置

由 (2) 及 (1)，除至多 $d-1$ 个位置外，$v_p\doteq V(x_p)$。即使 $B_1\doteq0$，取 $V=0$ 仍然成立。在这些好位置上，对每份数据把 [2466 式 (1)](2466_reading_chord_height_powers_in_a_rotating_determinant.md#s1) 中的 $v$ 换成 $V$。按 $X$ 插值，得到模 $\lambda^{k+1}$ 的多项式近似恒等式。因 $V(X)=aX+b$ 是仿射式，可显式求逆，得到
$$
           \sum_{\nu=0}^k\lambda^\nu Q_\nu(X)
                      \doteq P\!\left(\frac{X-\lambda b}{1+\lambda a}\right)
                                               \pmod{\lambda^{k+1}} .
$$
由两端的 $v$ 为零及最大模为一，必有一个位置 $p$ 满足 $|\delta|=|v_p-V(x_p)|\ge 1/2$。否则端点间的仿射内插给出矛盾。现在回到**原来的**逐位置关系，在此点代入，得到
$$
               P\!\left(x_p+\frac{\lambda\delta}{1+\lambda a}\right)
                                 \doteq P(x_p)\pmod{\lambda^{k+1}} .
$$
换元 $\mu=\lambda\delta/(1+\lambda a)$ 的截断逆只花 $B$。故每份 $P$ 在 $x_p$ 的第 1 至 $k$ 阶 Taylor 系数都 $\doteq0$。各 $A_j$ 又都距含同一 $k$ 重根的子空间仅有这种误差，与第 3 节同样矛盾。

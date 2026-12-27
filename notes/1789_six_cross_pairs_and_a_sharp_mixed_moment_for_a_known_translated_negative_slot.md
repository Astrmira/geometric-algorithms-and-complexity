# 1789　六个交叉对控制固定移后负号槽的全部拆法

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [四个位置](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [权的选择](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [逐步固定](1752_sequential_translation_tables_with_one_position_known_at_each_step.md#main) · [核验](../experiments/handbook_20261223/six_cross_pairs_and_mixed_multiplicities.py) · [English proof](#english)

<a id="main"></a>

在任意交换群中取有限支撑的随机量 $V,X_1,X_2,X_3$，令
$$
       Y_i=X_i-V,\quad G=X_1+X_2+X_3-V,\quad
       J=H(V,X_1,X_2,X_3),\quad f=H(G),\quad d=J-f.
$$
**定理。** 有
$$
                 \boxed{\displaystyle
          f+\tfrac23d\le\tfrac14\sum_{i\ne j}H(X_i,Y_j).}             \tag{1}
$$
因此对有限的四元组集合，若每个交叉对 $(X_i,Y_j)$ 只准落入指定集合 $P_{ij}$，记输出 $g$ 的四元组重数为 $n_g$，则
$$
                \boxed{\displaystyle
                  \sum_g n_g^{2/3}\le\prod_{i\ne j}|P_{ij}|^{1/4}.}  \tag{2}
$$
指数 $2/3$ 已最大。取 $V,X_i$ 各在 $[1,N]$ 上独立变化。至少常数乘 $N$ 个输出各有 $\gtrsim N^3$ 个拆法，右边为 $O(N^3)$。在有限群上取全体四元组可有等号。

## 1　四次次模性

以下小写字母 $i,j,k$ 遍历 $1,2,3$ 的六种排列，用尖括号取平均。写
$$
 Z_k=G-X_k=X_i+Y_j=X_j+Y_i,\quad
 \begin{array}{lll}
 x=\langle H(X_i)\rangle,& z=\langle H(Z_k)\rangle,
                 & B=\langle H(X_i,Y_j)\rangle,\\
 C=\langle H(X_i,Y_j,Y_k)\rangle,& L=\langle H(Z_k,Y_k)\rangle,
                 & T=\langle H(G,X_i)\rangle.
 \end{array}
$$
以下四个差额均非负，
$$
    2B-x-C,\qquad B+L-z-C,\qquad 2C-L-J,\qquad x+z-T.                \tag{3}
$$
第一项是给定 $X_i$ 后 $Y_j,Y_k$ 的互信息平均。第二项将 $(X_i,Y_j)$ 与 $(Z_k,Y_k)$ 的共同读数 $Z_k$ 提出。第三项用 $(X_i,Y_j,Y_k)$、$(X_j,Y_i,Y_k)$，两者都给出 $(Z_k,Y_k)$，合起来能由 $X_i-Y_i$ 还原 $V$ 和全部原位。第四项用 $(X_i,Z_i)$ 与 $(G,X_i)$ 等价。

相加得 $3B\ge J+T$。又
$$
 3(T-f)=\sum_i H(X_i\mid G)\ge H(X_1,X_2,X_3\mid G)=d .
$$
所以 $3B\ge 2f+4d/3$，即 (1)。右边减左边恰为 (3) 之和的一半再加 $(3T-3f-d)/6$。按 $n_g^{2/3}$ 比例取输出，再在对应拆法中均匀抽取，(1) 左侧为 (2) 左侧的对数，得到 (2)。$\square$

## 2　回到四列和任意平移

给负号槽 $A$，写 $F=\sum X_i-A,\ D=A-V$。当 $D$ 为常数时，$H(F)=f,\ H(A)=H(V)$。对 $0\le r\le1/2$，以权 $2r$ 取 (1)，余下权取 $J\le H(V)+\sum H(Y_i)$，得
$$
 \begin{aligned}
 H(F)+(1-2r/3)d+\tfrac r2\sum_{i\ne j} I(X_i;Y_j)
   \le (1-2r)H(A)+r\sum_i H(X_i)+(1-r)\sum_i H(Y_i).                \tag{4}
 \end{aligned}
$$
区间例子说明 $d$ 前的系数也已最大。特别是 $r=1-\beta_G/3$ 时，右边正好是 1743 第 3 节取 $x=\beta_G,y=2$ 的费用（移后负号槽项为零）。因此以固定 $D$ 的附加块配合这一组权，不能产生正余量。放开 $D$ 时可以对它条件化再计差额。

具体地，允许任意有限支撑的 $(A,X_1,X_2,X_3,V)$，记 $\mathcal X=(A,X_1,X_2,X_3),\ d_0=H(\mathcal X\mid F),\ h=H(V\mid\mathcal X)$，以及
$$
    C_r=(1-2r)H(A)+2rH(D)+r\sum_i H(X_i)+(1-r)\sum_i H(Y_i).
$$
直接对 $D$ 条件化使用 (4) 得
$$
 \begin{aligned}
  C_r \ \ge\ &H(F)+h+(1-2r/3)d_0+\tfrac{2r}3 I(D;\mathcal X\mid F)
                -(1-2r)H(D\mid A)\\
   &+r\sum_i I(D;X_i)+(1-r)\sum_i I(D;Y_i)
                        +\tfrac r2\sum_{i\ne j} I(X_i;Y_j\mid D).      \tag{5}
 \end{aligned}
$$
确实 $H(F\mid D)=H(F)+h+I(D;\mathcal X\mid F)-H(D)$，而 $H(\mathcal X\mid F,D)=d_0-I(D;\mathcal X\mid F)$。这保留了 $D$ 可以与记录相关时的各项。式 (5) 中的负项不能由固定 $D$ 时的论证直接删去。

在 $r=1/2$ 时还可不作条件化。因为 $G=F+D$，有
$$
 \begin{aligned}
 J &=H(F)+d_0+h-H(D\mid X_1,X_2,X_3,V),\\
 f &=H(F)+h+I(D;\mathcal X\mid F)-H(D\mid G).
 \end{aligned}
$$
代入 (1)，即有
$$
 \begin{aligned}
 H(D)+\tfrac14\sum_{i\ne j}H(X_i,Y_j)
    \ge {}&H(F)+h+\tfrac23 d_0+\tfrac13 I(D;\mathcal X\mid F)\\
          &+\tfrac13 I(D;G)+\tfrac23 I(D;X_1,X_2,X_3,V).           \tag{6}
 \end{aligned}
$$
若允许的 $(\mathcal X,V)$ 中 $D$ 共有 $K_D$ 个值，每条记录的平移数为 $m(\mathcal X)$，按外层和内层分别取相应幂权，再均匀抽取平移，得到
$$
       \sum_f \left(\sum_{\mathcal X:F=f}m(\mathcal X)^{3/2}\right)^{2/3}
                        \le K_D\prod_{i\ne j}|P_{ij}|^{1/4}.          \tag{7}
$$
具体先按 $m^{3/2}$ 在同一输出内抽记录，输出概率正比于括号的 $2/3$ 次幂。此时 $H(F)+h+2d_0/3$ 是左边的对数。区间例子再让 $A$ 也独立取遍 $[1,N]$，中部 $\gtrsim N$ 个输出各有 $\gtrsim N^3$ 条记录、每条 $N$ 个平移，故内外幂任一单独增加均不成立。此处加强了交叉对受限时的计数，未改善任意四列表的 $13/8$ 次矩指数。交叉对模型的全部幂次范围见 [1790](1790_a_sharp_two_parameter_region_for_translations_with_six_cross_pair_bounds.md#main)。

---

<a id="english"></a>

# 1789　Six cross pairs and a sharp mixed moment for a known translated negative slot

Take finitely supported $V,X_1,X_2,X_3$ in any abelian group, with $Y_i=X_i-V$, $G=\sum_i X_i-V$, $J=H(V,X_1,X_2,X_3)$, $f=H(G)$ and $d=J-f$. Then
$$
          f+2d/3\le\tfrac14\sum_{i\ne j}H(X_i,Y_j),\qquad
          \sum_g n_g^{2/3}\le\prod_{i\ne j}|P_{ij}|^{1/4},
$$
where $P_{ij}$ are allowed cross pairs and $n_g$ counts admissible quadruples with output $g$. The exponent is sharp by independent intervals of length $N$, with $\gtrsim N$ outputs of multiplicity $\gtrsim N^3$ and right side $O(N^3)$. All quadruples in a finite group give equality.

**Proof.** Average over permutations $i,j,k$ and write $Z_k=G-X_k=X_i+Y_j=X_j+Y_i$. Denote the averages of $H(X_i),H(Z_k),H(X_i,Y_j),H(X_i,Y_j,Y_k),H(Z_k,Y_k),H(G,X_i)$ by $x,z,B,C,L,T$, respectively. The four quantities
$$
                 2B-x-C,\quad B+L-z-C,\quad 2C-L-J,\quad x+z-T
$$
are nonnegative. The first conditions on $X_i$. The second uses $Z_k$ common to $(X_i,Y_j)$ and $(Z_k,Y_k)$. The third uses $(X_i,Y_j,Y_k)$ and $(X_j,Y_i,Y_k)$ with common $(Z_k,Y_k)$, jointly recovering $V=X_i-Y_i$ and the entire input. The last uses the equivalence of $(X_i,Z_i)$ and $(G,X_i)$. Summing yields $3B\ge J+T$. Conditional subadditivity gives $3(T-f)\ge d$ since $G$ and the three original slots recover $V$. Thus $3B\ge 2f+4d/3$. For counting take $g$ with weight $n_g^{2/3}$ and a uniform quadruple in its fiber.

**Four positions.** Write $F=\sum X_i-A$, $D=A-V$. For constant $D$ we have $H(F)=f$ and $H(A)=H(V)$. Interpolate the first bound with weight $2r$ and $J\le H(V)+\sum H(Y_i)$ with weight $1-2r$, for $0\le r\le1/2$. This gives
$$
 H(F)+(1-2r/3)d+\tfrac r2\sum_{i\ne j} I(X_i;Y_j)
   \le (1-2r)H(A)+r\sum_i H(X_i)+(1-r)\sum_i H(Y_i).
$$
Independent intervals again show the coefficient of $d$ is best possible. At $r=1-\beta_G/3$ the right side equals the cost in 1743, Section 3, at $x=\beta_G,y=2$. Thus blocks with constant $D$ cannot give a strict gain at those weights.

For general $D$ let $\mathcal X=(A,X_1,X_2,X_3)$, $d_0=H(\mathcal X\mid F)$ and $h=H(V\mid\mathcal X)$. Add $2rH(D)$ to the preceding right side and denote the result by $C_r$. Conditioning on $D$ gives precisely (5) above, since $H(F\mid D)=H(F)+h+I(D;\mathcal X\mid F)-H(D)$ and $H(\mathcal X\mid F,D)=d_0-I(D;\mathcal X\mid F)$. The term $-(1-2r)H(D\mid A)$ remains.

Alternatively use the first inequality directly. Since $G=F+D$,
$$
 J=H(F)+d_0+h-H(D\mid X_1,X_2,X_3,V),\qquad
 f=H(F)+h+I(D;\mathcal X\mid F)-H(D\mid G).
$$
Substitution gives
$$
 H(D)+\tfrac14\sum_{i\ne j}H(X_i,Y_j)
 \ge H(F)+h+\tfrac23d_0+\tfrac13 I(D;\mathcal X\mid F)
              +\tfrac13 I(D;G)+\tfrac23 I(D;X_1,X_2,X_3,V).
$$
For $K_D$ allowed values of $D$ and $m(\mathcal X)$ translations per record this yields
$$
       \sum_f\left(\sum_{\mathcal X:F=f}m(\mathcal X)^{3/2}\right)^{2/3}
                       \le K_D\prod_{i\ne j}|P_{ij}|^{1/4}.
$$
Use the outer summands as output weights, $m^{3/2}$ as record weights within each output, then uniform translations. The logarithm on the left equals $H(F)+h+2d_0/3$. Allowing also $A$ to vary independently over $[1,N]$ in the interval example shows neither power can be increased separately. The unrestricted four column moment exponent $13/8$ remains unchanged. $\square$

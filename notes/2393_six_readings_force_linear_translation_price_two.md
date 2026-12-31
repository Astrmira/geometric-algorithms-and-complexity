# 2393　多项式时钟只看六个读数，线性编码的代价至少为二

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1755](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md) · [1764](1764_mixed_diagonals_and_a_universal_moment_for_polynomial_product_clocks.md) · [有限核验](../experiments/handbook_20261223/six_readings_and_the_ninth_translation_moment.py)

<a id="main"></a>

<a id="s1"></a>

## 1　一个固定的六读数问题

[1755](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md) 允许把两个多项式空间的乘积相加，首项可以经过多次抵消才出现。[1764](1764_mixed_diagonals_and_a_universal_moment_for_polynomial_product_clocks.md) 还允许多个变量。取该处的首指数 $m$，原码是
$$
               F=c-a+b+z+\delta(m).
$$
$D_1$ 的常数项是一，所以 $D_1^2 G_0$ 在 $m$ 处系数非零。选一项贡献非零的乘积，指标为 $i,m-i$。这是在固定多项式上选一次。写
$$
    A=a,\quad C=c,\quad B=b+\delta(i),\quad Z=z+\delta(m-i),\qquad
    F=C-A+B+Z .
$$
第一、二个外因子首指数均为零，乘上 $D_0$ 或 $D_1$ 仍如此。于是以下六个量都在已付费的清单里，$V$ 表示平移。
$$
          A,\ C,\ P=A-V,\ Q=C-V,\ S=B-V,\ L=Z-V .                \tag{1}
$$
这里没有要求 $B,Z$ 出现在原位清单，也无须 $i,m-i$ 出现在两份清单的交集。普通四列情形直接用 (1)。

设记录参数跑遍一个有限维线性空间，$A,C,B,Z$ 是到同一空间的线性映射。允许平移依赖记录，并带独立线性参数，即 $V=V_0+\eta$，$V_0$ 是记录的线性像，$\eta$ 跑遍固定的 $h$ 维子空间 $D$。任一线性子空间上的记录和平移联合表都能这样表示，只需对到记录的投影取一个线性截面。仿射常数也可以删去。记 $\rho$ 为像的维数。

**定理。** 在任意域上都有
$$
 \boxed{\rho(F)+2h\le
   \tfrac12\big(\rho(A)+\rho(C)+\rho(P)+\rho(Q)\big)+\rho(S)+\rho(L).}   \tag{2}
$$
右边四个组的预算若分别为 $k_A,k_C,k_B,k_Z$，只要求 $\rho(A),\rho(P)\le k_A$，$\rho(C),\rho(Q)\le k_C$，以及 $\rho(S)\le k_B,\rho(L)\le k_Z$。界中的二对只用这六个读数的模型可达，见第三节。

<a id="s2"></a>

## 2　把同一个映射放在输入端和输出端各算一次

先给出一个矩阵不等式，输入与输出维数不限。设 $M,N$ 是同型矩阵，竖排与横排的秩分别记为 $r_{\rm v},r_{\rm h}$。则
$$
        r_{\rm v}+r_{\rm h}\le \rho(M)+\rho(N)+\rho(M+N).          \tag{3}
$$
取三个输入 $x,y,z$，输出 $M(x+y),N(x+z),(M+N)x$。分别开列得右边。把第三项换成前两项的和减第三项就得到 $My+Nz$，秩为 $r_{\rm h}$。在 $y=z=0$ 上前两项还给 $r_{\rm v}$ 维。证毕。

给定 $Y_1,Y_2,U$，写 $T=Y_2-Y_1+2U$。在输入端限制到 $\ker U$，损失至多 $\rho(U)$，而 $Y_i$ 在此核上的秩是 $r_{\rm v}(Y_i,U)-\rho(U)$。在输出端模掉 $\operatorname{im}U$，同样有一个界。因此
$$
 \rho(T)\le\sum_i r_{\rm v}(Y_i,U)-\rho(U),\qquad
 \rho(T)\le\sum_i r_{\rm h}(Y_i,U)-\rho(U).
$$
相加用 (3)，得到
$$
          2\rho(T)\le\sum_{i=1}^2\big(\rho(Y_i)+\rho(Y_i+U)\big).   \tag{4}
$$
同一证明容许 $T$ 是三个矩阵的任意标量线性组合。

回到 (1)。用横线表示模掉 $D$。有
$$
 \bar F=\bar Q-\bar P+2\bar V_0+\bar S+\bar L,\qquad
 \rho(F)\le h+\rho(\bar F).
$$
对前三项用 (4)。在 $P,Q,S,L$ 中，模掉 $D$ 都恰好减去 $h$ 维。$A,C$ 的秩不会增加。于是右边扣去 $3h$，左边还回 $h$，即得 (2)。若 $A,C$ 的像碰到 $D$，右边还可以扣去
$$
          \tfrac12\big(\dim(\operatorname{im}A\cap D)
                              +\dim(\operatorname{im}C\cap D)\big).
$$

<a id="s3"></a>

## 3　等号和尺度

例如输出空间取两个 $h$ 维空间 $D,E$ 的直和。记录为 $(u,v)\in D\times E$，取
$$
   A=C=v,\qquad B=u+v,\qquad Z=v,\qquad V=v+\eta,\quad\eta\in D .
$$
若特征不为二，$F=u+2v$ 区分记录。六个读数的秩都为 $h$。此例 $B$ 原位秩为 $2h$。在完整四列中补回另外两个原位会改变答案，[2395](2395_sharp_nine_quarters_with_small_translation_entropy_growth.md) 将证明此时精确的线性系数为 $9/4$。

对有限域上的整张线性表，取域的大小为底的对数，(2) 直接就是计数不等式。对特征零中的固定整系数线性表，让独立记录参数与平移参数各自在边长 $N$ 的整盒中取值。每个固定秩 $r$ 的整数映射恰有 $\Theta(N^r)$ 个值。下界由固定其余坐标、只动一组独立列得到，上界由选出决定像的 $r$ 个输出坐标得到。于是以 $\ln N$ 为单位，线性模型不可能跨过二。这个极限没有控制随 $N$ 改变的系数或维数。

[下一篇](2394_entropy_growth_of_global_and_local_translation_laws.md) 给出直接作用于有限整数表的版本。

# 2395　四列平移的差熵增长很小时，任意平移率的精确下限为 $9/4$

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1743](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md) · [2056](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md) · [2394](2394_entropy_growth_of_global_and_local_translation_laws.md) · [有限核验](../experiments/handbook_20261223/six_readings_and_the_ninth_translation_moment.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只用全部平移的分布

四列原位为 $X=(X_0,X_1,X_2,X_3)$，移后为 $Y_i=X_i-V$，主码为 $F=-X_0+X_1+X_2+X_3$。与 [2394](2394_entropy_growth_of_global_and_local_translation_laws.md) 相比，这里四个原位都在清单内。取任意交换群中的有限支撑联合律，写
$$
     x_i=H(X_i),\quad y_i=H(Y_i),\quad h=H(V\mid X),\quad
     p=H(V),\quad f=H(F),\quad d_\pm=H(V\pm V')-p ,
$$
其中 $V'$ 为平移的独立副本。无需主码单射。

**定理。** 有
$$
 \boxed{\ 4f+9h\le \sum_i x_i+3\sum_i y_i
                         +\min(25d_-,26d_+).\ }                   \tag{1}
$$
不必对给定记录后的平移分布作任何增长假设。[2056](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md) 的 $9/4$ 对一般表要求 $\ln K/\ln M\to1$。本篇用的是另一条条件，$\ln K/\ln M$ 可以任意大。

<a id="s2"></a>

## 2　两次记录同一个和

令 $u_i=H(X_i\mid V)$。先给平移，再给各原位，便有
$$
                       f+h\le p+\sum_i u_i.                        \tag{2}
$$
另取四份相互独立且独立于原数据的群值量 $D_i$。其分布可以不同。置 $J_i=X_i-D_i$，$\sigma=(-1,1,1,1)$。由全部 $J_i$ 和 $\sum\sigma_i D_i$ 得 $F$，而给定 $X$ 后各 $J_i$ 的联合熵为 $\sum H(D_i)$。另外由 $(Y_i,V-D_i)$ 相加得到 $J_i$，给定 $(X_i,D_i)$ 后该对仍有 $H(V\mid X_i)$ 的熵。因此
$$
 \begin{aligned}
 f&\le \sum H(J_i)+H\Big(\sum\sigma_i D_i\Big)-\sum H(D_i),\\
 H(J_i)&\le x_i+y_i-u_i+H(V-D_i)-p.
 \end{aligned}
$$
加上 (2) 消去全部 $u_i$，得
$$
 2f+h\le\sum_i(x_i+y_i)-2p+E,\qquad
 E=H\Big(\sum\sigma_i D_i\Big)-p+
                         \sum_i [H(V-D_i)-H(D_i)].                 \tag{3}
$$
当 $D_i$ 都与 $V$ 同分布时，从 $-D_0$ 起逐项加 $D_i$。独立加数的熵增量只减不增，每次至多付 $d_-$，所以 $E\le7d_-$。令 $D_i$ 都与 $-V$ 同分布时，从 $D_1$ 起先加 $D_2,D_3$ 再减 $D_0$，给出 $E\le6d_++d_-\le8d_+$，最后一步见 [2394](2394_entropy_growth_of_global_and_local_translation_laws.md#s4)。

<a id="s3"></a>

## 3　让每列各抽一次

给定 $X$，独立抽四个 $V_i$，均服从 $V\mid X$ 的条件律。记 $Y_i'=X_i-V_i$。给定 $X$ 后各 $Y_i'$ 一共有 $4h$ 的熵，四个边缘熵仍为 $y_i$。于是
$$
                f+4h\le\sum y_i+H\Big(\sum\sigma_i V_i\Big).        \tag{4}
$$
关键是四个 $V_i$ 的边缘相同就足够。取独立于它们的三个独立平移副本 $N_i$，$1\le i\le3$，另取固定符号 $\epsilon=\pm1$。列出
$$
       V_i+\epsilon N_i\quad (1\le i\le3),\qquad
                     -V_0-\epsilon\sum_{i=1}^3 N_i .
$$
相加得到目标，给定全部 $V_i$ 后还保留 $3p$。最后一个量的熵至多为 $p+3d_\epsilon$，仍由独立加数的熵增量得到。因此
$$
                  H\Big(\sum\sigma_i V_i\Big)\le p+6d_\epsilon.     \tag{5}
$$
给 (4) 权二，再加 (3)。$p$ 抵消，分别选两种符号即为 (1)。

<a id="s4"></a>

## 4　不同值数与等号尺度

在一张普通表中每个输出留一条记录，每条恰留 $M$ 个不同平移，记录数记作 $S$，平移并集为 $\mathcal V$。均匀抽记录后在其上均匀抽平移。若八个清单各至多有 $K$ 项，则
$$
       S M^{9/4}\le K^4
          \min\left\{
           \left(\frac{|\mathcal V-\mathcal V|}{|\mathcal V|}\right)^{25/4},
           \left(\frac{|\mathcal V+\mathcal V|}{|\mathcal V|}\right)^{13/2}
              \right\}                                             \tag{6}
$$
在平移边缘均匀时成立。一般边缘可用下面更直接的版本。记各平移在记录表中出现的频率为 $\pi_v$，令 $N_{\rm eff}=\exp(-\sum_v\pi_v\ln\pi_v)$，把两处分母都换成 $N_{\rm eff}$。若不管边缘，第五节给出反例。

对任意域的线性整表，以秩代替熵，(1) 中不需要最后一项。有限域上只需取均匀分布。任意域上也可以直接用维数重复证明。联合熵换成对应的联合像秩，条件熵换成秩差，即限制到条件映射的核后的秩。独立量用直和输入，条件独立的四个 $V_i$ 通过共用一份记录、另给四个独立的平移核参数实现。各 $V_i$ 的像相同，任意份数的和差都留在该像中。(2) 至 (5) 用到的决定、次可加性和独立计数完全保留。

等号可以在四个组均为 $k\ge h$ 时达到。先令 $4\mid h$，取 $h$ 维空间 $D=D_0\oplus D_1\oplus D_2\oplus D_3$，各块等维，另取 $3h/4$ 维空间 $E$。记录为独立的 $u\in E,\ w_i\in D_i$。在特征不为二的域上令
$$
             X_i=u+w_i,\qquad V=u+\eta,\quad\eta\in D.
$$
每个读数秩都是 $h$。$F=2u+\sum\sigma_i w_i$ 秩为 $7h/4$。各槽再加私有的 $k-h$ 维，平移在私有分量为零，主码增加 $4(k-h)$ 维。于是 $4k-\rho(F)=9h/4$。

在整数上取同样的七组独立坐标，$u$ 占三组，四个 $w_i$ 各一组，每组在 $\{0,\ldots,n-1\}$ 取值，$\eta$ 在四组的直积上均匀。于是 $S=n^7,M=n^4,K\le 2n^4$，全部平移是七维整盒，边缘均匀，和差增长比有常数界。各槽私有坐标再各取 $L$ 个值，同时把 $S$ 乘 $L^4$、$K$ 乘 $L$。这证明边缘均匀且增长比有界时，任意大小的私有区间均不能把统一下限再提高。

<a id="s5"></a>

## 5　仅仅知道并集是一段整数还不够

取 $m\ge2$。在 $m$ 维整数向量加一个整数轴上，取
$$
 \begin{gathered}
  w\in\{0,1,2,3\}^m,\quad w_i\ge2,\quad 0\le j<m,\\
  X_0=(w,j),\qquad X_1=X_2=X_3=(2\mathbf e_i,0),\qquad
                  V=(2\mathbf e_i,l),\quad 0\le l<m .
 \end{gathered}
$$
$F=(6\mathbf e_i-w,-j)$ 的唯一正向量坐标标出 $i$。$M=m$，记录数 $S_*=m^2 4^m/2$，四个槽各自两端的预算取 $K_0=2m4^m$ 和 $K_1=K_2=K_3=m$。所以
$$
                       \prod K_i=4S_* M^2.
$$
先取一个公共整数线性型保留全部有关区别，把全部平移包括在一段长 $D$ 的整数区间中。可取底为足够大整数的逐位展开。

取四个预算的任意大公倍数 $K\ge mD$。每槽加一个私有坐标，分别给 $K/K_i$ 个选择，平移在新坐标上为零。整数化时新位放在足够高处，保留旧平移原值。此时每个清单至多 $K$ 项，记录数为 $K^4/(4M^2)$。

对区间中每个尚未用过的平移，另加一条记录，给它该平移以及另外 $m-1$ 个区间内的平移。可以只取 $X_1$ 为新的互不相同的大整数，另外三项为零，使主码全新。每个清单最多再加 $mD$ 项。于是最终预算 $K'\le2K$，仍有 $(K')^4/S\le64M^2$。平移并集是整段，若在 (6) 中忽略频率，左、右两边的比可随 $M$ 趋于无穷。

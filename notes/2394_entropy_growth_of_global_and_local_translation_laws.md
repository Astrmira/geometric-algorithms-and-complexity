# 2394　只看全部平移与逐条平移的加法增长

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1764](1764_mixed_diagonals_and_a_universal_moment_for_polynomial_product_clocks.md) · [2393](2393_six_readings_force_linear_translation_price_two.md) · [有限核验](../experiments/handbook_20261223/six_readings_and_the_ninth_translation_moment.py)

<a id="main"></a>

<a id="s1"></a>

## 1　结论

取 [2393](2393_six_readings_force_linear_translation_price_two.md#s1) 的六个读数
$$
 A,\ C,\ P=A-V,\ Q=C-V,\ S=B-V,\ L=Z-V,\qquad F=C-A+B+Z .
$$
$X$ 是平移前的记录，确定 $A,C,B,Z$。全体变量有限支撑，取值于无二阶挠元的交换群，允许任意联合律。后文用独立同分布副本 $(X',V')$。置
$$
 \begin{aligned}
 p&=H(V),& h&=H(V\mid X),\\
 d_\pm&=H(V\pm V')-p,&
 e_\pm&=H(V\pm V'\mid X,X')-h .
 \end{aligned}
$$
$d_\pm$ 看把所有记录混在一起后的平移分布。$e_\pm$ 要先抽两条记录，再把各自的平移分布相加或相减。四个量都非负。

**定理。** 写 $d=\min(d_+,d_-),\ e=\min(e_+,e_-)$。则
$$
 \begin{split}
 H(F)+2h
 \le{}&\tfrac12[H(A)+H(C)+H(P)+H(Q)]+H(S)+H(L)\\
     &+ e_++e_-+\tfrac12\min(4d_++d_-,4d_-+d_+) .                  \tag{1}
 \end{split}
$$
第二行至多为 $3e+3d$。无须 $F$ 区分记录，也无须各条记录的平移个数相同。

<a id="s2"></a>

## 2　两个外槽的外推

令 $Y_1=P,Y_2=Q$，$T=Y_2-Y_1+2V=C-A+2V$。给定 $V$ 后分别记录两个 $Y_i$，得
$$
          H(T)\le p+\sum_i [H(Y_i)-p+H(V\mid Y_i)].             \tag{2}
$$
也可以完全换掉原来的 $V$。取与原数据独立且相互独立的 $V_1,V_2$，各与 $V$ 同分布。固定符号 $\epsilon_i=\pm1$，令
$$
   D_i=Y_i+\epsilon_i V_i,\quad
   W=T-D_2+D_1=2V+\epsilon_1 V_1-\epsilon_2 V_2.
$$
给定原数据，两个 $D_i$ 仍有 $2p$ 的联合熵。故
$$
        H(T)\le H(D_1)+H(D_2)+H(W)-2p.                           \tag{3}
$$
由 $(Y_i+V,\epsilon_i V_i-V)$ 可以相加得到 $D_i$，而给定 $(Y_i,V_i)$ 后这对量还有 $H(V\mid Y_i)$ 的熵。于是
$$
      H(D_i)\le H(Y_i+V)+H(\epsilon_i V_i-V)-H(V\mid Y_i).       \tag{4}
$$
将 $W$ 看成两个含 $V$ 的和相加。这两个和给定 $V$ 后独立，传给 $W$ 的关于 $V$ 的信息至多是各自信息之和。所以
$$
 H(W)\le H(\epsilon_1V_1-\epsilon_2V_2)+d_{\epsilon_1}+d_{-\epsilon_2}.
$$
把 (2)、(3) 相加并用 (4)。符号取 $(+,-)$ 时得
$$
         2H(T)\le\sum_i\big[H(Y_i)+H(Y_i+V)\big]+4d_++d_- .
$$
取 $(+,+)$ 时最后一项换成 $d_++4d_-$。两式均保留。

不能直接把最后一项删除。例如 $A=0$，$C,V$ 是独立公平比特。$T=C+2V$ 有两比特，而四个读数的熵和只有 $7/2$ 比特。这一反例针对本节的中间不等式。

<a id="s3"></a>

## 3　剩下两列借同一个平移

以 $X'$ 为条件，改用 $T,S-V',L+V'$。三个数相加仍为 $F$。给定 $X,X'$，第一项确定 $V$，再由第二项确定 $V'$，所以条件联合熵恰为 $2h$。于是
$$
          H(F)+2h\le H(T)+H(S-V'\mid X')+H(L+V'\mid X').
$$
右边第二项减去 $H(S)$ 恰为 $I(V';S-V'\mid X')$。进一步把 $X$ 交给观察者，由独立性，此量至多为
$$
       H(V+V'\mid X,X')-H(V\mid X)=e_+.
$$
第三项同理只多付 $e_-$。代入第二节就得 (1)。

这里也有选择其它噪声的自由。取任意独立于原数据的有限支撑 $D$，把 $V'$ 换成 $D$，不再条件于 $X'$。同样的证明可把 (1) 中 $e_++e_-$ 替换为
$$
           H(V+D\mid X)+H(V-D\mid X)-h-H(D).                      \tag{5}
$$
例如每条记录用的平移只是同一长整数区间的平移，取 $D$ 在原区间上均匀就够。

<a id="s4"></a>

## 4　从熵增量到直接检验

以下简单事实说明第二行至多为 $3e+3d$。给独立的 $J,K,N$，有
$$
  H(J+K)\le H(J+N)+H(K-N)-H(N).
$$
两项之和给出 $J+K$，且给定 $J,K$ 后还保留 $H(N)$。另有
$$
 H(J+K)\le H(J+K+N)
               \le H(J+N)+H(K+N)-H(N),
$$
后一步由给 $K+N$ 另加独立的 $J$ 不会提高关于 $K$ 的互信息得到。各自取独立副本并调整符号，得 $d_-\le2d_+$ 和 $d_+\le2d_-$。条件于三份独立记录，同样得到 $e_-\le2e_+$ 和 $e_+\le2e_-$。

取整数表中 $S_0$ 个不同主码，各留一条记录及恰好 $M$ 个不同平移。两次选择都均匀。若六个读数各至多 $K$ 个值，且全体平移分布的某一增量与逐条平移的某一增量之和为 $o(\ln M)$，则
$$
                     S_0 M^{2-o(1)}\le K^4.
$$
具体地，设联合表 $\mathcal R$ 是记录和平移的整向量对，共 $S_0M$ 项。若 $|\mathcal R+\mathcal R|\le D_0|\mathcal R|$，则 $d_+,e_+$ 均至多 $\ln D_0$。事实上对第一项用
$I(V+V';V)\le I((X,V)+(X',V');(X,V))$。对第二项，将和的熵先按 $X+X'$ 展开；第一项至少 $H(X)$，第二项至少 $H(V+V'\mid X,X')$。于是
$$
                 S_0 M^2\le K^4 D_0^6.                            \tag{6}
$$
把加号换成减号完全相同。[1755](1755_two_slots_in_the_quadratic_form_of_the_planar_weak_net_lower_bound.md#main) 的严格检验若要超过已有的 $\beta_G$，这种联合表的两种增长比都必须大于 $M^{(2-\beta_G)/6}$。此处对形成整数位置的参数取逐分量加减，不对多项式的值作加减。

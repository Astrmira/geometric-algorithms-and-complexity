# 2155　有序有理前缀的平均重数，两项都能达到

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2146](2146_overlapping_rows_with_no_assumptions_after_the_first_bend.md) · [2153](2153_one_agreement_budget_for_nested_stopping_intervals.md) · [2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) · [有限核验](../experiments/handbook_20261223/rational_prefix_jets_directions_and_letters.py)

<a id="main"></a>

<a id="s1"></a>

## 1　允许行内另选参数

固定 $a\ge1$ 和 $\delta,\epsilon>0$，取 $Z=\ln(2N)$。在 [2153](2153_one_agreement_budget_for_nested_stopping_intervals.md)、[2154](2154_taylors_formula_on_rows_with_a_moving_denominator.md) 的实数模型中，行长至少 $q$，每行相合比例至多 $\beta$。行权任意非负，$I$ 为总关联权，$D_*$ 为各标号最重一层的权重之和。每条行上的先前各列为次数至多 $a$ 的有理式，各用同一行分母。分母次数也至多 $a$，当前列用同一分母检验相合，后续列不受限制。

**定理。** 对整数 $q$ 和实数 $\beta$ 满足
$$
          Z^{3+\delta}\le q\le N,\qquad
           (a+1)/q\le\beta\le1-\epsilon ,
$$
有
$$
 \boxed{\quad
 \sup\frac{I}{D_*}\ \asymp_{a,\delta,\epsilon}\
    \left(\frac{\ln N}{\ln q}\right)^{a+1}
          +\frac{\ln(N/q)}{\ln(1/\beta)} .\quad}                      \tag{1}
$$
下界可取各层内部不相交、各行恰有 $q$ 项、所有权为一、分母恒为一。上界允许同层大量重叠。这里的参数 $x$ 可以是行自己给的，标号上只需固定各列的值。

特别地，$q\ge N^\eta$ 且 $\beta\le N^{-\eta'}$，$\eta,\eta'>0$ 固定时，平均重数有常数界。若 $a=1$，当前列严格凸或严格凹，便可取 $\beta=2/q$。若 $q=N^{\eta+o(1)}$，$0<\eta<1$ 固定，常数级的正相合比例仍然允许对数次。结论改进了 [2146](2146_overlapping_rows_with_no_assumptions_after_the_first_bend.md) 在这个精确实数模型下的上界。它没有把近似共线改成精确有理前缀。

**初步上界。** 在 [2154 式 (1)](2154_taylors_formula_on_rows_with_a_moving_denominator.md#s1) 取 $A=16/\epsilon$，选小常数 $c>0$ 使 $(3+\delta)(1-2c)>3$。用
$$
 t'=\lfloor q^c\rfloor,\qquad
 t=\min(t',\max(1,\lfloor1/(2\beta)\rfloor)),\qquad
 V=\max(2,t),\quad V'=\max(2,t').
$$
则 $h,h',H,k=O_\epsilon(Z)$，$E_0=O_{a,\epsilon}(Z^3q^{2c})=o(q)$，且 $t\beta\le\max(1/2,1-\epsilon)$。左侧系数有正下界。第二轮 $r=O_{\delta,\epsilon}(\ln N/\ln q)$，第一轮
$$
       k=O_{\delta,\epsilon}
               \left(\frac{\ln N}{\ln q}+\frac{\ln N}{\ln(1/\beta)}\right).
$$
代入得 (1) 中第二项的分子放大到 $\ln N$ 的上界。若 $q\le\sqrt N$ 已经够用。

<a id="s2"></a>

## 2　方向的次数给出第一项

只有常数次要求时用单独一行，当前列为 $x^{a+1}$。以下令 $M=\lceil C_a q\rceil$，$C_a$ 足够大，$d=\lfloor\ln(N/q)/\ln M\rfloor$。用
$$
  (x,u)\in\{0,\ldots,q-1\}\times\{0,\ldots,M-1\}^d
$$
作标号，不足的补孤立标号。取所有 $b\in\mathbb Z_{\ge0}^d$ 满足 $\sum b_i\le a+1$，置 $v_b=(1,b)$。在 $d+1$ 个变量的 $a+1$ 次齐次式空间上，这些方向的求值构成对偶基。事实上置第一变量为一后，用 $\prod_i\binom{u_i}{c_i}$，$\sum c_i\le a+1$，按总次数排列的求值矩阵为对角一的三角阵。

取相应的齐次式 $F_b$，使 $F_b(v_{b'})=\mathbf1_{b=b'}$。每个方向给一层，按任意顺序，层坐标为 $F_b(x,u)$。取本方向所有完整的 $u=u_0+xb$ 行。此前各列的 $a+1$ 次项都消失，当前列首项为 $x^{a+1}$，故相合至多 $a+1$ 项。每层内部不交，覆盖比例至少 $1-(q-1)(a+1)/M$，由各轴边界损失相加即可。层数为 $\binom{d+a+1}{a+1}$，给出第一项。

<a id="s3"></a>

## 3　首个改变的字母给出第二项

令 $B=\lfloor\beta q\rfloor,\ K=\lceil q/B\rceil,\ l=\lfloor\ln(N/q)/\ln K\rfloor$。给每个长度为 $l$ 的 $K$ 进制词配 $q$ 个副本，副本编号 $j=0,\ldots,q-1$。第 $i$ 列是第 $i$ 位的字母值。在本层固定其余位，再固定第 $i$ 位减 $j$ 模 $K$ 的余数，即得一条 $q$ 项行。该层覆盖全部副本且内部不交，先前各列常值，当前每个字母出现至多 $\lceil q/K\rceil\le B$ 次。

各行可独立取一般实参数。对任意 $a+2$ 个字母值不全相同的项，不存在次数至多 $a$ 的多项式同时插值。确实，留出一项让余下 $a+1$ 项不全相同，先取互异参数确定一个非常数插值多项式。留出的参数只需避开有限多个根。这说明每个禁忌行列式是非零多项式，故能同时避开。于是每条行的相合数至多 $\max(B,a+1)=B$。

这里 $K\le 3/\beta$。用 $l$ 和单独一行即可得到第二项。

<a id="s4"></a>

## 4　行占标号总数的较大比例时

写 $U=N/q$。取足够大的常数 $C=C(a,\epsilon)$，$s=CU$。若 $q\le s$，则 $N\le CU^2$，第一节已够。设 $q>s$，从 $N$ 个标号中均匀无放回取 $n=\lceil sU\rceil$ 个。只保留样本中至少含 $s/2$ 项、相合比例至多
$$
                 \beta'=\min(1-\epsilon/2,\,2\beta+s^{-1/4})
$$
的行，权重不变。

每条原行入样项数 $b$ 的均值为 $\nu=n|E|/N\ge s$，方差至多 $\nu$，所以 $b\ge\nu/2$ 的概率至少 $1-4/s$。条件于这样的 $b$，按随机顺序看这 $b$ 个标号。给定任意 $a+1$ 个样本位置及其取值，就确定了唯一经过它们的 $P/Q$。剩下位置从剩下的原行标号均匀抽取，其中相合比例至多 $\beta$。若整个样本中此式相合超过 $\beta' b$ 项，则剩余样本的相合比例比 $\beta$ 多至少 $\min(\epsilon/4,s^{-1/4}/2)$，只要 $C$ 足够大。由无放回抽样的 Hoeffding 界和并界，失败概率至多
$$
             \binom b{a+1}\exp(-c_\epsilon b/\sqrt{s})<1/4 .
$$
若某式违反要求，它一定经过至少 $a+1$ 个样本位置，故该检验完整。

因此保留关联权的期望至少 $nI/(4N)$，而新 $D_*$ 的期望至多 $n D_*/N$。对每份样本应用第一节的初步上界。此时 $n\le s^2+1$，最短长度至少 $\lfloor s/2\rfloor$，故可固定取行长条件中的 $\delta=1$。当 $C$ 充分大时，$\beta'\ge(a+1)/\lfloor s/2\rfloor$。又有
$$
   \ln(1/\beta')\gtrsim_\epsilon \min(\ln(1/\beta),\ln s).
$$
取期望得 $I/D_*\ll_{a,\epsilon}1+\ln U/\ln(1/\beta)$，即所需上界。证毕。

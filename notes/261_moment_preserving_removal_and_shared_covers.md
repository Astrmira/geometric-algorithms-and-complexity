# 261　保矩删行、临界曲线逆定理与共享覆盖

[第 12 章](../paper/geometric-transversals/chapters/12-entropy.tex)和[第 16 章](../paper/geometric-transversals/chapters/16-inverse.tex)共用一个问题。若很多点才能碰到所有行，事先选好的少量统计量能不能辨认那些决定代价的行？这里的「删行」指把一条指定查询中的全部真点从概率支撑中拿掉，每次只处理一条查询。

## 1　同一个部分取整分布

在有限标签集上给定 $p\in[0,1]^n$、$d$ 维线性空间 $V$ 和 $0<\beta<1$。存在同一个随机向量 $x$，使 $\mathbb E x=p$，原整坐标固定，$x-p\perp V$，至多 $d/(1-\beta)$ 个分数坐标，且对所有实向量 $a$ 同时成立
$$
 \mathbb E e^{\beta a\cdot x}
 \le\mathbb E\prod_i(1-x_i+x_i e^{a_i})^\beta
 \le\prod_i(1-p_i+p_i e^{a_i})^\beta .
$$
在保矩切片上极小化任意非负加权的有限组乘积势，平手选分数坐标最少的点。在 $m$ 个活跃坐标上，Hessian 为 $\beta(\beta M-\operatorname{diag}M)$，其中 $M$ 是用乘积势加权的各个对数导数向量的外积和，取导数时先去掉幂。对角归一化后由迹知，至少 $(1-\beta)m$ 维的方向使二次型非正，等号仅能来自零对角位置。若这个数超过 $d$，就有保矩非零方向。在最小点不能为负，于是沿此方向所有正权乘积不变，可一直走到边界，矛盾。有限维严格分离与概率测度紧性给出共同分布。这个证明只断言存在性。

对任意闭凸坏事件，指数界中的代价是该事件与保矩切片上最小的逐点 Bernoulli 相对熵之和乘 $\beta$。先把对偶参数限于紧盒，用凸极小极大，再由单调收敛到连续极限得到一致收敛。端点坐标预先固定。

给统计量空间加上常数。对概率 $\mu$ 和查询 $F$ 定义
$$
 I_{\mu,V}(F)=\min_{\pi(F)=0,\ \pi-\mu\perp V} D(\pi\Vert\mu),
$$
其中 $\pi$ 是概率，空集取正无穷。取 $t>0$、$\beta=\sqrt t/(\sqrt t+\sqrt d)$、$p_i=\min(1,t\mu_i/\beta)$。保总量，选所有正坐标可得
$$
 \tau\le(\sqrt t+\sqrt d)^2+\sum_F e^{-t I_{\mu,V}(F)} .
$$
饱和位置不会漏掉。对漏掉的行，把截掉的质量原样补回可行向量再归一化，对补集质量应用对数和不等式即得。分区指标空间的代价恰为 $\sum_C\mu(C)\ln(\mu(C)/\mu(C\setminus F))$，只对正质量格求和。

## 2　从几何浅迹数回到保矩

[共享标签定理](../paper/geometric-transversals/chapters/12-transfer.tex)把按全部需求数收费换成按局部半空间浅迹计费。设可用标签分数权重为 $x$，总量 $W$。$J=O(W)$ 个局部表各有质量至多 $R$，每行质量至少 1，表内都可在 $D\ge4$ 维用半空间表示。同一标签在多张表中只付一次。记
$$
 H=(\lfloor D/2\rfloor-1)\ln R+\ln_+(RJ/W).
$$
给定全体标签上的 $d$ 维空间 $V$。在表 $g$ 对 $S$，允许取 $V$ 中支撑在本表、最大范数不超过常数 $B$ 的统计量。令
$$
 L_g(S)=x(S)+\max_z\left(\sum_{e\in S}x_e z_e-
                        \sum_{e\notin S}x_e(e^{z_e}-1-z_e)\right).
$$
若 $d=O(WH)$，则每个固定 $\lambda\ge1$ 满足
$$
 \tau\{L_g(S)\ge\lambda\}\le(\sqrt{WH/\lambda}+\sqrt d)^2+o(WH).
$$

每个原标签只抽一次 Poisson 副本数，均值为 $a x_e$，$a=D\ln^3 R$。每张表可单独用零符号补到均值 $aR$。先用一份辅助样本把轻行按对称差覆盖，每个代表只预选一个统计量。再对真正的抽样做并合，指数代价只需 $O(D\ln R)$。[局部证明](../paper/geometric-transversals/chapters/12-local-tilts.tex)里固定统计量的目标值对对称差质量是 $e^B$-Lipschitz，无需对整个 $d$ 维空间做网。在共同副本表上用第一节的保矩取整，同一个限制迹漏掉时补一列就够。坏掉的局部表按原权重另补，控制期望即可，表间不要求独立。

当实际代价达到 $(1-o(1))WH$，对任意固定 $\eta>0$ 存在 $\gamma>0$，任意事先给出的总计至多 $\gamma WH$ 个分区格，都留下代价至少 $\gamma WH$ 的一批行，满足
$$
 1\le x(S)<1+\eta,\qquad
 \sum_{C:x(C)>0}\frac{x(S\cap C)^2}{x(C)}<4\eta .
$$
逐格取统计量 $x(S\cap C)/(2x(C))$。所以这些行不能各自集中在自身选定、总质量有界的若干格的并上。这里允许不同的行选不同的格。

## 3　同一检验的三个落点

- [第 9 章](../paper/geometric-transversals/chapters/09-switch.tex)的超临界区取 $x=1/r$、$W=R=N/r$、$J=1$。若 $r/H$ 在固定正紧区间内，改用[临界区的投影定理](../paper/geometric-transversals/chapters/12-critical-inverse.tex)。选取比例接近 $1-e^{-H/r}$ 时，任意维数至多 $\gamma N$ 的空间都留下代价至少 $\gamma N$ 的行，行长在 $[r,(1+\eta)r]$ 内且指标向量投影长度至多 $\eta\sqrt r$。证明对内侧按 $-\ln(1-p)$ 精确计费，对外侧用二元相对熵控制为补回投影所付的平方误差。
- [同一排列的多门槛](../paper/geometric-transversals/chapters/12-bands.tex)取长 $A R_i\ln R_i$ 的前缀并分成互不相交的块。在禁止早期前缀、保留近圆性质后，仍有一批代价很高的行，允许在整个原样本和本块各自保矩删去全部真点，相对熵均为 $O(1/R_i)$。以后各块是任意预选概率下的平均界。统计量可包括坐标及二阶矩。行族可以依赖统计量。[分块信息](../paper/geometric-transversals/chapters/12-messages.tex)对同一份非均匀权重、同一串随机位给出相加的指数，连续编码和谱也有对应下界。块大小几何增长，尚未限制三维球的好门槛数目。
- [第 16 章的导航](../paper/geometric-transversals/chapters/16-inverse.tex)取局部表为每个源点可用的边。欧氏反演后各表都是半空间。权重超过接吻数的星可直接用贪心补，总代价至多 $2W$。当极值由维数项决定，上述分区逆定理适用。若实际间隙接近 $\ln N$，全局的保矩删行代价也几乎等于最低值，并且有一批仍需 $\Omega(W\ln N)$ 条边的需求满足 $(\ln N)\sum_{e\in S}x_e^2<\eta$。这排除了每条需求都从 $O(\ln N)$ 条边获得固定正比例质量的候选构造。固定三维下这个渐近条件不成立。

## 4　复核范围

[有限程序](../paper/geometric-transversals/checks/verify_inverse.py)以有理数核对 400 组两坐标乘积不等式、2,802 组截断与补回（其中 1,005 组严格截断）、4,080 组分区估计和 192 张可行共享边副本表。它们检验计费和代数，不承担极小极大、抽样、浅迹求和或渐近量词的证明。

module

public import EpsNetsAnalysis.Transversals.BoxMass

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

def avoids (x : Point) (K : Family) : Prop := ∀ Q ∈ K, x ∉ Q

theorem miss_mass {S : Finset Point} {w : Point → ℝ}
    (hm : (∑ x ∈ S, w x) = 1) {K : Family} (hk : Packed K) :
    (∑ x ∈ S, if avoids x K then w x else 0) + (∑ Q ∈ K, mass S w Q) = 1 := by
  simp only [mass,sum_filter]
  rw [sum_comm (s := K),← sum_add_distrib,← hm]
  refine sum_congr rfl fun x hx => ?_
  by_cases a : avoids x K
  · rw [ite_eq_left a,sum_eq_zero,add_zero]
    exact fun Q hQ => ite_eq_right (a Q hQ)
  · rw [ite_eq_right a,zero_add]
    unfold avoids at a
    push Not at a
    obtain ⟨Q,hQ,xy⟩ := a
    rw [sum_eq_single_of_mem Q hQ,ite_eq_left xy]
    exact fun R hR ne => ite_eq_right (Set.disjoint_left.mp (hk Q hQ R hR ne.symm) xy)

theorem surviving_groups (B : Family) (x : Point) (s : ℕ) :
    groups (residual B {x}) s = (groups B s).filter (avoids x) := by
  ext K
  simp only [groups,mem_filter,mem_powersetCard]
  constructor
  · rintro ⟨⟨sub,hc⟩,hp⟩
    refine ⟨⟨⟨sub.trans (filter_subset _ _),hc⟩,hp⟩,?_⟩
    exact fun _ hQ hx => (mem_filter.mp (sub hQ)).2 ⟨x,mem_singleton_self _,hx⟩
  · rintro ⟨⟨⟨sub,hc⟩,hp⟩,no⟩
    refine ⟨⟨?_,hc⟩,hp⟩
    intro Q hQ
    exact mem_filter.mpr ⟨sub hQ,by simpa using no Q hQ⟩

/-- 加权平均的一步删减界，也是有放回抽样尾界的归纳步骤。 -/
theorem average_step {S : Finset Point} {w : Point → ℝ}
    (hm : (∑ x ∈ S, w x) = 1) {B : Family} {t : ℝ} (ht : ∀ Q ∈ B, t ≤ mass S w Q)
    {a : Set Point → ℝ} (ha : ∀ Q, 0 ≤ a Q) (s : ℕ) :
    ∑ x ∈ S, w x * potential (residual B {x}) a s ≤
    Real.exp (-(s*t)) * potential B a s := by
  unfold potential
  simp_rw [surviving_groups,sum_filter,mul_sum]
  rw [sum_comm]
  refine sum_le_sum fun K hk => ?_
  obtain ⟨pK,pk⟩ := mem_filter.mp hk
  obtain ⟨sub,hc⟩ := mem_powersetCard.mp pK
  have low : (s:ℝ)*t ≤ ∑ Q ∈ K, mass S w Q := by
    apply le_trans _ (sum_le_sum (f := fun _ => t) (fun Q hQ => ht Q (sub hQ)))
    rw [sum_const,nsmul_eq_mul,hc]
  have up : (∑ x ∈ S, if avoids x K then w x else 0) ≤ Real.exp (-(s*t)) := by
    linarith [miss_mass hm pk,Real.add_one_le_exp (-(s*t))]
  apply le_trans _ (mul_le_mul_of_nonneg_right up (prod_nonneg fun Q _ => ha Q))
  rw [sum_mul]
  exact sum_le_sum fun x _ => by split <;> simp

/-- 不必引入无限概率空间。对下一点取加权平均，每步都存在满足同一指数衰减的选择。 -/
theorem sample_step {S : Finset Point} {w : Point → ℝ} (hw : ∀ y ∈ S, 0 ≤ w y)
    (hm : (∑ x ∈ S, w x) = 1) {B : Family} {t : ℝ} (ht : ∀ Q ∈ B, t ≤ mass S w Q)
    {a : Set Point → ℝ} (ha : ∀ Q, 0 ≤ a Q) (s : ℕ) :
    ∃ x, potential (residual B {x}) a s ≤ Real.exp (-(s*t)) * potential B a s := by
  have est := average_step hm ht ha s
  have ne : S.Nonempty := by
    by_contra h
    rw [not_nonempty_iff_eq_empty.mp h,sum_empty] at hm
    norm_num at hm
  obtain ⟨x,hx,small⟩ := exists_min_image S (fun y => potential (residual B {y}) a s) ne
  refine ⟨x,le_trans ?_ est⟩
  have lb := sum_le_sum (s := S) (fun y hy => mul_le_mul_of_nonneg_left (small y hy) (hw y hy))
  rwa [← sum_mul,hm,one_mul] at lb

theorem residual_union (B : Family) (U V : Finset Point) :
    residual B (U ∪ V) = residual (residual B U) V := by
  ext Q
  simp only [residual,mem_filter,mem_union]
  constructor
  · rintro ⟨hb,h⟩
    exact ⟨⟨hb,fun ⟨x,hx,hq⟩ => h ⟨x,Or.inl hx,hq⟩⟩,fun ⟨x,hx,hq⟩ => h ⟨x,Or.inr hx,hq⟩⟩
  · rintro ⟨⟨hb,hu⟩,hv⟩
    refine ⟨hb,?_⟩
    rintro ⟨x,hx,hq⟩
    exact hx.elim (fun e => hu ⟨x,e,hq⟩) (fun e => hv ⟨x,e,hq⟩)

theorem sample_many {S : Finset Point} {w : Point → ℝ} (hw : ∀ y ∈ S, 0 ≤ w y)
    (hm : (∑ x ∈ S, w x) = 1) {B : Family} {t : ℝ} (ht : ∀ Q ∈ B, t ≤ mass S w Q)
    {a : Set Point → ℝ} (ha : ∀ Q, 0 ≤ a Q) (s m : ℕ) :
    ∃ U : Finset Point, U.card ≤ m ∧
      potential (residual B U) a s ≤ Real.exp (-(s*t))^m * potential B a s := by
  induction m with
  | zero =>
    refine ⟨∅,le_rfl,?_⟩
    simp [residual]
  | succ m ih =>
    obtain ⟨V,hv,small⟩ := ih
    have vt : ∀ Q ∈ residual B V, t ≤ mass S w Q := fun Q h => ht Q (mem_filter.mp h).1
    obtain ⟨x,step⟩ := sample_step hw hm vt ha s
    refine ⟨V ∪ {x},(card_union_le _ _).trans (by simpa using Nat.succ_le_succ hv),?_⟩
    rw [residual_union,pow_succ',mul_assoc]
    exact step.trans (mul_le_mul_of_nonneg_left small (Real.exp_pos _).le)

/-- 与总稿中不相交四元组计数相匹配的加权形式。每一族小盒仅计一次。 -/
def PartitionBound : Prop :=
  ∀ (S : Finset Point) (w : Point → ℝ), (∀ x ∈ S, 0 ≤ w x) → (∑ x ∈ S, w x) = 1 →
    ∀ (t : ℝ), 0 < t → ∀ s : ℕ, 0 < s →
    potential (candidates S w t) (quad S w) s * (Nat.factorial (4*s) : ℝ) ≤
      3^(4*s)*24^s

/-- 利用指数级数的单项下界消去阶乘，保留 W7 的系数。 -/
theorem sample_arithmetic {s m : ℕ} {r : ℝ} (sp : 0 < s) (rp : 0 < r)
    {V : ℝ} (bound : V * (Nat.factorial (4*s) : ℝ) ≤ 3^(4*s)*24^s)
    (low : ((1/r - 15/(16*r))^4)^s ≤ Real.exp (-(s*(15/(16*r))))^m * V) :
    (s:ℝ)^4 ≤ 24*(12*r)^4 * Real.exp (4-m*15/(16*r)) := by
  have fp : (0:ℝ) < Nat.factorial (4*s) := by exact_mod_cast Nat.factorial_pos _
  have fac : ((4:ℝ)*s)^(4*s) ≤ Real.exp (4*s) * (Nat.factorial (4*s) : ℝ) := by
    have h := Real.pow_div_factorial_le_exp ((4*s:ℕ):ℝ) (Nat.cast_nonneg _) (4*s)
    rw [div_le_iff₀ fp] at h
    push_cast at h
    exact h
  have eq : (1/r - 15/(16*r)) * ((4:ℝ)*s) * (4*r) = s := by field_simp; ring
  have h1 : ((s:ℝ)^4)^s ≤ (24*(12*r)^4 * Real.exp (4-m*15/(16*r)))^s := by
    calc
      _ = ((1/r - 15/(16*r))^4)^s * ((4:ℝ)*s)^(4*s) * (4*r)^(4*s) := by
        rw [← pow_mul,← pow_mul,← mul_pow,← mul_pow,eq]
      _ ≤ (Real.exp (-(s*(15/(16*r))))^m * V) *
          (Real.exp (4*s) * (Nat.factorial (4*s) : ℝ)) * (4*r)^(4*s) :=
        mul_le_mul_of_nonneg_right (mul_le_mul low fac (by positivity)
          ((by positivity : 0 ≤ ((1/r - 15/(16*r))^4)^s).trans low)) (by positivity)
      _ = (V * (Nat.factorial (4*s) : ℝ)) *
          ((4*r)^(4*s) * (Real.exp (4-m*15/(16*r)))^s) := by
        have e : Real.exp (4*s) * Real.exp (-(s*(15/(16*r))))^m =
            (Real.exp (4-m*15/(16*r)))^s := by
          rw [← Real.exp_nat_mul,← Real.exp_add,← Real.exp_nat_mul]
          congr 1
          ring
        rw [← e]
        ring
      _ ≤ (3^(4*s)*24^s) * ((4*r)^(4*s) * (Real.exp (4-m*15/(16*r)))^s) :=
        mul_le_mul_of_nonneg_right bound (by positivity)
      _ = _ := by
        rw [pow_mul,pow_mul,← mul_pow,← mul_pow,← mul_pow]
        congr 1
        ring
  by_contra! bad
  exact h1.not_gt (pow_lt_pow_left₀ bad (by positivity) sp.ne')

theorem packing_subset {A : Family} {s : ℕ} (h : s ≤ packing A) :
    ∃ C ⊆ A, C.card = s ∧ Packed C := by
  have ne : (A.powerset.filter Packed).Nonempty :=
    ⟨∅,mem_filter.mpr ⟨mem_powerset.mpr (empty_subset _),by simp [Packed]⟩⟩
  obtain ⟨K,hK,e⟩ := exists_mem_eq_sup _ ne card
  obtain ⟨hs,hp⟩ := mem_filter.mp hK
  obtain ⟨C,sub,hc⟩ := exists_subset_card_eq (h.trans_eq e)
  exact ⟨C,sub.trans (mem_powerset.mp hs),hc,fun _ hR _ hQ => hp _ (sub hR) _ (sub hQ)⟩

/-- 把 W7 的概率与优化部分归约到四元组的几何计数。
先取所有至多 m 点删除集的最小剩余打包数，再对这一固定整数进行抽样。 -/
theorem sample_of_partition (hP : PartitionBound) : SampleBound := by
  intro A S w r m va rp hw hm cover
  let sizes := {k | ∃ U : Finset Point, U.card ≤ m ∧ packing (residual A U) = k}
  have ne : sizes.Nonempty := ⟨_,∅,by simp,rfl⟩
  let s := sInf sizes
  obtain ⟨U,hu,hU⟩ := Nat.sInf_mem ne
  refine ⟨U,hu,?_⟩
  change packing (residual A U) = s at hU
  rw [hU]
  by_cases z : s = 0
  · rw [z,Nat.cast_zero,zero_pow (by decide : 4 ≠ 0)]
    positivity
  have sp := Nat.pos_of_ne_zero z
  have r0 : 0 < r := by linarith
  let t := 15/(16*r)
  have tp : 0 < t := by unfold t; positivity
  have tr : t ≤ 1/r := by unfold t; field_simp; norm_num
  let B := candidates S w t
  have heavyQ : ∀ Q ∈ B, t ≤ mass S w Q := fun Q h => (mem_filter.mp h).2
  obtain ⟨V,hv,step⟩ := sample_many hw hm heavyQ (quad_nonneg hw) s m
  have small : s ≤ packing (residual A V) := Nat.sInf_le (show packing (residual A V) ∈ sizes
    from ⟨V,hv,rfl⟩)
  obtain ⟨C,sub,cardC,pc⟩ := packing_subset small
  have avoid : ∀ R ∈ C, AxisRect R ∧ 1/r ≤ mass S w R ∧ ¬ ∃ x ∈ V, x ∈ R := by
    intro R hR
    obtain ⟨a,b⟩ := mem_filter.mp (sub hR)
    exact ⟨(va _ a).1,cover _ a,b⟩
  have low := subbox_lower hw tp tr pc avoid
  rw [cardC] at low
  exact sample_arithmetic sp r0 (hP S w hw hm t tp s sp) (low.trans step)

end
end EpsNets3D.Transversals

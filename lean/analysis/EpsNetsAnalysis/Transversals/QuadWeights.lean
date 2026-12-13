module

public import EpsNetsAnalysis.Transversals.QuadPerm

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

variable {S : Finset Point} {s : ℕ}

/-- 保留所有有序抽样下标。即使点值相同，仍然分别加权。 -/
theorem draws_expansion (S : Finset Point) (w : Point → ℝ) (n : ℕ)
    (F : Finset Point → ℝ) :
    draws S w n F = ∑ x : Fin n → ↥S,
      (∏ i, w (x i)) * F (univ.image (fun i => (x i).val)) := by
  induction n generalizing F with
  | zero => simp [draws]
  | succ n ih =>
    let e := Fin.consEquiv (fun _ : Fin (n+1) => ↥S)
    rw [draws,← sum_attach S,← univ_eq_attach, ← Equiv.sum_comp e, Fintype.sum_prod_type]
    apply sum_congr rfl
    intro a _
    rw [ih,mul_sum]
    apply sum_congr rfl
    intro x _
    have eq : univ.image (fun i => (e (a,x) i).val) =
        insert a.val (univ.image fun i => (x i).val) := by
      ext y
      simp only [mem_image,mem_univ,true_and,mem_insert]
      constructor
      · rintro ⟨i,rfl⟩
        cases i using Fin.cases with
        | zero => exact Or.inl rfl
        | succ j => exact Or.inr ⟨j,rfl⟩
      · rintro (rfl|⟨j,rfl⟩)
        · exact ⟨0,rfl⟩
        · exact ⟨j.succ,rfl⟩
    rw [eq,Fin.prod_univ_succ,← mul_assoc]
    refine congrArg₂ (· * ·) rfl (congrArg F ?_)
    congr 2
    exact Subsingleton.elim _ _

def weight {I : Type} [Fintype I] (w : Point → ℝ) (x : I → ↥S) := ∏ i, w (x i)

def sites {I : Type} (x : I → ↥S) := fun i => (x i).val

theorem realized_weight (S : Finset Point) (w : Point → ℝ) {K : Family} (hc : K.card = s) :
    (∏ Q ∈ K, quad S w Q) = ∑ x : Slot s → ↥S,
      if realizes K (sites x) then weight w x else 0 := by
  let a := fun i : Fin s => (numbering K hc i).val
  let f := fun (i : Fin s) (v : Fin 4 → ↥S) => weight w v *
    (if box (univ.image (sites v)) = a i then (1:ℝ) else 0)
  have step : ∀ i, quad S w (a i) = ∑ v, f i v := fun _ => draws_expansion _ _ 4 _
  rw [← prod_attach K, ← univ_eq_attach]
  change (∏ Q : ↥K, quad S w Q.val) = _
  rw [← Equiv.prod_comp (numbering K hc)]
  change (∏ i, quad S w (a i)) = _
  simp_rw [step]
  rw [Fintype.prod_sum]
  symm
  refine Fintype.sum_equiv (Equiv.curry (Fin s) (Fin 4) ↥S) _ _ fun x => ?_
  change (if realizes K (sites x) then weight w x else 0) =
    ∏ i, f i (fun j => x (i,j))
  by_cases e : realizes K (sites x)
  · rw [ite_eq_left e,weight,Fintype.prod_prod_type]
    refine prod_congr rfl fun i _ => ?_
    unfold f
    rw [ite_eq_left (show box (univ.image (sites fun j => x (i,j))) = a i from
      (realizes_iff hc _).mp e i),mul_one]
    rfl
  · rw [ite_eq_right e]
    have bad : ¬∀ i, row (sites x) i = a i := mt (realizes_iff hc _).mpr e
    obtain ⟨i,ne⟩ := not_forall.mp bad
    symm
    apply prod_eq_zero (mem_univ i)
    unfold f
    rw [ite_eq_right (show ¬box (univ.image (sites fun j => x (i,j))) = a i from ne),mul_zero]

theorem potential_probability {w : Point → ℝ} (hw : ∀ y ∈ S, 0 ≤ w y) (B : Family) (s : ℕ) :
    potential B (quad S w) s ≤
      ∑ x : Slot s → ↥S, if admissible (sites x) then weight w x else 0 := by
  let f := fun (K : Family) (x : Slot s → ↥S) => if realizes K (sites x) then weight w x else 0
  have e : potential B (quad S w) s = ∑ K ∈ groups B s, ∑ x, f K x :=
    sum_congr rfl fun K hk =>
      realized_weight S w (mem_powersetCard.mp (mem_filter.mp hk).1).2
  rw [e,sum_comm]
  refine sum_le_sum fun x _ => ?_
  by_cases a : ∃ K ∈ groups B s, realizes K (sites x)
  · obtain ⟨K,hk,e⟩ := a
    rw [sum_eq_single_of_mem K hk,ite_eq_left (show admissible (sites x) from
      ⟨K,(mem_filter.mp hk).2,e⟩)]
    · exact (ite_eq_left e).le
    · intro L _ ne
      exact ite_eq_right (fun t => ne ((rows_eq t).symm.trans (rows_eq e)))
  · have z : ∀ K ∈ groups B s, f K x = 0 :=
      fun K hk => ite_eq_right (fun e => a ⟨K,hk,e⟩)
    rw [sum_eq_zero z]
    split
    · exact prod_nonneg (fun i _ => hw _ (x i).property)
    · exact le_rfl

theorem weights_total {I : Type} [Fintype I] [DecidableEq I] {w : Point → ℝ}
    (hm : (∑ y ∈ S, w y) = 1) :
    (∑ x : I → ↥S, weight w x) = 1 := by
  have h : (∑ y : ↥S, w y) = 1 := by rw [univ_eq_attach, sum_attach, hm]
  have e := Fintype.prod_sum (fun (_ : I) (y : ↥S) => w y.val)
  unfold weight
  rw [← e]
  simp only [h,prod_const_one]

theorem weighted_count {w : Point → ℝ} (hw : ∀ y ∈ S, 0 ≤ w y)
    (hm : (∑ y ∈ S, w y) = 1) (s : ℕ) :
    (∑ x : Slot s → ↥S, if admissible (sites x) then weight w x else 0) *
      (Nat.factorial (4*s) : ℝ) ≤ 3^(4*s)*24^s := by
  let E := fun x : Slot s → ↥S => if admissible (sites x) then weight w x else 0
  let G := fun (x : Slot s → ↥S) (σ : Equiv.Perm (Slot s)) =>
    if admissible (shuffle σ (sites x)) then weight w x else 0
  have symm (σ : Equiv.Perm (Slot s)) : ∑ x, G x σ = ∑ x, E x := by
    refine Fintype.sum_equiv (Equiv.arrowCongr σ (Equiv.refl ↥S)) _ _ fun x => ?_
    change G x σ = E (shuffle σ x)
    have h : weight w (shuffle σ x) = weight w x :=
      Equiv.prod_comp σ.symm (fun i => w (x i))
    unfold E G
    rw [h]
    rfl
  have bound (x : Slot s → ↥S) : ∑ σ, G x σ ≤
      (3^(4*s)*24^s) * weight w x := by
    let U := univ.filter (fun σ : Equiv.Perm (Slot s) => admissible (shuffle σ (sites x)))
    have size : (U.card : ℝ) ≤ 3^(4*s)*24^s := by exact_mod_cast scan_count (sites x)
    have pos : 0 ≤ weight w x := prod_nonneg fun i _ => hw _ (x i).property
    apply le_trans _ (mul_le_mul_of_nonneg_right size pos)
    unfold G
    rw [← sum_filter,sum_const,nsmul_eq_mul]
  have total := sum_le_sum (s := univ) (fun x _ => bound x)
  rw [sum_comm] at total
  simp_rw [symm] at total
  rw [sum_const,card_univ,Fintype.card_perm,nsmul_eq_mul,← mul_sum,
    weights_total (I := Slot s) hm,mul_one,mul_comm] at total
  have size : Fintype.card (Slot s) = 4*s := by simp [Slot,mul_comm]
  rw [size] at total
  exact total

theorem partition_bound : PartitionBound := by
  intro S w hw hm t _ s _
  exact (mul_le_mul_of_nonneg_right (potential_probability hw (candidates S w t) s)
    (Nat.cast_nonneg _)).trans (weighted_count hw hm s)

/-- W7 在总稿真实使用的阈值下无条件成立。 -/
theorem sample_bound : SampleBound := sample_of_partition partition_bound

/-- 第六章加权弱网结论现在仅依赖分数刺穿界。 -/
theorem weak_upper_of_fractional (hF : FractionalBound)
    (S : Finset Point) (w : Point → ℝ) (hw : ∀ x ∈ S, 0 ≤ w x)
    (hm : (∑ x ∈ S, w x) = 1) {ε : ℝ} (he : 0 < ε) :
    ∃ U, WeakNet S w ε U ∧ (U.card : ℝ) ≤ 74/ε :=
  weak_upper_of_bounds hF sample_bound S w hw hm he

end
end EpsNets3D.Transversals

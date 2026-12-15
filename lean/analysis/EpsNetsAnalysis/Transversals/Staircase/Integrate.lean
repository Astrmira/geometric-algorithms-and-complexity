module

public import EpsNetsAnalysis.Transversals.Staircase.Payment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil

variable {ι : Type} {P : Finset ι} {Q : Set (Finset ι)}
  {k C B d γ z H : ℝ} {r : ι → ℝ}

-- 取衰减因子 z 使下一层的尺度增量由 d 次矩严格吸收。
theorem parameter (hd : 1 < d) :
    ∃ z H : ℝ, 0 < z ∧ z < 1 ∧ 0 < H ∧ 2 * (2^d+H) ≤ H * z * 2^d := by
  have ht : 2 < (2 : ℝ)^d := by
    simpa using Real.rpow_lt_rpow_of_exponent_lt (by norm_num : (1:ℝ)<2) hd
  let z : ℝ := (1+2/(2:ℝ)^d)/2
  have hz : 0 < z := by unfold z; positivity
  have he : z < 1 := by
    have h := (div_lt_one (by positivity : 0 < (2:ℝ)^d)).mpr ht
    unfold z
    linarith
  have hq : z * 2^d = ((2:ℝ)^d+2)/2 := by unfold z; field_simp
  have hl : 0 < z * 2^d - 2 := by linarith
  let H := 2*2^d/(z*2^d-2)
  have hx : H*(z*2^d-2) = 2*2^d := div_mul_cancel₀ _ hl.ne'
  refine ⟨z, H, hz, he, by unfold H; positivity, ?_⟩
  linarith only [hx]

theorem absorb {U V n : ℝ}
    (hk : 0 < k) (hC : 0 ≤ C) (hB : 0 < B)
    (hz : 0 < z) (hz' : z < 1) (hH : 0 < H)
    (hw : 2*(2^d+H) ≤ H*z*2^d) (hU : 0 ≤ U) (hV : V ≤ U)
    (hn : n ≤ U / B^d) :
    C*(2*B)/(k*z*(1-z))*(n+H*V/(2*B)^d) ≤ C*B/(k*(1-z))*(H*U/B^d) := by
  rw [Real.mul_rpow (by norm_num : (0:ℝ) ≤ 2) hB.le]
  have hz₁ := sub_pos.mpr hz'
  have hh : H*V/(2^d*B^d) ≤ H*U/(2^d*B^d) :=
    div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left hV hH.le) (by positivity)
  calc
    _ ≤ C*(2*B)/(k*z*(1-z))*(U/B^d+H*U/(2^d*B^d)) :=
      mul_le_mul_of_nonneg_left (add_le_add hn hh) (by positivity)
    _ ≤ _ := by
      have hw' : 2*(2^d+H) ≤ H*z*2^d := by assumption
      apply le_trans (le_of_eq (show _ = C*B*U/(k*z*(1-z)*2^d*B^d)*(2*(2^d+H)) by
        field_simp))
      apply le_trans (mul_le_mul_of_nonneg_left hw' (by positivity : 0 ≤ C*B*U/(k*z*(1-z)*2^d*B^d)))
      exact le_of_eq (by field_simp)

-- 只在收费不超过总预算时调用局部引理，因此逆 Ackermann 因子可在递归前固定。
def Limited (P : Finset ι) (Q : Set (Finset ι)) (r : ι → ℝ) (γ C cap : ℝ) : Prop :=
  ∀ S ⊆ P, ∀ B k : ℝ, γ ≤ B → 0 < k → (∀ i ∈ S, r i ≤ B) →
    C * B / k * S.card ≤ cap → Pays S Q k (C * B / k * S.card)

-- 单步只调用低层的几何估计。高层预算的系数使用剩余全部矩的同一个上界。
theorem by_layers (D : ℕ) (hk : 0 < k) (hC : 0 ≤ C) (hB : 0 < B)
    (hg : γ ≤ B) (hz : 0 < z) (hz' : z < 1) (hH : 0 < H)
    (hd : 1 < d) (hw : 2*(2^d+H) ≤ H*z*2^d)
    (hr : ∀ i ∈ P, 0 ≤ r i) (hm : ∀ i ∈ P, r i ≤ 2^D * B)
    {cap : ℝ} (hp : Limited P Q r γ C cap)
    (hc : C*B/(k*(1-z)) * (P.card + H*(∑ i ∈ P, r i ^ d)/B^d) ≤ cap) :
    Pays P Q k (C*B/(k*(1-z)) * (P.card + H*(∑ i ∈ P, r i ^ d)/B^d)) := by
  induction D generalizing P k B with
  | zero =>
    simp only [pow_zero,one_mul] at hm
    have hs : 0 ≤ ∑ i ∈ P, r i ^ d := sum_nonneg fun i hi => rpow_nonneg (hr i hi) d
    have hpz := sub_pos.mpr hz'
    have haux : C * B / k * P.card ≤ C*B/(k*(1-z)) * (P.card + H*(∑ i ∈ P, r i ^ d)/B^d) :=
      mul_le_mul (div_le_div_of_nonneg_left (by positivity) (by positivity)
        (by nlinarith only [hk,hz])) (le_add_of_nonneg_right (by positivity))
      (by positivity) (by positivity)
    exact enlarge (hp P (Subset.refl _) _ _ hg hk hm (haux.trans hc)) haux
  | succ D ih =>
    let T := above P r B
    have ht : T ⊆ P := filter_subset ..
    have hh : ∀ i ∈ T, 0 ≤ r i := fun i hi => hr i (ht hi)
    have hl : ∀ i ∈ T, r i ≤ 2^D * (2*B) := by
      intro i hi
      simpa only [pow_succ,mul_assoc] using hm i (ht hi)
    have hg1 : 0 ≤ ∑ i ∈ P, r i ^ d := sum_nonneg fun i hi => rpow_nonneg (hr i hi) d
    have hg2 : ∑ i ∈ T, r i ^ d ≤ ∑ i ∈ P, r i ^ d :=
      sum_le_sum_of_subset_of_nonneg ht (fun i hi _ => rpow_nonneg (hr i hi) d)
    have hg3 := above_card hB (by linarith : 0 ≤ d) hr
    have hx := absorb hk hC hB hz hz' hH hw hg1 hg2 hg3
    have hpos := sub_pos.mpr hz'
    have hleft : C*B/(k*(1-z))*(P \ T).card ≤ C*B/(k*(1-z))*P.card :=
      mul_le_mul_of_nonneg_left (Nat.cast_le.mpr (card_le_card sdiff_subset)) (by positivity)
    have hsum : C*B/(k*(1-z))*(P \ T).card +
        C*(2*B)/(k*z*(1-z))*(T.card+H*(∑ i ∈ T, r i ^ d)/(2*B)^d) ≤
        C*B/(k*(1-z))*(P.card+H*(∑ i ∈ P, r i ^ d)/B^d) := by
      rw [mul_add (C*B/(k*(1-z))) (P.card:ℝ)]
      exact add_le_add hleft hx
    have hs : 0 ≤ ∑ i ∈ T, r i ^ d := sum_nonneg fun i hi => rpow_nonneg (hh i hi) d
    have hur := ih (mul_pos hk hz) (show 0 < 2*B by positivity) (by linarith)
      hh hl (fun S hs => hp S (hs.trans ht))
      ((le_add_of_nonneg_left (by positivity)).trans (hsum.trans hc))
    have hvl := hp (P \ T) sdiff_subset B _ hg (mul_pos hk hpos) (fun _ hi => below hi)
      ((le_add_of_nonneg_right (by positivity)).trans (hsum.trans hc))
    exact join ht (by linarith) hvl hur hsum

theorem finite_depth (hB : 0 < B) (hr : ∀ i ∈ P, 0 ≤ r i) :
    ∃ D : ℕ, ∀ i ∈ P, r i ≤ 2^D*B := by
  obtain ⟨D,hD⟩ := pow_unbounded_of_one_lt ((∑ i ∈ P, r i) / B) (by norm_num : (1:ℝ)<2)
  exact ⟨D,fun i hi => (single_le_sum hr hi).trans ((div_lt_iff₀ hB).mp hD).le⟩

-- 对任意有限标号集，常数只依赖矩的指数。这里不需要幂次预算单调。
theorem capped_integral (hd : 1 < d) :
    ∃ A : ℝ, 0 < A ∧ ∀ (P : Finset ι) (Q : Set (Finset ι)) (r : ι → ℝ)
      (C γ B k : ℝ), 0 ≤ C → 0 < γ → γ ≤ B → 0 < k →
      (∀ i ∈ P, 0 ≤ r i) → (∑ i ∈ P, r i^d) ≤ P.card * B^d →
      Limited P Q r γ C (A*C*B/k*P.card) → Pays P Q k (A*C*B/k*P.card) := by
  obtain ⟨z,H,hz,hz',hH,hw⟩ := parameter hd
  have ha := sub_pos.mpr hz'
  refine ⟨(1+H)/(1-z), by positivity, ?_⟩
  intro P Q r C γ B k hC hγ hg hk hr he hp
  have hB := hγ.trans_le hg
  obtain ⟨D,hD⟩ := finite_depth hB hr
  have hl : H * (∑ i ∈ P, r i^d) / B^d ≤ H*P.card := by
    apply (div_le_iff₀ (by positivity)).mpr
    rw [mul_assoc]
    exact mul_le_mul_of_nonneg_left he hH.le
  have hc : C*B/(k*(1-z)) * (P.card + H*(∑ i ∈ P, r i ^ d)/B^d) ≤
      (1+H)/(1-z)*C*B/k*P.card := by
    calc
      _ ≤ C*B/(k*(1-z)) * (P.card + H*P.card) :=
          mul_le_mul_of_nonneg_left (add_le_add le_rfl hl) (by positivity)
      _ = _ := by field_simp
  exact enlarge (by_layers D hk hC hB hg hz hz' hH hd hw hr hD hp hc) hc

theorem integrate (hd : 1 < d) :
    ∃ A : ℝ, 0 < A ∧ ∀ (P : Finset ι) (Q : Set (Finset ι)) (r : ι → ℝ)
      (C γ B k : ℝ), 0 ≤ C → 0 < γ → γ ≤ B → 0 < k →
      (∀ i ∈ P, 0 ≤ r i) → (∑ i ∈ P, r i^d) ≤ P.card * B^d →
      AtScale P Q r γ C → Pays P Q k (A*C*B/k*P.card) := by
  obtain ⟨A,ha,h⟩ := capped_integral (ι := ι) hd
  refine ⟨A,ha,?_⟩
  intro P Q r C γ B k hC hγ hg hk hr he hp
  exact h P Q r C γ B k hC hγ hg hk hr he
    fun S hs B' k' hB hk' hu _ => hp S hs B' k' hB hk' hu

-- δ 先取 p 次根再分层。这一步允许分数次矩，包括小于一的指数。
theorem moment {p q : ℝ} (h : 1 < p*q) (hp : 0 < p) (hq : 0 < q) :
    ∃ A : ℝ, 0 < A ∧ ∀ (P : Finset ι) (Q : Set (Finset ι)) (δ : ι → ℝ)
      (C γ M k : ℝ), 0 ≤ C → 0 < γ → 0 ≤ M → 0 < k →
      (∀ i ∈ P, 0 ≤ δ i) → (∑ i ∈ P, δ i^q) ≤ P.card * M^q →
      AtScale P Q (fun i => δ i ^ p⁻¹) γ (C/γ) →
      Pays P Q k (A*C*(1+M^p⁻¹/γ)/k*P.card) := by
  obtain ⟨A,ha,ht⟩ := integrate (ι := ι) h
  refine ⟨A, ha, ?_⟩
  intro P Q δ C γ M k hC hγ hM hk hδ he hs
  have hh : (∑ i ∈ P, (δ i ^ p⁻¹) ^ (p*q)) ≤ P.card * (γ+M^p⁻¹)^(p*q) := by
    calc
      _ = ∑ i ∈ P, δ i^q := by
        refine sum_congr rfl fun i hi => ?_
        rw [← rpow_mul (hδ i hi), inv_mul_cancel_left₀ hp.ne']
      _ ≤ _ := he.trans (mul_le_mul_of_nonneg_left (by
        have hn : M^q = (M^p⁻¹)^(p*q) := by rw [← rpow_mul hM,inv_mul_cancel_left₀ hp.ne']
        rw [hn]
        exact rpow_le_rpow (by positivity) (le_add_of_nonneg_left hγ.le) (mul_pos hp hq).le)
        (by positivity))
  refine enlarge (ht P Q _ _ _ _ _ (by positivity) hγ (le_add_of_nonneg_right (by positivity))
    hk (fun i hi => rpow_nonneg (hδ i hi) _) hh hs) ?_
  exact le_of_eq (by field_simp)

end
end EpsNets3D.Transversals.Staircase

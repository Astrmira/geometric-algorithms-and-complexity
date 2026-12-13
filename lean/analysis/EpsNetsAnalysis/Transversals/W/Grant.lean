module

public import EpsNetsAnalysis.Transversals.W.Transfer

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

variable {k : ℕ} {ν : Money I} {r : I → ℝ}

def quota (z : Stops l) (k : ℕ) (ν : Money I) (r : I → ℝ) (S : I) (d : Bool) :=
  gate (z.idx S ≤ k) (r S * center z (k+3) ν S d) / (192*(width (k+3):ℝ))

def grant (z : Stops l) (k : ℕ) (ν : Money I) (r : I → ℝ) : Money I :=
  fun S p => match p with
  | none => gate (z.idx S = k) (r S - ∑ d, quota z k ν r S d)
  | some d => quota z k ν r S d

theorem cost_pos (k : ℕ) : (0:ℝ) < 192*(width k:ℝ) := by
  have : (0:ℝ) < width k := by exact_mod_cast wp k
  positivity

theorem grant_rule (z : Stops l) (k : ℕ) (ν : Money I) (r : I → ℝ) (S : I) (d : Bool) :
    grant z k ν r S (some d) * (192*(width (k+3):ℝ)) =
      gate (z.idx S ≤ k) (r S * center z (k+3) ν S d) :=
  div_mul_cancel₀ _ (cost_pos _).ne'

theorem quota_limit (n : Budget z (k+3) ν) (S : I) (h : 0 ≤ r S) :
    (∑ d, quota z k ν r S d) ≤ r S := by
  by_cases hs : z.idx S ≤ k
  · have hc := (sum_le_sum (s := univ) (fun d _ => center_le n.wallet S d)).trans
      (n.all S (by omega))
    apply le_of_mul_le_mul_right _ (cost_pos (k+3))
    rw [sum_mul]
    simp_rw [show ∀ d, quota z k ν r S d * (192*(width (k+3):ℝ)) =
      r S * center z (k+3) ν S d from fun d => (grant_rule z k ν r S d).trans (gate_on hs _)]
    rw [← mul_sum]
    exact mul_le_mul_of_nonneg_left hc h
  · simpa only [quota,gate_off hs,zero_div,sum_const_zero] using h

theorem grant_pos (n : Budget z (k+3) ν) {S : I} (h : 0 ≤ r S) (p : Kind) :
    0 ≤ grant z k ν r S p := by
  cases p with
  | none => exact gate_nonneg _ (sub_nonneg.mpr (quota_limit n S h))
  | some d =>
    exact div_nonneg (gate_nonneg _ (mul_nonneg h (center_pos n.wallet S d))) (cost_pos _).le

theorem paid_grant (n : Budget z (k+3) ν) {S : I} (h : 0 ≤ r S) :
    paid (grant z k ν r) S ≤ r S ∧ (z.idx S = k → paid (grant z k ν r) S = r S) := by
  simp only [paid,Fintype.sum_option,grant]
  by_cases he : z.idx S = k
  · rw [gate_on he];constructor
    · linarith
    · intros;ring
  · rw [gate_off he,zero_add]
    exact ⟨quota_limit n S h,fun h' => (he h').elim⟩

theorem grant_cut (z : Stops l) (k : ℕ) (ν : Money I) (r : I → ℝ) {S}
    (h : k < z.idx S) : paid (grant z k ν r) S = 0 := by
  simp only [paid,Fintype.sum_option,grant,quota,gate_off (not_le.mpr h),
    gate_off (ne_of_gt h),zero_div,sum_const_zero,add_zero]

theorem wallet_void (n : Wallet z k ν) (h : g.D < 4*width k) (S : I) (p : Kind) :
    ν S p = 0 :=
  le_antisymm (le_of_not_gt fun e => (not_le.mpr h) (n.scale S p e)) (n.pos S p)

theorem grant_budget (n : Budget z (k+3) ν) (hr : ∀ S, 0 ≤ r S) (hu : ∀ S, r S ≤ 1) :
    Budget z k (grant z k ν r) := by
  have bound : Link z k (grant z k ν r) ν := by
    intro S d
    rw [grant_rule]
    have hp := center_pos n.wallet S d
    exact (gate_le _ (mul_nonneg (hr S) hp)).trans (mul_le_of_le_one_left hp (hu S))
  apply descend _ n bound
  have live (S p) (h : 0 < grant z k ν r S p) : z.idx S ≤ k := by
    by_contra! e
    have hn := not_le.mpr e
    have he := ne_of_gt e
    cases p <;> simp [grant,quota,gate_off hn,gate_off he] at h
  have base (S) (h : 0 < grant z k ν r S none) : z.idx S = k := by
    by_contra e
    simp [grant,gate_off e] at h
  refine ⟨fun S p => grant_pos n (hr S) p,
    fun S => (paid_grant n (hr S)).1.trans (hu S),live,base,?_⟩
  intro S p h
  cases p with
  | none => rw [← base S h];exact z.bound S
  | some d =>
    by_contra! e
    have w := wm (show k ≤ k+3 by omega)
    have he := wallet_void n.wallet (by omega)
    have hc : center z (k+3) ν S d = 0 := by simp [center,he]
    exact (mul_pos h (cost_pos (k+3))).not_ge ((bound S d).trans hc.le)

end
end EpsNets3D.Transversals.W

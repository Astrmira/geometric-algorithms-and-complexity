module

public import EpsNetsAnalysis.WordShift
public import EpsNetsAnalysis.BlockCount

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


abbrev Plane := ℝ × ℝ
abbrev Oval := SemiAxisEllipse2 ℝ

def Realizes (d : ℕ) (S : Finset Cell) (E : Finset Label) (p : Label → Plane)
    (F : Cell → Oval) :=
  ∀ q ∈ S, ∀ x ∈ labels d, x ∉ E → (hit d q x ↔ (F q).contains (p x))

theorem polar_budget {b h k p : ℕ} [NeZero b] (hk : b ≤ 2^k)
    (size : (h+1)*b^h ≤ 2^p) {x : Label → Plane} {F : Cell → Oval} {z : Plane}
    (geo : Realizes ((k+1)*h) (cells ((k+1)*h)) ∅ x F)
    (pole : ∀ q ∈ cells ((k+1)*h), (F q).contains z) :
    (b^h*b)*(h+1) ≤ 2^12*(b^h*b) + (p+1)^12*((h+1)*b^h) := by
  have a : (univ : Finset (Site b h)).card = (h+1)*b^h := by
    simp [Site,Word]
  have c : (univ : Finset (Path b h)).card = b^h*b := by
    simp [Path,Word]
  have t := BlockCount.polar (R := visit) (P := (univ : Finset (Site b h)))
    (S := (univ : Finset (Path b h))) (a.le.trans size) visit_unique z (x ∘ node k) (F ∘ leaf k)
    (fun q => pole _ (enc_mem hk _ _)) (fun q i =>
      (visit_iff hk q i).trans (geo _ (enc_mem hk _ _) _ (node_label hk i) (by simp)))
  simpa only [BlockCount.wt,visits,sum_const,smul_eq_mul,a,c] using t

theorem polar_obstruction {b h k p : ℕ} [NeZero b] (hk : b = 2^k) (n : 1 ≤ h)
    (size : h+1 ≤ 2^14) (lo : 2*2^12 ≤ h+1) (hp : p = k*h+14)
    (hc : 2*(p+1)^12 < b) :
    ∃ d : ℕ, 1 ≤ d ∧ ∀ (x : Label → Plane) (F : Cell → Oval) (z : Plane),
      Realizes d (cells d) ∅ x F → (∀ q ∈ cells d, (F q).contains z) → False := by
  refine ⟨(k+1)*h,by exact Nat.mul_pos (Nat.succ_pos _) n,?_⟩
  intro x F z geo pole
  have s : (h+1)*b^h ≤ 2^p := by
    rw [hp,pow_add,pow_mul,← hk,Nat.mul_comm]
    exact Nat.mul_le_mul_left _ size
  have u := polar_budget hk.le s geo pole
  have l := Nat.mul_le_mul_right (b^h*b) lo
  have bpos : 0 < b := NeZero.pos _
  have r := Nat.mul_lt_mul_of_pos_right hc (by positivity : 0 < (h+1)*b^h)
  linarith only [l,r,u]

/-- 公共内点的障碍是固定的有限子表，证明不需要渐近的序列极值定理。 -/
theorem no_pole :
    ∃ d : ℕ, 1 ≤ d ∧ ∀ (x : Label → Plane) (F : Cell → Oval) (z : Plane),
      Realizes d (cells d) ∅ x F → (∀ q ∈ cells d, (F q).contains z) → False :=
  polar_obstruction (k := 256) (b := 2^256) (p := 256*8192+14) (h := 8192) rfl
    (by decide) (by decide) (by decide) rfl (by norm_num)

end
end EpsNets3D.DenseGrid

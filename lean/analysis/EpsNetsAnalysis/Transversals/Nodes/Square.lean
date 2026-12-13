module

public import EpsNetsAnalysis.Transversals.Nodes.Base

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem quad_nonneg (j i : ℕ) : 0 ≤ quadFactor j i := div_nonneg (sq_nonneg _) (abs_nonneg _)

theorem full_product (v : j ∈ Icc 1 b) :
    (∏ i ∈ (Icc 1 b).erase j,quadFactor j i) ≤ 2 := by
  have p : 0 < (j:ℝ) := Nat.cast_pos.mpr (mem_Icc.mp v).1
  have e : (Icc 1 b).erase j = Ico 1 j ∪ Ioc j b := by
    ext i
    simp only [mem_Icc,mem_erase,mem_union,mem_Ico,mem_Ioc] at *
    omega
  have o : Disjoint (Ico 1 j) (Ioc j b) :=
    disjoint_left.mpr fun _ a b => (mem_Ico.mp a).2.not_ge (mem_Ioc.mp b).1.le
  have a : (∏ i ∈ (Icc 1 b).erase j,before j i) = ∏ i ∈ Ioc j b,before j i := by
    rw [e,prod_union o,left_prod,one_mul]
  have c : tailRatio j j=1/2 := by unfold tailRatio;field_simp;ring
  have h := prod_erase_mul (Icc 1 b) (tailRatio j) v
  rw [c] at h
  have g : (∏ i ∈ Icc 1 b,tailRatio j i) ≤ ∏ i ∈ Icc 1 (b-j),tailRatio j i := by
    refine prod_le_prod_of_subset_of_le_one₀ (fun i t => ?_) (fun i _ => by unfold tailRatio;positivity) ?_
    · rw [mem_Icc] at t ⊢;omega
    intro i _ _
    rw [tailRatio,div_le_iff₀ (by positivity)]
    linarith
  simp only [fact,prod_mul_distrib,a]
  have f := mul_le_mul_of_nonneg_left (h.le.trans g)
    (prod_nonneg (s:=Ioc j b) (f:=before j) (fun i _ => by unfold before;positivity))
  rw [right_prod] at f
  linarith

end
end EpsNets3D.Transversals.Rank

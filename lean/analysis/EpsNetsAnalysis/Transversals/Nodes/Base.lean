module

public import EpsNetsAnalysis.Transversals.Rank.Lagrange

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

def before (j i : ℕ) := (i:ℝ)/|(i:ℝ)-j|
def tailRatio (j i : ℕ) := (i:ℝ)/(i+(j:ℝ))
def quadFactor (j i : ℕ) := (i:ℝ)^2/|(i:ℝ)^2-(j:ℝ)^2|

theorem fact (i j : ℕ) : quadFactor j i = before j i * tailRatio j i := by
  rw [quadFactor,before,tailRatio,sq_sub_sq,abs_mul,abs_of_nonneg
    (show 0 ≤ (i:ℝ)+j by positivity),div_mul_div_comm,sq]
  ring

theorem left_prod (j : ℕ) : (∏ i ∈ Ico 1 j,before j i) = 1 := by
  have e : (∏ i ∈ Ico 1 j, |(i:ℝ)-j|) = ∏ i ∈ Ico 1 j,(i:ℝ) := by
    refine prod_bij' (fun i _ => j-i) (fun i _ => j-i) ?_ ?_ ?_ ?_ ?_
    all_goals intro i h;obtain ⟨u,v⟩ := mem_Ico.mp h
    · rw [mem_Ico];omega
    · rw [mem_Ico];omega
    · omega
    · omega
    rw [abs_sub_comm,abs_of_nonneg (sub_nonneg.mpr (by exact_mod_cast v.le) : 0 ≤ (j:ℝ)-i),
      Nat.cast_sub v.le]
  have p : 0 < ∏ i ∈ Ico 1 j,(i:ℝ) := prod_pos fun i h =>
    Nat.cast_pos.mpr (mem_Ico.mp h).1
  simp only [before,prod_div_distrib,e,div_self p.ne']

theorem right_prod (j b : ℕ) :
    (∏ i ∈ Ioc j b,before j i) * ∏ i ∈ Icc 1 (b-j),tailRatio j i = 1 := by
  have e : (∏ i ∈ Ioc j b,before j i) = ∏ i ∈ Icc 1 (b-j),before j (i+j) := by
    refine prod_bij' (fun i _ => i-j) (fun i _ => i+j) ?_ ?_ ?_ ?_ ?_
    all_goals simp only [mem_Icc,mem_Ioc];intros
    all_goals first | omega | congr 1;omega
  rw [e,←prod_mul_distrib]
  refine prod_eq_one fun i h => ?_
  have a : (0:ℝ) < i := Nat.cast_pos.mpr (mem_Icc.mp h).1
  simp only [before,tailRatio,Nat.cast_add,add_sub_cancel_right,abs_of_pos a]
  field_simp

end
end EpsNets3D.Transversals.Rank

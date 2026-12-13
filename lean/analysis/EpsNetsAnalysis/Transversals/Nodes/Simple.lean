module

public import EpsNetsAnalysis.Transversals.Nodes.Square
public import EpsNetsAnalysis.Transversals.Nodes.Factor

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

def grid (D B i : ℕ) := D*(1+B*i^2)
def surcharge (B i : ℕ) := 1/((B:ℝ)*i^2)+1

theorem simple_prod {B : ℕ} (h : 0 < B) (q : A ⊆ Icc 1 b) :
    ∏ i ∈ A,surcharge B i ≤ Real.exp (2/(B:ℝ)) := by
  unfold surcharge
  refine (prod_le_prod₀ (s:=A) (fun i _ => by positivity)
    (fun i _ => Real.add_one_le_exp (1/((B:ℝ)*i^2)))).trans ?_
  rw [←Real.exp_sum,Real.exp_le_exp]
  calc
    _ = (∑ i ∈ A,1/(i:ℝ)^2)/(B:ℝ) := by
      rw [sum_div]
      exact sum_congr rfl fun _ _ => by ring
    _ ≤ _ := by
      apply div_le_div_of_nonneg_right _ (by positivity)
      exact (sum_le_sum_of_subset_of_nonneg q (fun _ _ _ => by positivity)).trans
        (by simpa using recip (m:=1) (by decide) b)

theorem grid_inj {D B : ℕ} (d : 0 < D) (h : 0 < B) :
    Function.Injective (grid D B) := by
  intro i j e
  unfold grid at e
  have k := Nat.eq_of_mul_eq_mul_left d e
  have w := Nat.eq_of_mul_eq_mul_left h (Nat.add_left_cancel k)
  nlinarith

theorem simple_factor {D B : ℕ} (d : 0 < D) (h : 0 < B) (v : 0 < i) (j : ℕ) :
    |((grid D B i:ℝ)-0)/((grid D B i:ℝ)-grid D B j)| =
      quadFactor j i*surcharge B i := by
  have m : (0:ℝ) < D := by exact_mod_cast d
  have n : (0:ℝ) < B := by exact_mod_cast h
  have o : (0:ℝ) < i := by exact_mod_cast v
  rw [sub_zero]
  unfold grid
  push_cast
  rw [show (D:ℝ)*(1+B*i^2)-D*(1+B*j^2)= D*B*((i:ℝ)^2-j^2) by ring,
    abs_div,abs_of_pos (show 0 < (D:ℝ)*(1+B*i^2) by positivity),abs_mul,abs_of_pos (mul_pos m n)]
  unfold quadFactor surcharge
  by_cases w : (i:ℝ)^2-(j:ℝ)^2=0
  · simp [w]
  have := abs_pos.mpr w
  field_simp

theorem at_zero {D B : ℕ} (d : 0 < D) (h : 0 < B) (b : ℕ) :
    |coeff (Icc 0 b) (grid D B) 0 0| ≤ Real.exp (2/(B:ℝ)) := by
  rw [coeff,abs_prod,show (Icc 0 b).erase 0 = Icc 1 b by
    ext;simp only [mem_erase,mem_Icc];omega]
  refine le_trans (le_of_eq ?_) (simple_prod (b:=b) h (Subset.refl _))
  apply prod_congr rfl
  intro i e
  have v : 0 < i := (mem_Icc.mp e).1
  have p : 0 < (i:ℝ) := by exact_mod_cast v
  rw [Nat.cast_zero,simple_factor d h v 0,quadFactor]
  simp [abs_of_pos (sq_pos_of_pos p),div_self (sq_pos_of_pos p).ne']

end
end EpsNets3D.Transversals.Rank

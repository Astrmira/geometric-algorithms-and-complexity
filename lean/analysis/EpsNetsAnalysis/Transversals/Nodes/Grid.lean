module

public import EpsNetsAnalysis.Transversals.Nodes.Simple

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

variable {D B : ℕ}

theorem positive_slot (d : 0 < D) (h : 0 < B) (g : j ∈ Icc 1 b) :
    |coeff (Icc 0 b) (grid D B) 0 j| ≤ 2*Real.exp (2/(B:ℝ))*(1/(B*(j:ℝ)^2)) := by
  have v : 0 < j := (mem_Icc.mp g).1
  have t : (0:ℝ) < j := by exact_mod_cast v
  have p : (0:ℝ) < B := by exact_mod_cast h
  have l : (0:ℝ) < D := by exact_mod_cast d
  rw [coeff,abs_prod,show (Icc 0 b).erase j = insert 0 ((Icc 1 b).erase j) by
    ext;simp only [mem_erase,mem_Icc,mem_insert];omega,prod_insert (by simp)]
  have z : |((grid D B 0:ℝ)-↑(0:ℕ))/((grid D B 0:ℝ)-grid D B j)| = 1/(B*(j:ℝ)^2) := by
    simp only [grid,Nat.cast_add,Nat.cast_mul,Nat.cast_pow,Nat.cast_one,Nat.cast_zero,
      zero_pow (by decide : 2 ≠ 0),mul_zero,add_zero,mul_one,sub_zero]
    rw [show (D:ℝ)-D*(1+B*j^2) = -(D*(B*j^2)) by ring,abs_div,abs_neg,abs_of_pos l,
      abs_of_pos (by positivity)]
    field_simp
  rw [z,mul_comm]
  apply mul_le_mul_of_nonneg_right _ (by positivity)
  have u := prod_nonneg (s:=(Icc 1 b).erase j) (f:=surcharge B) fun i _ => by
    unfold surcharge;positivity
  apply le_trans _ (mul_le_mul (full_product g) (simple_prod (b:=b) h (erase_subset j _)) u
    (by norm_num))
  rw [←prod_mul_distrib]
  exact le_of_eq (prod_congr rfl fun i e => by
    rw [Nat.cast_zero,simple_factor d h (mem_Icc.mp (mem_erase.mp e).2).1 j])

theorem simple_bound (d : 0 < D) (h : 0 < B) (b : ℕ) :
    (∑ j ∈ Icc 0 b,|coeff (Icc 0 b) (grid D B) 0 j|) ≤ Real.exp (6/(B:ℝ)) := by
  let E := Real.exp (2/(B:ℝ))
  have g := Real.exp_pos (2/(B:ℝ))
  have a : (∑ j ∈ Icc 1 b,|coeff (Icc 0 b) (grid D B) 0 j|) ≤ 2*E*(2/(B:ℝ)) := by
    apply (sum_le_sum (s:=Icc 1 b) (fun j t => positive_slot d h t)).trans
    rw [←mul_sum]
    apply mul_le_mul_of_nonneg_left _ (by positivity)
    calc
      _ = (∑ i ∈ Icc 1 b,1/(i:ℝ)^2)/(B:ℝ) := by
        rw [sum_div]
        exact sum_congr rfl fun _ _ => by ring
      _ ≤ _ := div_le_div_of_nonneg_right (by simpa using recip (m:=1) (by decide) b) (by positivity)
  have m := add_le_add (at_zero d h b) a
  have t : (∑ i ∈ Icc 0 b,|coeff (Icc 0 b) (grid D B) 0 i|) =
      |coeff (Icc 0 b) (grid D B) 0 0| + ∑ i ∈ Icc 1 b,|coeff (Icc 0 b) (grid D B) 0 i| := by
    rw [←sum_insert (f:=fun i => |coeff (Icc 0 b) (grid D B) 0 i|) (by simp : 0 ∉ Icc 1 b),show insert 0 (Icc 1 b) = Icc 0 b from by
      ext;simp only [mem_insert,mem_Icc];omega]
  rw [t]
  refine m.trans ?_
  calc
    _ = Real.exp (2/(B:ℝ))*(4/(B:ℝ)+1) := by unfold E;ring
    _ ≤ Real.exp (2/(B:ℝ))*Real.exp (4/(B:ℝ)) :=
      mul_le_mul_of_nonneg_left (Real.add_one_le_exp _) g.le
    _ = _ := by rw [←Real.exp_add];congr 1;ring

end
end EpsNets3D.Transversals.Rank

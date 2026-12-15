module

public import EpsNetsAnalysis.Transversals.Progress.Bernstein

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

abbrev Coef := ℕ → ℕ

def hom {R : Type} [CommSemiring R] (d : ℕ) (a : Coef) (x y : R) :=
  ∑ i ∈ range (d+1), (a i : R)*x^i*y^(d-i)
def conv (d e : ℕ) (a b : Coef) (k : ℕ) :=
  ∑ i ∈ range (d+1), ∑ j ∈ range (e+1), if k = i+j then a i*b j else 0
def edge (a b i : ℕ) := if i = 0 then a else b

variable {R : Type} [CommSemiring R]

theorem hom_edge (a b : ℕ) (x y : R) :
    hom 1 (edge a b) x y = a*y + b*x := by
  simp [hom,edge,sum_range_succ]

theorem hom_zero (d : ℕ) (x y : R) : hom d (fun _ => 0) x y = 0 := by
  simp [hom]

theorem hom_c (a : ℕ) (x y : R) : hom 0 (fun _ => a) x y = a := by
  simp [hom]

theorem hom_add (d : ℕ) (a b : Coef) (x y : R) :
    hom d (fun i => a i + b i) x y = hom d a x y + hom d b x y := by
  simp [hom,Nat.cast_add,add_mul,sum_add_distrib]

theorem hom_scale (d c : ℕ) (a : Coef) (x y : R) :
    hom d (fun i => c*a i) x y = (c:R)*hom d a x y := by
  simp only [hom,Nat.cast_mul,mul_sum,mul_assoc]

theorem hom_mul (d e : ℕ) (a b : Coef) (x y : R) :
    hom (d+e) (conv d e a b) x y = hom d a x y * hom e b x y := by
  simp only [hom,conv,Nat.cast_sum,sum_mul,mul_sum]
  rw [sum_comm]
  conv_rhs => rw [sum_comm]
  apply sum_congr rfl
  intro i hi
  rw [sum_comm]
  apply sum_congr rfl
  intro j hj
  have hi' := mem_range.mp hi
  have hj' := mem_range.mp hj
  rw [sum_eq_single_of_mem (i+j) (mem_range.mpr (by omega))]
  · simp only [ite_true,Nat.cast_mul,show d+e-(i+j) = d-i+(e-j) by omega,pow_add]
    ring
  · intro k _ hk
    simp [hk]

theorem mag_hom (d : ℕ) (a : Coef) {i : ℕ} (h : i ≤ d) : a i ≤ hom d a 1 (1:ℕ) := by
  simp only [hom,Nat.cast_id,one_pow,mul_one]
  exact single_le_sum (f:=a) (fun j _ => Nat.zero_le _) (mem_range.mpr (by omega))

end
end EpsNets3D.Transversals.Records

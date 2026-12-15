module

public import EpsNetsAnalysis.Transversals.Proof19.BlockJoin

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}

def eval (D : (I → F) → ℝ) : Exp I :=
  (monomials I).constr ℝ fun S => block S D

theorem eval_X (S : Finset I) (D : (I → F) → ℝ) : eval D (X S) = block S D := by
  rw [eval,←mono_eq,(monomials I).constr_basis]

theorem eval_unit (D : (I → F) → ℝ) : eval D 1 = D 0 := by
  rw [←X_empty,eval_X]
  simp [block,show ∀ a : I → F, mask ∅ a = 0 from fun a => by ext;simp [mask]]

def impulse (a : I → F) : (I → F) → ℝ := fun b => if a = b then 1 else 0

def coeff (f : Act I) (a : I → F) := eval (impulse a) f

theorem eval_sum (D : (I → F) → ℝ) (f : Act I) :
    eval D f = ∑ a, coeff f a * D a := by
  induction f using extend with
  | m S =>
    simp only [coeff,eval_X,block,←avg_mul,←avg_sum]
    simp [impulse,ite_mul]
  | add f g h k =>
    rw [map_add,h,k]
    simp only [coeff,map_add,add_mul,sum_add_distrib]
  | sc c f h =>
    rw [map_smul,h]
    simp only [coeff,map_smul,smul_eq_mul,←mul_sum,mul_assoc]

theorem eval_add (D H : (I → F) → ℝ) (f : Act I) :
    eval (fun a => D a + H a) f = eval D f + eval H f := by
  simp only [eval_sum,mul_add,sum_add_distrib]

theorem eval_scale (r : ℝ) (D : (I → F) → ℝ) (f : Act I) :
    eval (fun a => r * D a) f = r * eval D f := by
  simp only [eval_sum,mul_sum]
  apply sum_congr rfl;intro a _;ring

theorem eval_pair (D : (I → F) → ℝ) (f g : Act I) :
    eval D (f*g) = eval (fun a => eval (fun b => D (a-b)) g) f := by
  induction f using extend with
  | m S =>
    induction g using extend with
    | m T =>
      simp only [X_mul,eval_X]
      rw [←join]
      apply avg_congr;intro a
      simp only [sub_eq_add_neg]
      exact (reflection T (fun b => D (mask S a+b))).symm
    | add g h p q =>
      rw [mul_add,map_add,p,q]
      simp only [map_add,eval_add]
    | sc c g p =>
      rw [mul_smul_comm,map_smul,p]
      simp only [map_smul,smul_eq_mul,eval_scale]
  | add f h p q => rw [add_mul,map_add,p,q,map_add]
  | sc c f p => rw [smul_mul_assoc,map_smul,p,map_smul]

end
end EpsNets3D.Transversals.Hard.Code

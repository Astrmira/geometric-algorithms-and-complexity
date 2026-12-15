module

public import EpsNetsAnalysis.Transversals.Proof19.MomentState

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

theorem eval_mul_X (S : Finset I) (D : (I → F) → ℝ) (g : Act I) :
    eval D (X S*g) = block S (fun a => eval (fun b => D (a+b)) g) := by
  induction g using extend with
  | m T => simp only [X_mul,eval_X,join]
  | add f g p q =>
    rw [mul_add,map_add,p,q]
    simp only [block,avg,map_add,sum_add_distrib,add_div]
  | sc c f p =>
    rw [mul_smul_comm,map_smul,p]
    simp only [block,avg,map_smul,smul_eq_mul,←mul_sum,mul_div_assoc]

theorem bit_pair (D : (I → F) → ℝ) (i j : I) :
    eval D (bit i*bit j) = avg fun x => avg fun y => D (atom i x + atom j y) := by
  rw [bit,eval_mul_X,single]
  simp only [on_bit]

/-- 每个非零向量只在一个方向出现，零向量则多出现域的阶数次。 -/
theorem projective_sum (R : F → F → ℝ) :
    avg (R 0) + ∑ t, avg (fun x => R x (t*x)) =
      R 0 0 + Fintype.card F * avg (fun x => avg (R x)) := by
  have k (x : F) : (∑ t, R x (t*x)) =
      (∑ y, R x y) + if x = 0 then Fintype.card F * R 0 0 - ∑ y, R 0 y else 0 := by
    by_cases h : x = 0
    · simp [h]
    rw [ite_eq_right h,add_zero]
    exact Equiv.sum_comp (Equiv.mulRight₀ x h) (R x)
  have w : (∑ t, ∑ x, R x (t*x)) =
      (∑ x, ∑ y, R x y) + (Fintype.card F * R 0 0 - ∑ y, R 0 y) := by
    rw [sum_comm];simp only [k,sum_add_distrib,Fintype.sum_ite_eq']
  have z : (Fintype.card F:ℝ) ≠ 0 := by exact_mod_cast (Fintype.card_pos (α:=F)).ne'
  simp only [avg,←sum_div,w]
  field_simp;ring

end
end EpsNets3D.Transversals.Hard.Code

module

public import EpsNetsAnalysis.Transversals.Oct16.Tilt

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

def alignment (f e : Word b) := ∑ i,dot (unit (f i)) (unit (e i))

/-- 按方向计费，和格子的纵向索引无关。 -/
def charge (f e : Word b) :=
  2*exp (tilt*alignment f e)/(ratio^29)^b

theorem charge_nn (f e : Word b) : 0 ≤ charge f e := by
  have := ratio_pos
  unfold charge
  positivity

theorem charge_one {f e : Word b} (a : b/2-(1:ℝ)/8 ≤ alignment f e) :
    1 ≤ charge f e := by
  have p := ratio_pos
  have m : (ratio^29)^b ≤ 2*exp (tilt*alignment f e) := by
    rw [←half_price,←exp_nat_mul]
    apply le_trans _ (mul_le_mul_of_nonneg_right tiny_price.le (exp_pos _).le)
    rw [←exp_add,exp_le_exp]
    linarith only [mul_le_mul_of_nonneg_left a tilt_pos.le]
  exact (one_le_div (by positivity)).mpr m

theorem charge_sum (f : Word b) :
    (∑ e,charge f e) = Fintype.card (Word b) * (2/base^b) := by
  let g (i : Fin b) (e : Dir) := exp (tilt*dot (unit (f i)) (unit e))
  have h (e : Word b) : exp (tilt*alignment f e) = ∏ i,g i (e i) := by
    rw [alignment,mul_sum,exp_sum]
  have z (i : Fin b) : (∑ e,g i e)=8*mean := one_mean (f i)
  simp only [charge,h,←sum_div,←mul_sum]
  rw [←Fintype.prod_sum g]
  simp only [z,prod_const,card_univ,Fintype.card_fin,Fintype.card_fun,Word,Dir,Nat.cast_pow,
    Nat.cast_ofNat,mul_pow,base,div_pow]
  have := ratio_pos
  have := mean_pos
  field_simp

theorem uniform (a : Fin b) (f : Dir) :
    8 * (∑ e : Word b, if e a = f then (1:ℝ) else 0) = Fintype.card (Word b) := by
  let g (i : Fin b) (d : Dir) : ℝ := if i=a then (if d=f then 1 else 0) else 1
  have q (e : Word b) :
      (if e a=f then (1:ℝ) else 0) = ∏ i,g i (e i) := by
    rw [prod_eq_single_of_mem a (mem_univ _)]
    · simp [g]
    intro i _ n
    simp [g,n]
  have h (i : Fin b) : (∑ d,g i d) = if i=a then 1 else 8 := by
    by_cases n : i=a <;> simp [g,n,Dir]
  simp_rw [q]
  rw [←Fintype.prod_sum g]
  simp only [h]
  rw [←prod_erase_mul _ _ (mem_univ a)]
  have e : (∏ i ∈ univ.erase a, if i=a then (1:ℝ) else 8) = 8^(b-1) := by
    rw [prod_congr rfl (g:=fun _ => (8:ℝ)) (fun i h => ite_eq_right (mem_erase.mp h).1),
      prod_const,card_erase_of_mem (mem_univ _),card_univ,Fintype.card_fin]
  rw [e,ite_eq_left rfl,mul_one,←pow_succ',Nat.sub_add_cancel (by have := a.isLt;omega : 1 ≤ b)]
  simp [Word,Dir]

end
end EpsNets3D.Transversals.Oct16

module

public import EpsNetsAnalysis.Transversals.Oct16.Direction

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

def order : Dir → Dir → Dir := ![![0,2,4,6,7,5,1,3],
    ![1,3,5,7,4,6,0,2],
    ![2,0,6,4,5,7,1,3],
    ![3,1,7,5,6,4,0,2],
    ![4,6,0,2,1,3,5,7],
    ![5,7,1,3,2,0,4,6],
    ![6,4,2,0,3,1,5,7],
    ![7,5,3,1,0,2,4,6]]

def standard : Dir → ℤ := ![29,-29,20,-20,21,-21,0,0]

theorem lookup :
    (∀ e i j, order e i = order e j → i=j) ∧
    (∀ e i, gram e (order e i) = standard i) := by
  decide +kernel

def ratio : ℝ := 101/99
def tilt := 58*log ratio
def average (n : ℕ) := (ratio^n+(ratio^n)⁻¹)/2
def mean := (1+average 40+average 42+average 58)/4
def base := ratio^29/mean

theorem ratio_pos : 0 < ratio := by norm_num [ratio]
theorem tilt_pos : 0 < tilt := mul_pos (by norm_num) (log_pos (by norm_num [ratio]))
theorem mean_pos : 0 < mean := by
  have := ratio_pos
  unfold mean average
  positivity

theorem base_bounds : 1 < base ∧ base < 2 := by
  norm_num [base,mean,average,ratio]

theorem half_price : exp (tilt/2) = ratio^29 := by
  rw [show tilt/2=29*log ratio by unfold tilt;ring,
    show (29:ℝ)=(29:ℕ) by norm_num,exp_nat_mul,exp_log ratio_pos]

theorem tiny_price : exp (tilt/8) < 2 := by
  have p : exp (tilt/8)^4 < 2^4 := by
    rw [←exp_nat_mul,show (4:ℕ)*(tilt/8)=tilt/2 by push_cast;ring,half_price]
    norm_num [ratio]
  exact lt_of_not_ge (fun h => p.not_ge (pow_le_pow_left₀ (by norm_num) h _))

theorem price (e f : Dir) :
    exp (tilt*dot (unit e) (unit f)) = ratio^(2*gram e f : ℤ) := by
  rw [gram_value,show ratio^(2*gram e f : ℤ) = exp (((2*gram e f : ℤ):ℝ)*log ratio) by
    rw [←log_zpow,exp_log (zpow_pos ratio_pos _)]]
  unfold tilt
  congr 1
  push_cast
  ring

theorem one_mean (e : Dir) :
    (∑ f,exp (tilt*dot (unit e) (unit f))) = 8*mean := by
  have h : Function.Injective (order e) := fun a b => lookup.1 e a b
  let p := Equiv.ofBijective (order e) (Finite.injective_iff_bijective.mp h)
  rw [←Equiv.sum_comp p]
  simp only [price,show ⇑p = order e by rfl,lookup.2]
  norm_num [Fin.sum_univ_succ,standard,mean,average,zpow_neg]
  ring

end
end EpsNets3D.Transversals.Oct16

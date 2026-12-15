module

public import EpsNetsAnalysis.Transversals.DHJ.Block

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


def flag (p : Prop) : ℝ := if p then 1 else 0

@[simp] theorem yes {p : Prop} (h : p) : flag p=1 := ite_eq_left h
@[simp] theorem no {p : Prop} (h : ¬p) : flag p=0 := ite_eq_right h

theorem flag_nn (p : Prop) : 0 ≤ flag p := by unfold flag;split <;> norm_num
theorem flag_le (p : Prop) : flag p ≤ 1 := by unfold flag;split <;> norm_num

variable [Fintype X] [Nonempty X] [Fintype Y] [Nonempty Y]

abbrev av (f : X → ℝ) := (Law.uniform X).avg f
def den (U : X → Prop) := av (fun x => flag (U x))
abbrev size (X : Type) [Fintype X] : ℝ := Fintype.card X

theorem size_pos (X : Type) [Fintype X] [Nonempty X] : 0 < size X := by
  unfold size;positivity

theorem av_eq (f : X → ℝ) : av f = (∑ x,f x)/size X := by
  simp only [av,Law.avg,Law.uniform,←mul_sum,size,div_eq_inv_mul]

theorem av_le {f g : X → ℝ} (h : ∀ x,f x ≤ g x) : av f ≤ av g := Law.avg_le _ h

theorem av_upper {f : X → ℝ} (h : ∀ x,f x ≤ u) : av f ≤ u :=
  (av_le h).trans_eq (Law.avg_const _ _)

theorem av_lower {f : X → ℝ} (h : ∀ x,u ≤ f x) : u ≤ av f :=
  (Law.avg_const _ _).symm.trans_le (av_le h)

theorem swap (f : X → Y → ℝ) : av (fun x => av (f x))=av (fun y => av (fun x => f x y)) :=
  Law.avg_swap _ _ f

theorem split_av [Fintype A] [Nonempty A] [Fintype I] [Fintype J]
    (f : (I ⊕ J → A) → ℝ) :
    av f=av (fun x => av (fun y => f (join x y))) := by
  let e := Equiv.sumArrowEquivProdArrow I J A
  rw [av_eq]
  simp_rw [av_eq,div_eq_mul_inv,←sum_mul]
  have a : size (I ⊕ J → A)=size (I → A)*size (J → A) := by
    unfold size
    rw [Fintype.card_congr e,Fintype.card_prod,Nat.cast_mul]
  have b : (∑ z,f z) = ∑ x : I → A,∑ y : J → A,f (join x y) := by
    rw [←Fintype.sum_prod_type' (fun x y => f (join x y))]
    exact Fintype.sum_equiv e _ _ (fun z => congrArg f (decompose z).symm)
  rw [a,b,mul_inv_rev, mul_assoc]

theorem den_eq (U : X → Prop) : den U=(univ.filter U).card/size X := by
  rw [den,av_eq]
  simp [flag]

theorem den_le (U : X → Prop) : den U ≤ 1 := av_upper fun x => flag_le (U x)

theorem den_nn (U : X → Prop) : 0 ≤ den U := av_lower fun x => flag_nn (U x)

end
end EpsNets3D.Transversals.DHJ

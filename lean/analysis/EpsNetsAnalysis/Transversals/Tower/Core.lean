module

public import EpsNetsAnalysis.Transversals.Tower.Pay

@[expose] public section

namespace EpsNets3D.Transversals.Tower
noncomputable section
open scoped Classical
open Finset

open Real Packet Nav

variable {A B X L I J W V Z : Type} {k d n : ℕ} {s t p q ξ : ℝ} {r : Rates ξ}
  [Fintype X] [Fintype L] [Fintype I] [Fintype J] [Fintype W] [Fintype V]
  [DecidableEq I] [DecidableEq J] [DecidableEq L] [DecidableEq X] [DecidableEq W]

variable (T : Model r k X L) (f : W → I → J)


abbrev Token (I J L : Type) := I × J × L
abbrev Site (I J W : Type) [Fintype I] (T : Model r k X L) :=
  Token I J L ⊕ (W × Test I T)

def marked (i : Token I J L) (z : W × Test I T) :=
  f z.1 i.1 = i.2.1 ∧ i.2.2 ∈ T.G.hit z.2.val.1 (z.2.val.2 i.1)

def accepts : Site I J W T → Site I J W T → Prop
  | .inl _,.inl _ => True
  | .inl a,.inr z => marked T f a z
  | .inr _,_ => False

def admits : Site I J W T → Site I J W T → Prop
  | .inl _,.inl _ => True
  | .inl a,.inr z => marked T f a z
  | .inr _,.inl _ => True
  | .inr x,.inr y => x.1=y.1

def congestion (f : W → I → J) (s : ℝ) :=
  ∀ i j,((univ.filter (fun w => f w i=j)).card:ℝ) ≤ s

def labelFee (S : Finset (Site I J W T)) (w : W) : ℝ :=
  ∑ i : I, ∑ l : L,pick S (.inl (i,f w i,l))

def queryFee (S : Finset (Site I J W T)) (w : W) : ℝ :=
  ∑ z : Test I T,pick S (.inr (w,z))

def labelSum (S : Finset (Site I J W T)) : ℝ :=
  ∑ i : Token I J L,pick S (.inl i)

def querySum (S : Finset (Site I J W T)) : ℝ :=
  ∑ z : W × Test I T,pick S (.inr z)

variable {T f} {S : Finset (Site I J W T)}

omit [DecidableEq I] [DecidableEq L] [DecidableEq X] [DecidableEq W] in
theorem bill (h : congestion f s) :
    ∑ w,labelFee T f S w ≤ s * labelSum T S := by
  unfold labelFee labelSum
  rw [sum_comm,Fintype.sum_prod_type,mul_sum]
  apply sum_le_sum
  intro i _
  rw [Fintype.sum_prod_type]
  let g (j : J) := ∑ l : L,pick S (.inl (i,j,l))
  have e (w : W) : g (f w i) = ∑ j,if f w i = j then g j else 0 := by simp
  change ∑ w,g (f w i) ≤ s * ∑ j,g j
  rw [sum_congr rfl (fun w _ => e w),sum_comm,mul_sum]
  apply sum_le_sum
  intro j _
  rw [←sum_filter,sum_const,nsmul_eq_mul]
  exact mul_le_mul_of_nonneg_right (h _ _) (sum_nonneg fun _ _ => by
    unfold pick;split <;> norm_num)

omit [DecidableEq J] [DecidableEq L] [DecidableEq X] [DecidableEq W] in
theorem exact_bill (S : Finset (Site I J W T)) :
    labelSum T S + (∑ w,queryFee T S w) = S.card := by
  rw [← pick_sum,Fintype.sum_sum_type]
  unfold labelSum queryFee
  exact congrArg (_ + ·) (Fintype.sum_prod_type (fun z : W × Test I T => pick S (.inr z))).symm

end
end EpsNets3D.Transversals.Tower

module

public import EpsNetsAnalysis.Transversals.Vander.Matrix
public import Mathlib.Analysis.Calculus.Deriv.MeanValue

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


def used (P : ℝ[X]) (x : ℝ) := (derivative P).roots.toFinset.filter fun y => y ≤ x
def tick (P : ℝ[X]) (x : ℝ) := (used P x).card

theorem index (h : P.natDegree ≤ b) (x : ℝ) : tick P x ≤ b :=
  (card_filter_le ..).trans ((Multiset.toFinset_card_le _).trans
    ((card_roots' _).trans ((natDegree_derivative_le _).trans ((Nat.sub_le ..).trans h))))

theorem regular (h : derivative P ≠ 0) (v : tick P a=tick P d)
    (e : x ∈ Set.Ioo a d) : (derivative P).eval x ≠ 0 := by
  intro z
  have r : used P a ⊂ used P d := by
    refine ⟨?_,?_⟩
    · intro y t
      obtain ⟨b,r⟩ := mem_filter.mp t
      exact mem_filter.mpr ⟨b,r.trans (e.1.trans e.2).le⟩
    intro y
    have u : x ∈ used P d := mem_filter.mpr
      ⟨Multiset.mem_toFinset.mpr ((mem_roots h).mpr z),e.2.le⟩
    exact e.1.not_ge (mem_filter.mp (y u)).2
  exact (card_lt_card r).ne v

theorem sign (h : derivative P ≠ 0) (r : tick P a=tick P d) :
    (∀ x ∈ Set.Ioo a d,0 < (derivative P).eval x) ∨
    (∀ x ∈ Set.Ioo a d,(derivative P).eval x < 0) := by
  by_contra! w
  obtain ⟨⟨x,v,c⟩,⟨y,t,l⟩⟩ := w
  have p := (derivative P).differentiable.continuous
  rcases le_total x y with e|e
  · obtain ⟨z,k,m⟩ := intermediate_value_Icc e p.continuousOn (Set.mem_Icc.mpr ⟨c,l⟩)
    exact regular h r (x:=z) ⟨v.1.trans_le k.1,k.2.trans_lt t.2⟩ m
  obtain ⟨z,k,m⟩ := intermediate_value_Icc' e p.continuousOn (Set.mem_Icc.mpr ⟨c,l⟩)
  exact regular h r (x:=z) ⟨t.1.trans_le k.1,k.2.trans_lt v.2⟩ m

theorem direction (h : derivative P ≠ 0) (v : tick P a=tick P d) :
    StrictMonoOn (fun x => P.eval x) (Set.Icc a d) ∨
    StrictAntiOn (fun x => P.eval x) (Set.Icc a d) := by
  rcases sign h v with r|r
  · left
    apply strictMonoOn_of_deriv_pos (convex_Icc ..) P.differentiable.continuous.continuousOn
    simpa only [Polynomial.deriv,interior_Icc] using r
  right
  apply strictAntiOn_of_deriv_neg (convex_Icc ..) P.differentiable.continuous.continuousOn
  simpa only [Polynomial.deriv,interior_Icc] using r

end
end EpsNets3D.Transversals.Turns

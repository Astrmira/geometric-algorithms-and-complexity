module

public import EpsNetsAnalysis.Transversals.Rank.Evals

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

omit [Fintype I] in
theorem annihilate (h : ∀ S : Finset I,S.card ≤ n → E (X S)=0) (e : Low n f) :
    E f=0 := by
  induction e with
  | monoX S l => exact h S l
  | add _ _ a b => rw [map_add,a,b,zero_add]
  | smul _ _ a => rw [map_smul,a,smul_zero]

structure Repr (E : Exp I) (B n : ℕ) (w : Finset I → ℝ) : Prop where
  tail : ∀ S : Finset I,B < S.card → w S=0
  eq : ∀ {f : Act I},Low n f → E f = ∑ S,w S*f S

theorem decompose (B n : ℕ) (h : ∀ S : Finset I,B < S.card → S.card ≤ n → E (X S)=0) :
    ∃ w, Repr E B n w := by
  induction B generalizing E with
  | zero =>
    let w := fun S : Finset I => if S=∅ then E 1 else 0
    refine ⟨w,fun S v => ite_eq_right (card_pos.mp v |>.ne_empty),fun {f} a => ?_⟩
    have t : ∀ S : Finset I,S.card ≤ n → (E-evals univ w) (X S)=0 := by
      intro S s
      rcases S.eq_empty_or_nonempty with rfl|u
      · simp [evals_apply,w]
      rw [LinearMap.sub_apply,evals_apply,sum_eq_single ∅]
      · simp [h _ (card_pos.mpr u) s,X,u.ne_empty]
      · intro T _ v;simp [w,v]
      simp
    exact sub_eq_zero.mp (annihilate t a)
  | succ B ih =>
    let M := (univ : Finset I).powersetCard (B+1)
    let v := fun S => E (X S)
    let L := E-evals M v
    have y : ∀ S : Finset I,B < S.card → S.card ≤ n → L (X S)=0 := by
      intro S a b
      rw [show L (X S)=_ from LinearMap.sub_apply E (evals M v) _,sub_eq_zero]
      unfold M
      rw [on_layer _ _ a]
      by_cases l : S.card=B+1
      · simp [l,v]
      simp [l,h _ (by omega) b]
    obtain ⟨w,j⟩ := ih y
    let p := fun S => w S + (if S ∈ M then v S else 0)
    refine ⟨p,?_,?_⟩
    · intro S t
      have r : S ∉ M := fun a => t.ne' (mem_powersetCard.mp a).2
      simp [p,r,j.tail S (by omega)]
    intro f a
    have e := j.eq a
    have s : E f - ∑ S ∈ M,v S*f S = ∑ S,w S*f S := e
    simp only [p,add_mul,ite_mul,zero_mul,sum_add_distrib,←sum_filter]
    rw [show univ.filter (· ∈ M) = M by ext; simp]
    linarith

end
end EpsNets3D.Transversals.Rank

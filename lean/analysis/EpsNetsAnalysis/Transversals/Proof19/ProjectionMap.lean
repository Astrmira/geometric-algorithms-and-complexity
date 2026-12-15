module

public import EpsNetsAnalysis.Transversals.Proof19.GapFamily

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Send
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J K U V : Type} {t d : ℕ} {u : U} {S T : Finset U}
  {p : Finset I → Finset U} {E : Exp I} {G : Exp U} {R : I → J → Prop} {Q : U → V → Prop}

def pull (p : Finset I → Finset U) : Act U →+* Act I where
  toFun f := fun S => f (p S)
  map_one' := rfl
  map_zero' := rfl
  map_mul' _ _ := rfl
  map_add' _ _ := rfl

def Simple (p : Finset I → Finset U) :=
  ∀ u, pull p (bit u) = 0 ∨ pull p (bit u) = 1 ∨ ∃ i, pull p (bit u) = bit i

theorem pushed (p : Finset I → Finset U) (E : Exp I) (f : Act U) :
    push p E f = E (pull p f) := rfl

theorem pull_bit (p : Finset I → Finset U) (u : U) (A : Finset I) :
    pull p (bit u) A = if u ∈ p A then 1 else 0 := bit_apply _ _

theorem product (S : Finset U) : X S = ∏ u ∈ S,bit u := by
  induction S using Finset.induction_on with
  | empty => simp
  | insert a s n ih => rw [prod_insert n,←ih,mul_comm,X_bit]

theorem Simple.degree (h : Simple p) {f : Act U} (a : Low d f) : Low d (pull p f) := by
  induction a with
  | monoX S m =>
    rw [product,map_prod]
    refine Low.raise (Low.prod (fun i _ => ?_)) m
    rcases h i with v|v|⟨k,v⟩ <;> rw [v]
    · exact .zero _
    · exact .one _
    exact .bit _
  | add _ _ i j => rw [map_add];exact i.add j
  | smul r _ i => exact Low.smul r i

theorem Simple.state (h : Simple p) (a : State E t) : State (push p E) t := by
  refine ⟨by rw [pushed,map_one,a.unit],fun l => ?_⟩
  rw [pushed,map_pow];exact a.psd (h.degree l)

end
end EpsNets3D.Transversals.Hard.Send

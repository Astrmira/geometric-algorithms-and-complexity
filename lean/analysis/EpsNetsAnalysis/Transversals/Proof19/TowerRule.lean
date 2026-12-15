module

public import EpsNetsAnalysis.Transversals.Proof19.ArcModel

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : V → Space d} {s : V}

abbrev Block (I J : Type) := Core I J ⊕ Unit
abbrev Node (I J K : Type) := Block I J ⊕ K

def base (i : Core I J) : Node I J K := .inl (.inl i)
def hub : Node I J K := .inl (.inr ())
def sol (r : K) : Node I J K := .inr r

/-- 只规定转移需要的比较。其余点对可以随输入改变。 -/
structure Rule (R : I → J → Prop) (x : Node I J K → Space d) : Prop where
  distinct : Function.Injective x
  forced : ∀ r y, step x (sol r) y hub ↔ y = hub
  external : ∀ r r', r ≠ r' → step x (sol r) hub (sol r')
  returnTo : ∀ i r, step x (base i) hub (sol r)
  core : ∀ r y i, step x (sol r) y (base i) ↔ ∃ u, y = base u ∧ scheme R u i

theorem sol_hub (r : K) : (sol r : Node I J K) ≠ hub := by simp [sol,hub]
theorem sol_base (r : K) (i : Core I J) : (sol r : Node I J K) ≠ base i := by simp [sol,base]
theorem hub_base (i : Core I J) : (hub : Node I J K) ≠ base i := by simp [hub,base]

theorem base_inj : Function.Injective (base (I:=I) (J:=J) (K:=K)) :=
  fun _ _ e => Sum.inl.inj (Sum.inl.inj e)

def chosen (A : Finset I) : Finset (Node I J K) :=
  insert hub ((onlySets A).image base)

theorem port (i : I) : Send.pull (chosen (J:=J) (K:=K)) (bit (base (.inl i))) = bit i := by
  ext A;simp [Send.pull_bit,chosen,base,hub,onlySets]

theorem on : Send.pull (chosen (I:=I) (J:=J) (K:=K)) (bit hub) = 1 := by
  ext A;simp [Send.pull_bit,chosen]

theorem off (j : J) : Send.pull (chosen (I:=I) (K:=K)) (bit (base (.inr j))) = 0 := by
  ext A;simp [Send.pull_bit,chosen,base,hub,onlySets]

theorem passive (r : K) : Send.pull (chosen (I:=I) (J:=J)) (bit (sol r)) = 0 := by
  ext A;simp [Send.pull_bit,chosen,base,hub,sol]

end
end EpsNets3D.Transversals.Hard.Tower

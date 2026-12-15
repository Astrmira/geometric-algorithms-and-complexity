module

public import EpsNetsAnalysis.Transversals.Proof19.TowerCopy

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : Node I J K → Space d} {s : V}
variable [Fintype I] [Fintype J] [Fintype K]

theorem sol_cost (a : State E t) :
    push (chosen (J:=J) (K:=K)) E cost = E cost + 1 := by
  rw [Send.push_cost]
  simp only [Node,Block,Core,Fintype.sum_sum_type,Fintype.sum_unique]
  change ((∑ i, E (Send.pull chosen (bit (base (J:=J) (K:=K) (.inl i))))) +
    (∑ j : J, E (Send.pull chosen (bit (base (K:=K) (.inr j))))) +
    E (Send.pull chosen (bit (hub (J:=J) (K:=K))))) +
    (∑ r : K, E (Send.pull chosen (bit (sol (J:=J) r)))) = _
  simp only [port,on,off,passive,a.unit,map_zero,sum_const_zero,add_zero]
  rw [cost_sum,map_sum]

def support : Block I J → Finset (Node I J K)
  | .inl _ => univ.image Sum.inl
  | .inr _ => univ

theorem Rule.fixed_cover (b : Rule R x) (a : Block I J) :
    Cover (outgoing x (.inl a)) (support a) := by
  intro z
  cases a with
  | inr u => exact ⟨z.val,mem_univ _,direct b.distinct _ z⟩
  | inl i =>
    rcases z with ⟨a|r,n⟩
    · exact ⟨.inl a,mem_image_of_mem _ (mem_univ _),direct b.distinct _ ⟨_,n⟩⟩
    exact ⟨hub,mem_image_of_mem _ (mem_univ _),b.returnTo i r⟩

theorem support_mass :
    (∑ s : Block I J, (support (K:=K) s).card) =
      Fintype.card (Block I J)^2 + Fintype.card K := by
  have h (i : Core I J) : (support (K:=K) (.inl i)).card = Fintype.card (Block I J) := by
    rw [support,card_image_of_injective _ Sum.inl_injective,card_univ]
  rw [Fintype.sum_sum_type]
  simp only [h]
  simp only [sum_const,card_univ,smul_eq_mul,support]
  simp only [Node,Block,Fintype.card_sum,Fintype.card_unit]
  ring

end
end EpsNets3D.Transversals.Hard.Tower

module

public import EpsNetsAnalysis.Transversals.Proof19.Request

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Send
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J K U V : Type} {t d : ℕ} {u : U} {S T : Finset U}
  {p : Finset I → Finset U} {E : Exp I} {G : Exp U} {R : I → J → Prop} {Q : U → V → Prop}

/-- 新的每一列或者已有固定命中，或者包含一份源列。复制变量时不要求不同列互不相交。 -/
def Copies (R : I → J → Prop) (Q : U → V → Prop) (p : Finset I → Finset U) :=
  ∀ v, (∃ u, Q u v ∧ pull p (bit u) = 1) ∨
    ∃ (j : J) (a : I → U), Function.Injective a ∧ (∀ i, pull p (bit (a i)) = bit i) ∧
      ∀ i, R i j → Q (a i) v

theorem lift [Fintype I] [Fintype U] (h : Simple p) (c : Copies R Q p)
    (g : Relax R t true E) : Relax Q t true (push p E) := by
  have w := h.state g.toState
  have b (v : V) : Request (push p E) t (req Q v) := by
    obtain ⟨i,r,s⟩|⟨j,a,e,u,y⟩ := c v
    · exact (always s _ _).extend w (singleton_subset_iff.mpr (mem_req.mpr r))
    refine (copied h g j a e u).extend w ?_
    intro u k
    obtain ⟨i,f,rfl⟩ := mem_image.mp k
    exact mem_req.mpr (y i (mem_req.mp f))
  exact ⟨w,fun v => (b v).1,w.bounds,fun _ v => (b v).2⟩

theorem push_cost [Fintype U] (p : Finset I → Finset U) (E : Exp I) :
    push p E cost = ∑ u, E (pull p (bit u)) := by rw [cost_sum,pushed,map_sum,map_sum]

end
end EpsNets3D.Transversals.Hard.Send

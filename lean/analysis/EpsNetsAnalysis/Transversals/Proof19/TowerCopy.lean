module

public import EpsNetsAnalysis.Transversals.Proof19.TowerCost

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : Node I J K → Space d} {s : V}

theorem simple_sol : Send.Simple (chosen (I:=I) (J:=J) (K:=K)) := by
  rintro (((i|j)|⟨⟩)|r)
  · exact .inr (.inr ⟨i,port i⟩)
  · exact .inl (off _)
  · exact .inr (.inl on)
  exact .inl (passive _)

theorem Rule.copy [Nonempty J] (b : Rule R x) (r : K) :
    Send.Copies R (outgoing x (sol r)) chosen := by
  rintro ⟨(i|⟨⟩)|u,h⟩
  · let e : I → Node I J K := fun i => base (.inl i)
    have q : Function.Injective e := base_inj.comp Sum.inl_injective
    rcases i with i|j
    · exact .inr ⟨Classical.arbitrary J,e,q,port,fun i _ =>
        (b.core _ _ _).mpr ⟨_,rfl,trivial⟩⟩
    exact .inr ⟨j,e,q,port,fun i z => (b.core _ _ _).mpr ⟨_,rfl,z⟩⟩
  · exact .inl ⟨hub,(b.forced _ _).mpr rfl,on⟩
  exact .inl ⟨hub,b.external r u (by rintro rfl;exact h rfl),on⟩

end
end EpsNets3D.Transversals.Hard.Tower

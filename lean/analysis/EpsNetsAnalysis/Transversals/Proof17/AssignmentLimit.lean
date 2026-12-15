module

public import EpsNetsAnalysis.Transversals.Proof17.OriginalTable

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster

/-- 只收集本节限定构造中的三点可覆盖实例。 -/
def instanceGaps : Set ℝ := {z | ∃ (I : Type) (_ : Fintype I) (x : I → Space 3)
    (f : Choice) (p : Arc → Center) (kind : I → Kind) (S : Finset I),
    Function.Injective x ∧ Nav.Valid x ∧ Realized f p ∧ Collinear f p ∧
    Witnesses (Eucl x) kind f ∧ Cover (Eucl x) S ∧ S.card ≤ 3 ∧ gap (Eucl x) = z}

theorem examples (m : ℕ) [NeZero m] : ratio m ∈ instanceGaps := by
  obtain ⟨x,h,u,_,i,t,q⟩ := Cluster.rational m
  have s := u.solvable
  obtain ⟨S,k,l⟩ := s.attains
  refine ⟨Node m,inferInstance,x,original,baseCenter,originalKind,S,i,u,base_realized,
    two_points two_original _,original_targets h.table,k,(l.trans t).le,?_⟩
  rw [gap,t,q,div_div_eq_mul_div,Nat.cast_ofNat]
  rfl

theorem orientation_supremum : IsLUB instanceGaps (33/14) := by
  constructor
  · rintro _ ⟨I,fi,x,f,p,k,S,_,_,a,b,c,d,e,rfl⟩
    exact (limit_of_family a b c d e).2
  intro z h
  by_contra! l
  obtain ⟨m,u,v⟩ := ((Cluster.limit.eventually (lt_mem_nhds l)).and (eventually_gt_atTop 0)).exists
  have : NeZero m := ⟨v.ne'⟩
  exact u.not_ge (h (examples m))

end
end EpsNets3D.Transversals.Records.Assign

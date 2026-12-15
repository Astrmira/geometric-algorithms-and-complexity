module

public import EpsNetsAnalysis.Transversals.Proof19.FaceRestrict

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Face
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Hard.Grid Moment
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {u : Core I J → ℝ} {B : Core I J → Core I J → ℝ}

def fractional (T : Core I J → Core I J → Prop) := sInf {a : ℝ |
  ∃ u, Zero u ∧ Feasible T u ∧ (∑ i,u i) = a}

def second (T : Core I J → Core I J → Prop) := sInf {a : ℝ |
  ∃ u B, Zero u ∧ SA T u B ∧ (∑ i,u i) = a}

def positive (T : Core I J → Core I J → Prop) := sInf {a : ℝ |
  ∃ u B, Zero u ∧ SA T u B ∧ PSD u B ∧ (∑ i,u i) = a}

variable [Nonempty J]

theorem fractional_eq (R : I → J → Prop) : fractional (scheme R) = lp R := by
  unfold fractional lp
  congr 1
  ext a
  constructor
  · rintro ⟨u,z,f,r⟩
    exact ⟨_,feasible z f,(reduce_sum z).symm.trans r⟩
  rintro ⟨w,f,r⟩
  exact ⟨_,zeroed w,fill_feasible Sum.inl_injective (all f),
    (fill_sum Sum.inl_injective w).trans r⟩

theorem second_eq (R : I → J → Prop) : second (scheme R) = sa R := by
  unfold second sa
  congr 1
  ext a
  constructor
  · rintro ⟨u,B,z,f,r⟩
    exact ⟨_,_,shrink z f,(reduce_sum z).symm.trans r⟩
  rintro ⟨w,Y,f,r⟩
  exact ⟨_,_,zeroed w,extend f,(fill_sum Sum.inl_injective w).trans r⟩

theorem positive_eq (R : I → J → Prop) : positive (scheme R) = sdp R := by
  unfold positive sdp
  congr 1
  ext a
  constructor
  · rintro ⟨u,B,z,f,q,r⟩
    exact ⟨_,_,shrink z f,shrink_psd q,(reduce_sum z).symm.trans r⟩
  rintro ⟨w,Y,f,q,r⟩
  exact ⟨_,_,zeroed w,extend f,embed_psd Sum.inl_injective q,
    (fill_sum Sum.inl_injective w).trans r⟩

end
end EpsNets3D.Transversals.Hard.Face

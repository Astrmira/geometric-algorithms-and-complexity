module

public import EpsNetsAnalysis.TwoB.CircleHard

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset

open Upper Filter Topology

variable {u v l h ρ ε : ℝ}

def Defeats (l h u v ρ ε : ℝ) (S : Finset Pt) :=
  ∀ N ⊆ S, cheap ε N.card →
    ∃ E : Family l h u v ρ,
      ε*S.card < ((S.filter E.val.contains).card:ℝ) ∧
      (∀ p ∈ S, radialSq E.val p ≠ 1) ∧ ∀ p ∈ N, 1 < radialSq E.val p

theorem Example.defeats (T : Example ε) (p : T.I → Pt) (F : T.J → Family l h u v ρ)
    (a : Placed u v ρ p)
    (w : ∀ i j, strictMatch ((T.Q i).2 < (T.C j).eval (T.Q i).1) (F j).val (p i)) :
    Defeats l h u v ρ ε (T.S.image p) := by
  intro N s z
  obtain ⟨R,sub,rfl⟩ := subset_image_iff.mp s
  rw [card_image_of_injective _ a.inj] at z
  obtain ⟨j,A,b,k,m,n⟩ := T.bad R sub z
  have u : A.image p ⊆ (T.S.image p).filter (F j).val.contains := by
    intro q e
    obtain ⟨i,hi,rfl⟩ := mem_image.mp e
    exact mem_filter.mpr ⟨mem_image_of_mem p (b hi),
      (radial_lt _ _).mp ((w i j).1 (m i hi))⟩
  have v := card_le_card u
  rw [card_image_of_injective _ a.inj] at v
  refine ⟨F j,?_,?_,?_⟩
  · rw [card_image_of_injective _ a.inj]
    exact k.trans_le (Nat.cast_le.mpr v)
  · intro q e
    obtain ⟨i,_,rfl⟩ := mem_image.mp e
    exact (em _).elim (fun d => ((w i j).1 d).ne) (fun d => ((w i j).2 d).ne')
  · intro q e
    obtain ⟨i,hi,rfl⟩ := mem_image.mp e
    exact (w i j).2 (n i hi)

theorem Defeats.lower {S N : Finset Pt} {d : Bool} (b : Defeats l h u v ρ ε S)
    (w : StrongNet (query l h u v ρ d) ε S N) :
    (invAck (1/ε):ℝ) < 1600000*ε*N.card := by
  by_contra! a
  obtain ⟨E,j,_,z⟩ := b N w.1 a
  have inc : S.filter E.val.contains ⊆ S.filter (query l h u v ρ d E) := by
    intro x e
    obtain ⟨u,g⟩ := mem_filter.mp e
    have m := (radial_lt _ _).mpr g
    exact mem_filter.mpr ⟨u,by cases d; exact m; exact m.le⟩
  obtain ⟨x,s,k⟩ := w.2 E (j.trans_le (Nat.cast_le.mpr (card_le_card inc)))
  cases d
  · exact (z _ s).not_ge (le_of_lt k)
  · exact (z _ s).not_ge k

/-- 点集位于给定小邻域，每个点由正系数线性函数唯一暴露。
    每个预算内候选网都有一个无触边反例，四个参数同时靠近预定值。 -/
theorem local_failure (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v)
    (b : 0 < ρ) (ep : 0 < ε) (eu : ε < 1) :
    ∃ S : Finset Pt, S.Nonempty ∧ Prominent u v ρ S ∧ Defeats l h u v ρ ε S := by
  obtain ⟨T⟩ := hard ep eu
  obtain ⟨p,F,a,g⟩ := table T.Q T.C hu hv lo hi b
  exact ⟨T.S.image p,T.pos.image _,a.image _,T.defeats p F a g⟩

theorem local_lower (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v)
    (b : 0 < ρ) (ep : 0 < ε) (eu : ε < 1) :
    ∃ S : Finset Pt, S.Nonempty ∧ Prominent u v ρ S ∧
      ∀ (d : Bool) N, StrongNet (query l h u v ρ d) ε S N →
        (invAck (1/ε):ℝ) < 1600000*ε*N.card := by
  obtain ⟨S,s,g,m⟩ := local_failure hu hv lo hi b ep eu
  exact ⟨S,s,g,fun _ _ => m.lower⟩

end
end EpsNets3D.TwoB.Patch

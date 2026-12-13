module

public import EpsNetsAnalysis.TwoB.SmoothScale

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

def universal (F : ℝ → ℝ) :=
  ∀ {I J : Type} [Fintype I] [Fintype J] (Q : I → Pt) (C : J → CubicPoly)
    {u v l h ρ δ : ℝ}, 0 < u → 0 < v → l*v < u → u < h*v → 0 < ρ → 0 < δ →
    represented (pattern Q C) u v l h ρ δ F

/-- 一次选定光滑函数。每张可实现的有限三次式表，在任意短的正参数段上
    都有严格实现。改变参考半轴只需对同一条曲线作对角线性变换。 -/
theorem smooth_patterns : ∃ F : ℝ → ℝ, flat F ∧ universal F := by
  obtain ⟨F,a,t⟩ := visit_all
  refine ⟨F,a,?_⟩
  intro I J i j Q C u v l h ρ δ hu hv lo hi p d
  obtain ⟨k,b⟩ := scale_size hu hv lo hi p d
  exact (coded_visit Q C (t (coded Q C) k)).scale hu hv b

theorem universal.failure {F : ℝ → ℝ} (z : universal F)
    {u v l h ρ δ ε : ℝ} (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v)
    (b : 0 < ρ) (d : 0 < δ) (ep : 0 < ε) (eu : ε < 1) :
    ∃ S : Finset Pt, S.Nonempty ∧ Prominent u v ρ S ∧ (∀ p ∈ S, onGraph F u v δ p) ∧
      Defeats l h u v ρ ε S := by
  obtain ⟨T⟩ := hard ep eu
  obtain ⟨p,E,a,g,w⟩ := z T.Q T.C hu hv lo hi b d
  refine ⟨T.S.image p,T.pos.image _,a.image _,?_,T.defeats p E a w⟩
  intro x m
  obtain ⟨i,_,rfl⟩ := mem_image.mp m
  exact g i

theorem smooth_failure :
    ∃ F : ℝ → ℝ, ContDiff ℝ ∞ F ∧ (∀ t ≤ 0, F t = 0) ∧
      ∀ u v l h ρ δ ε : ℝ, 0 < u → 0 < v → l*v < u → u < h*v →
      0 < ρ → 0 < δ → 0 < ε → ε < 1 →
      ∃ S : Finset Pt, S.Nonempty ∧ Prominent u v ρ S ∧ (∀ p ∈ S, onGraph F u v δ p) ∧
        Defeats l h u v ρ ε S := by
  obtain ⟨F,⟨c,f⟩,z⟩ := smooth_patterns
  exact ⟨F,c,f,fun _ _ _ _ _ _ _ => z.failure⟩

theorem smooth_lower :
    ∃ F : ℝ → ℝ, ContDiff ℝ ∞ F ∧ (∀ t ≤ 0, F t = 0) ∧
      ∀ u v l h ρ δ ε : ℝ, 0 < u → 0 < v → l*v < u → u < h*v →
      0 < ρ → 0 < δ → 0 < ε → ε < 1 →
      ∃ S : Finset Pt, S.Nonempty ∧ Prominent u v ρ S ∧ (∀ p ∈ S, onGraph F u v δ p) ∧
        ∀ (d : Bool) N, StrongNet (query l h u v ρ d) ε S N →
          (invAck (1/ε):ℝ) < 1600000*ε*N.card := by
  obtain ⟨F,c,f,b⟩ := smooth_failure
  refine ⟨F,c,f,?_⟩
  intro u v l h ρ δ ε hu hv lo hi p d ep eu
  obtain ⟨S,m,q,w,g⟩ := b u v l h ρ δ ε hu hv lo hi p d ep eu
  exact ⟨S,m,q,w,fun _ _ => g.lower⟩

end
end EpsNets3D.TwoB.Patch

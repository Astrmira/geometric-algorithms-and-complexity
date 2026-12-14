module

public import EpsNetsAnalysis.Transversals.Remaining.PaidLines

@[expose] public section
namespace EpsNets3D.Transversals.HalfPrice
open Finset
open scoped Classical
noncomputable section

variable {I J : Type} {U S A B : Finset I} {T V W : Finset J}
  {x : I → J → ℝ} {r : J → ℝ}

def Between (x : I → J → ℝ) (r : J → ℝ) (T : Finset J) : Prop :=
  ∀ i k, ∀ a ∈ T, ∀ b ∈ T, ∀ c ∈ T, r a ≤ r b → r b ≤ r c →
    x k a ≤ x i a → x k c ≤ x i c → x k b ≤ x i b

theorem tail_sub (m : V ∈ tails r T) : V ⊆ T := by
  rcases mem_insert.mp m with e|e
  · exact e ▸ empty_subset _
  obtain ⟨_,_,rfl⟩ := mem_image.mp e
  exact filter_subset _ _

-- 选出在首个目标上最优的候选。首次未命中以后可永久删掉它。
theorem Between.split (a : Between x r T) (m : V ∈ tails r T) (k : V.Nonempty)
    (s : Serves x S V) :
    ∃ i ∈ S, ∃ W ∈ tails r T, Serves x (S.erase i) W ∧
      ∀ t ∈ V, t ∈ W ∨ 1 < x i t := by
  obtain ⟨j,mj,b⟩ := exists_min_image V r k
  obtain ⟨l,u,q⟩ := s j mj
  obtain ⟨i,mi,z⟩ := exists_max_image S (fun i => x i j) ⟨l,u⟩
  refine ⟨i,mi,?_⟩
  let Y := V.filter fun t => x i t ≤ 1
  rcases Y.eq_empty_or_nonempty with e|non
  · refine ⟨∅,mem_insert_self _ _,by simp [Serves],fun t mt => Or.inr ?_⟩
    by_contra! no
    have f : t ∈ Y := mem_filter.mpr ⟨mt,no⟩
    simp [e] at f
  obtain ⟨y,my,t⟩ := exists_min_image Y r non
  obtain ⟨uy,h⟩ := mem_filter.mp my
  refine ⟨tailSet r V y,tail_closed m uy,?_,fun v mv => ?_⟩
  · intro v mv
    obtain ⟨nv,hv⟩ := mem_filter.mp mv
    obtain ⟨p,mp,g⟩ := s y uy
    have w : x i v < x p v := by
      by_contra! fail
      exact g.not_ge ((a i p j (tail_sub m mj) y (tail_sub m uy) v (tail_sub m nv)
        (b _ uy) hv (z _ mp) fail).trans h)
    obtain ⟨d,md,o⟩ := s v nv
    by_cases e : d=i
    · have np : p ≠ i := by intro u;rw [u] at w; exact (lt_irrefl _ w)
      exact ⟨p,mem_erase.mpr ⟨np,mp⟩,lt_trans (e ▸ o) w⟩
    exact ⟨d,mem_erase.mpr ⟨e,md⟩,o⟩
  rcases lt_or_ge 1 (x i v) with d|d
  · exact .inr d
  exact .inl (mem_filter.mpr ⟨mv,t v (mem_filter.mpr ⟨mv,d⟩)⟩)

end
end EpsNets3D.Transversals.HalfPrice

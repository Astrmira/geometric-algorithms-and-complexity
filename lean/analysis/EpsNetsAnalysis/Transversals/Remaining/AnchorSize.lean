module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorRoom

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable [Fintype A]

def Trial.tight (D : Trial I) (y : A → I) :=
  univ.filter (fun i => ¬ D.above (D.chosen (support y)) (y i))

-- 正样本只要各不相同，就能将取等的槽位注入同一平面，那里还含有至少一个负样本。
theorem Trial.runs.few [Fintype I] (gp : General D.site univ)
    {y : A → I} (h : D.runs (support y)) (inj : Function.Injective y) :
    (D.tight y).card ≤ 2 := by
  let v := D.chosen (support y)
  let a : Score := (innerSL ℝ v).toLinearMap
  obtain ⟨l,n,maxl⟩ := exists_max_image D.neg (fun i => a (D.site i)) D.live
  have g (j i) : ⟪v,D.site i - D.site j⟫ = a (D.site i)-a (D.site j) := inner_sub_right ..
  have ne : a ≠ 0 := by
    have r : 1 ≤ ⟪v,D.site D.anchor - D.site l⟫ := h.opt.1.1 l n
    intro z
    rw [g,z] at r
    norm_num at r
  have m (i) (e : i ∈ D.tight y) : a (D.site (y i)) = a (D.site l) := by
    have lo : 0 ≤ ⟪v,D.site (y i) - D.site l⟫ := h.opt.1.2 _ (seen.mpr ⟨i,rfl⟩) l n
    rw [g] at lo
    refine (sub_nonneg.mp lo).eq_or_lt.resolve_right (fun r => ?_) |>.symm
    refine (mem_filter.mp e).2 fun j t => ?_
    rw [show D.chosen (support y) = v by rfl,g]
    exact sub_pos.mpr ((maxl j t).trans_lt r)
  have dis : l ∉ (D.tight y).image y := by
    intro t
    obtain ⟨i,_,rfl⟩ := mem_image.mp t
    obtain ⟨w,_,p⟩ := h
    simpa using p _ (seen.mpr ⟨i,rfl⟩) _ n
  have sub : insert l ((D.tight y).image y) ⊆ Flat D.site a (a (D.site l)) := by
    intro i e
    refine mem_filter.mpr ⟨mem_univ _,?_⟩
    rcases mem_insert.mp e with rfl|p
    · rfl
    obtain ⟨k,k0,rfl⟩ := mem_image.mp p
    exact m k k0
  have u := (card_le_card sub).trans (flat_size gp ne _)
  rw [card_insert_of_notMem dis,card_image_of_injective _ inj] at u
  omega

end
end EpsNets3D.Transversals.Records

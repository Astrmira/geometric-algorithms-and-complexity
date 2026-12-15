module

public import EpsNetsAnalysis.Transversals.Remaining.BandIntegral

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t r : ℕ} [NeZero M] [NeZero t] {F : Index M t → Pt}
def cloud (F : Index M t → Pt) := univ.image F

theorem Board.size (p : Board F) : #(cloud F) = M*t := by
  rw [cloud,card_image_of_injective _ p.inj]
  simp [Index]

theorem Board.pull (p : Board F) (B : Ball) :
    (#((cloud F).filter B.contains) : ℕ) = #(hits F B) := by
  rw [cloud,filter_image,card_image_of_injective _ p.inj]
  rfl

theorem Board.heavy (p : Board F) (B : Ball) :
    (r:ℝ)/((M:ℝ)*t) * #(cloud F) ≤ #((cloud F).filter B.contains) ↔ r ≤ #(hits F B) := by
  rw [p.size,p.pull,Nat.cast_mul,div_mul_cancel₀ _ (by
    have := NeZero.pos M;have := NeZero.pos t;positivity)]
  exact Nat.cast_le

theorem Board.take_select (p : Board F) (ht : 3 ≤ t) (a : t ≤ r) :
    ∃ N, StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (r/((M:ℝ)*t))
      (cloud F) N ∧ #N = tau M t r := by
  refine ⟨(select M t r).image F,⟨image_mono F (show select M t r ≤ univ from subset_univ _),?_⟩,
    (card_image_of_injective _ p.inj).trans (select_card _ _ _ ht)⟩
  intro B k
  obtain ⟨u,h,w⟩ := p.upper a B ((p.heavy B).mp k)
  exact ⟨F u,mem_image_of_mem F h,in_hits.mp w⟩

theorem Board.give_lower (p : Board F) (ht : 3 ≤ t) (a : r ≤ 2*t-2)
    {N : Finset Pt} (n : StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ))
      (r/((M:ℝ)*t)) (cloud F) N) : tau M t r ≤ #N := by
  let A := univ.filter (fun x => F x ∈ N)
  have h : Hitting F r A := by
    intro B k
    obtain ⟨u,x,t⟩ := n.2 B ((p.heavy B).mpr k)
    obtain ⟨v,_,rfl⟩ := mem_image.mp (n.1 x)
    exact ⟨v,by simp [A,x],in_hits.mpr t⟩
  refine (p.lower ht a h).trans ?_
  rw [← card_image_of_injective A p.inj]
  apply card_le_card
  intro x b
  obtain ⟨y,hy,rfl⟩ := mem_image.mp b
  exact (mem_filter.mp hy).2

end
end EpsNets3D.Transversals.Bands

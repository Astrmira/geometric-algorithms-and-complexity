module

public import EpsNetsAnalysis.Transversals.Variance.Average

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

open scoped Pointwise

def lift (x : H) : H × ℝ := (x, ‖x‖^2)
def body (P : Finset H) : Set (H × ℝ) := convexHull ℝ (↑(P.image lift) : Set (H × ℝ))
def base (P : Finset H) (M : ℝ) : Set (H × ℝ) :=
  body P + ({(0:H)} ×ˢ Set.Icc (-M) 0)

theorem in_body (h : v ∈ P) : lift v ∈ body P :=
  subset_convexHull ℝ _ (mem_image_of_mem _ h)

theorem lifted_mass {u : H × ℝ} (h : u ∈ body P) :
    ∃ w, Mass P w ∧ mean P w = u.1 ∧ energy P w = u.2 := by
  obtain ⟨z,a,b,e⟩ := Finset.mem_convexHull'.mp h
  have f : Set.InjOn lift (P : Set H) := by
    intro x _ y _ t
    exact congrArg Prod.fst t
  rw [sum_image f] at b e
  refine ⟨fun x => z (lift x),⟨fun x hx => a _ (mem_image_of_mem _ hx), b⟩, ?_, ?_⟩
  · rw [← e, Prod.fst_sum]
    rfl
  · rw [← e, Prod.snd_sum]
    rfl

theorem body_disjoint (M : ℝ) (h : ¬ Obstruction P C) : Disjoint (base P M) (body C) := by
  apply Set.disjoint_left.mpr
  intro u hu hv
  obtain ⟨p,hp,t,ht,rfl⟩ := Set.mem_add.mp hu
  obtain ⟨w,a,b,e⟩ := lifted_mass hp
  obtain ⟨z,f,g,l⟩ := lifted_mass hv
  have h0 : t.1 = 0 := ht.1
  have h1 : t.2 ≤ 0 := ht.2.2
  apply h
  rw [obstruction_iff]
  refine ⟨w,z,a,f,?_,?_⟩
  · rw [b,g,Prod.fst_add,h0,add_zero]
  · rw [l,e,Prod.snd_add]
    exact add_le_of_nonpos_right h1

-- 将参考点的抛物面提升向下延长一个统一的有限距离，因而可直接用紧集分离。
theorem strict_linear {M : ℝ} (h : ¬ Obstruction P C) :
    ∃ (f : H × ℝ →L[ℝ] ℝ) (a b : ℝ), (∀ x ∈ P, ∀ t ∈ Set.Icc (-M) 0,
      f (x, ‖x‖^2+t) < a) ∧ a < b ∧ ∀ y ∈ C, b < f (lift y) := by
  have cp : Convex ℝ (base P M) :=
    (convex_convexHull ℝ _).add (Convex.prod (convex_singleton (𝕜 := ℝ) (0:H)) (convex_Icc ..))
  have kp : IsCompact (base P M) :=
    ((finite_toSet _).isCompact_convexHull ℝ).add (isCompact_singleton.prod isCompact_Icc)
  obtain ⟨f,a,b,l,d,r⟩ := geometric_hahn_banach_compact_closed cp kp
    (convex_convexHull ℝ _) ((finite_toSet _).isCompact_convexHull ℝ).isClosed
    (body_disjoint M h)
  refine ⟨f,a,b,fun x hx t ht => l _ ?_,d,fun y hy => r _ (in_body hy)⟩
  refine Set.mem_add.mpr ⟨lift x,in_body hx,(0,t),⟨rfl,ht⟩,?_⟩
  simp [lift]

end
end EpsNets3D.Transversals.Variance

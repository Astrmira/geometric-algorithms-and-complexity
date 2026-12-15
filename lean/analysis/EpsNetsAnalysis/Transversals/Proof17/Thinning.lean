module

public import EpsNetsAnalysis.Transversals.Proof17.Selection

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}

theorem two_best (g : General v univ) (s : SeenBy R v) {j : J} {i k : I}
    (h : i ∈ V) (r : R i j) (u : k ∈ V) (d : k ≠ i) (t : R k j) :
    ∃ x ∈ V, ∃ y ∈ V, x ≠ y ∧ R x j ∧ R y j ∧ pairTop v V x y := by
  obtain ⟨a,l,p⟩ := s.ranked (general_injective g) j
  obtain ⟨x,m,e⟩ := exists_max_image V (fun z => a (v z)) ⟨i,h⟩
  have b : ∃ y ∈ V.erase x, R y j := by
    by_cases w : i = x
    · subst x;exact ⟨k,mem_erase.mpr ⟨d,u⟩,t⟩
    exact ⟨i,mem_erase.mpr ⟨w,h⟩,r⟩
  obtain ⟨z,f,w⟩ := b
  obtain ⟨y,o,q⟩ := exists_max_image (V.erase x) (fun z => a (v z)) ⟨z,f⟩
  obtain ⟨n,yv⟩ := mem_erase.mp o
  refine ⟨x,m,y,yv,n.symm,p i x r (e i h),p z y w (q z f),a,fun k hk i j => ?_⟩
  exact ⟨lt_of_le_of_ne (e _ hk) (fun z => i (l z)),lt_of_le_of_ne
    (q _ (mem_erase.mpr ⟨i,hk⟩)) (fun z => j (l z))⟩

/-- 删除任意软顶点集合的至少四分之一，同时保留全部已命中的测试。 -/
theorem prune (g : General v univ) (s : SeenBy R v) (e : points v V = V)
    (m : V.card ≤ 13) : Prune R V := by
  intro L l t
  obtain ⟨D,d,n,z⟩ := quarter g e l ((card_le_card l).trans m)
  refine ⟨D,d,n,?_⟩
  rintro j ⟨i,h,r⟩
  by_contra b
  have all (k) (u : k ∈ V) (w : R k j) : k ∈ D := by
    by_contra p
    exact b ⟨k,mem_sdiff.mpr ⟨u,p⟩,w⟩
  obtain ⟨k,q,a,c⟩ := t i (d (all i h r)) j r
  obtain ⟨x,u,y,w,p,f,o,v⟩ := two_best g s h r q a c
  exact z x (all x u f) y (all y w o) p v

theorem price (g : General v univ) (s : SeenBy R v) (p : Law I)
    (m : ℕ) (lo : 1 ≤ m) (hi : m ≤ 13) :
    paid R p m ≤ init m (fixedHeights p v) (usefulMass R p) := by
  obtain _|m := m
  · omega
  apply (s.shell (general_injective g)).average
  intro x
  have b : (support x).card ≤ 13 :=
    card_image_le.trans (by rw [card_univ,Fintype.card_fin];exact hi)
  exact prune g s (exposed v (support x)) ((card_le_card (points_sub ..)).trans b)

theorem split_price (p : Law I) (R : I → J → Prop) {n} (w : Copies I n → Space 3)
    (g : General w univ) (s : SeenBy (liftHits R Prod.fst) w)
    (m : ℕ) (lo : 1 ≤ m) (hi : m ≤ 13) :
    paid R p m ≤ init m (fixedHeights (divided p n) w) (usefulMass R p) := by
  have l := divided_splits p n
  refine (l.paid_le R m).trans ?_
  rw [show usefulMass R p = usefulMass (liftHits R Prod.fst) (divided p n)
    from funext (fun t => (l.useful R t).symm)]
  exact price g s (divided p n) m lo hi

theorem start {w : Cloud I} (f : Fits R w) (g : Regular w) (h : Heights w p μ) :
    Start R p μ := by
  intro m lo hi
  have a := h m (by omega) hi
  have b := h (m-1) (by omega) (by omega)
  have e : Tendsto (fun n => init m (fixedHeights (divided p n) (w n)) (usefulMass R p))
      rising (𝓝 (init m (vertices μ) (usefulMass R p))) :=
    (((a.const_mul (4-(m:ℝ))).add (b.const_mul (m:ℝ))).add_const _).div_const 4
  exact ge_of_tendsto e (Eventually.of_forall fun n =>
    split_price p R (w n) (g n) (f n).1 m (by omega) hi)

end
end EpsNets3D.Transversals.Records.Small

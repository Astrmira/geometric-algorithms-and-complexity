module

public import EpsNetsAnalysis.TwoB.CarrierRolle

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff

variable {W : Type} [MetricSpace W] {K : Set W} {A : Set ℝ} {g : W → ℝ → ℝ}

def jet (g : W → ℝ → ℝ) (k : ℕ) (p : W × ℝ) := iteratedDeriv k (g p.1) p.2

theorem jet_slice (c : ∀ k, ContinuousOn (jet g k) (K ×ˢ A)) {w : W} (hw : w ∈ K)
    (k : ℕ) : ContinuousOn (iteratedDeriv k (g w)) A :=
  (c k).comp (continuous_const.prodMk continuous_id).continuousOn (fun _ z => ⟨hw,z⟩)

theorem local_order (c : ∀ k, ContinuousOn (jet g k) (K ×ˢ A))
    (d : ∀ w ∈ K, ∀ t ∈ A, ∃ k, iteratedDeriv k (g w) t ≠ 0)
    (p : ↥(K ×ˢ A)) : ∃ (k : ℕ) (r : ℝ), 0 < r ∧
      ∀ w ∈ K, ∀ x ∈ strip A w p.val r, iteratedDeriv k (g w) x ≠ 0 := by
  obtain ⟨k,z⟩ := d _ p.property.1 _ p.property.2
  have u : ∀ᶠ a in 𝓝[K ×ˢ A] p.val, jet g k a ≠ 0 :=
    (c k p.val p.property).tendsto.eventually_ne z
  obtain ⟨r,b,h⟩ := Metric.mem_nhdsWithin_iff.mp u
  exact ⟨k,r,b,fun w m t a => h (show (w,t) ∈ _ from ⟨a.2,m,a.1⟩)⟩

/-- 紧参数族若无无限阶零点，则在整个区间有统一的零点数界。
    对导数连续性的要求仅限于参数族与区间的直积。 -/
theorem compact_bound (ko : IsCompact K) (ac : IsCompact A) (o : A.OrdConnected)
    (c : ∀ k, ContinuousOn (jet g k) (K ×ˢ A))
    (d : ∀ w ∈ K, ∀ t ∈ A, ∃ k, iteratedDeriv k (g w) t ≠ 0) :
    ∃ D : ℕ, ∀ w ∈ K, few A (g w) D := by
  choose n r p z using local_order c d
  let balls (s : ↥(K ×ˢ A)) := Metric.ball s.val (r s)
  have covers : K ×ˢ A ⊆ ⋃ s, balls s :=
    fun x m => Set.mem_iUnion.mpr ⟨⟨x,m⟩,Metric.mem_ball_self (p _)⟩
  obtain ⟨L,h⟩ := (ko.prod ac).elim_finite_subcover balls (fun _ => Metric.isOpen_ball) covers
  refine ⟨∑ s ∈ L, n s,fun w m => ?_⟩
  have u (s : ↥(K ×ˢ A)) : few (strip A w s.val (r s)) (g w) (n s) :=
    rolle (strip_connected _ _ _ o)
      (fun k => (jet_slice c m k).mono (fun _ hx => hx.1)) (z s w m)
  unfold few at u
  choose Z size roots using u
  refine ⟨L.biUnion Z,card_biUnion_le.trans (sum_le_sum fun s _ => size s),?_⟩
  intro x hx e
  obtain ⟨s,a⟩ := Set.mem_iUnion.mp (h (show (w,x) ∈ K ×ˢ A from ⟨m,hx⟩))
  obtain ⟨b,t⟩ := Set.mem_iUnion.mp a
  exact mem_biUnion.mpr ⟨s,b,roots s x ⟨hx,t⟩ e⟩

end
end EpsNets3D.TwoB.Carrier

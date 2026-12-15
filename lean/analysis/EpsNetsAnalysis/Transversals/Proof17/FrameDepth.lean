module

public import EpsNetsAnalysis.Transversals.Proof17.LayerPairs

@[expose] public section
namespace EpsNets3D.Transversals.Records.Peel
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Module
variable {A E : Type} [DecidableEq A] [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {S T U Q : Finset A} {p i j : A} {d k m : ℕ}
  {w : A → E} {f : E →ₗ[ℝ] ℝ} {x : E}

/-- 在公共的仿射截面中使用齐次向量。 -/
structure Chart (d : ℕ) (w : A → E) (S : Finset A) where
  rank : finrank ℝ E = d+1
  base : E →ₗ[ℝ] ℝ
  unit : ∀ i ∈ S, base (w i) = 1
  assigns : ∀ U ⊆ S, U.card ≤ d+1 → ∀ h : A → ℝ, ∃ a : E →ₗ[ℝ] ℝ, ∀ i ∈ U, a (w i) = h i

def shell (w : A → E) (S : Finset A) := convexHull ℝ (w '' (S : Set A))

def vertex (w : A → E) (S : Finset A) (p : A) :=
  ∃ a : E →ₗ[ℝ] ℝ, a (w p) = 0 ∧ ∀ i ∈ S, i ≠ p → 0 < a (w i)

omit [DecidableEq A] in
def Chart.sub (g : Chart d w S) (h : U ⊆ S) : Chart d w U where
  rank := g.rank
  base := g.base
  unit _ m := g.unit _ (h m)
  assigns X l := g.assigns X (l.trans h)

omit [FiniteDimensional ℝ E] in
theorem Chart.inj (g : Chart d w S) (t : 1 ≤ d) (m : i ∈ S) (n : j ∈ S)
    (e : w i = w j) : i = j := by
  by_contra k
  obtain ⟨a,h⟩ := g.assigns {i,j} (insert_subset m (singleton_subset_iff.mpr n))
    ((card_insert_le ..).trans (by rw [card_singleton];omega)) (fun z => if i=z then 0 else 1)
  have l := h i (by simp)
  rw [e,h j (by simp)] at l
  simp [k] at l

omit [DecidableEq A] [FiniteDimensional ℝ E] in
theorem site (w : A → E) (m : i ∈ S) : w i ∈ shell w S :=
  subset_convexHull ℝ _ (Set.mem_image_of_mem _ m)

omit [DecidableEq A] [FiniteDimensional ℝ E] in
theorem hull_of (h : ∀ i ∈ S, w i ∈ shell w T) : shell w S ⊆ shell w T := by
  refine convexHull_min ?_ (convex_convexHull ..)
  rintro _ ⟨i,u,rfl⟩
  exact h i u

omit [DecidableEq A] [FiniteDimensional ℝ E] in
theorem base_hull (h : ∀ i ∈ S, f (w i) = 0) (e : x ∈ shell w S) : f x = 0 := by
  have u : w '' (S:Set A) ⊆ (LinearMap.ker f : Set E) := by
    rintro _ ⟨i,m,rfl⟩
    exact h i m
  exact convexHull_min u (LinearMap.ker f).convex e

omit [FiniteDimensional ℝ E] in
theorem Chart.big (g : Chart d w S) (h : d+1 ≤ S.card) (b : U ⊆ S)
    (u : shell w S ⊆ shell w U) : d+1 ≤ U.card := by
  by_contra! z
  obtain ⟨i,a,t⟩ := exists_mem_notMem_of_card_lt_card (z.trans_le h)
  obtain ⟨f,e⟩ := g.assigns (insert i U) (insert_subset a b)
    ((card_insert_le ..).trans (by omega)) (fun y => if i=y then 1 else 0)
  have q : f (w i)=1 := (e i (mem_insert_self ..)).trans (ite_eq_left rfl)
  have n (j) (m : j ∈ U) : f (w j) = 0 :=
    (e j (mem_insert_of_mem m)).trans (ite_eq_right fun r : i=j => t (r ▸ m))
  exact one_ne_zero (q.symm.trans (base_hull n (u (site w a))))

end
end EpsNets3D.Transversals.Records.Peel

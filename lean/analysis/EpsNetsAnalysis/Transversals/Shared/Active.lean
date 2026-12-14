module

public import EpsNetsAnalysis.Transversals.Shared.Repair

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def light (A : V → Finset I) (w : I → ℝ) (K : ℝ) (v : V) :=
  if star A w v ≤ K then A v else ∅

omit [Fintype I] in
theorem Double.light (h : Double A) (w : I → ℝ) (K : ℝ) : Double (Shared.light A w K) := by
  intro i
  refine (card_le_card ?_).trans (h i)
  intro v m
  have u := (mem_filter.mp m).2
  unfold Shared.light at u
  split at u
  · exact mem_filter.mpr ⟨mem_univ _,u⟩
  exact (notMem_empty _ u).elim

omit [DecidableEq I] [Fintype I] [Fintype V] in
theorem light_bound (A : V → Finset I) (w : I → ℝ) (L : 1 ≤ K) (v : V) :
    star (light A w K) w v ≤ K := by
  unfold star light
  split
  · assumption
  rw [sum_empty]
  exact zero_le_one.trans L

omit [DecidableEq I] [Fintype J] [Fintype V] in
theorem star_min (a : Feasible R w) (g : linked R row A) (r : Function.Surjective row)
    (v : V) : 1 ≤ star A w v := by
  obtain ⟨j,rfl⟩ := r v
  exact (a.hit j).trans (sum_le_sum_of_subset_of_nonneg
    (fun i b => g i j (mem_filter.mp b).2) (fun i _ _ => a.lo i))

omit [Fintype V] in
theorem per_row {P : Law Ω} {f : Ω → Finset I}
    (h : MatchingLaw (light A w K) w t P f)
    (D : 4 ≤ d) (T : 1 ≤ t) (L : K ≤ t) (a : Feasible R w)
    (g : linked R row A) (r : Function.Surjective row)
    (b : cheap R row K) (c : localTests R row d) (v : V) :
    (iid (batch d t) P).avg (fun x => (draws _ (bounds D T)).avg
      (fun y => cost R row v (kept f x y))) ≤ 2 * star A w v := by
  have z := star_min a g r v
  by_cases k : star A w v ≤ K
  · have e : ∀ x, Unique (light A w K v) (f x) := fun x => h.matchings x v
    have u (j) (m : row j=v) (i) (l : R i j) : i ∈ light A w K v := by
      rw [light,ite_eq_left k,←m]
      exact g i j l
    have s : cheap R row t := by
      intro v'
      obtain ⟨S,l,q⟩ := b v'
      exact ⟨S,l.trans L,q⟩
    obtain ⟨B,m⟩ := c v
    refine le_trans (average (B:=B ∘ fun x => pickOne (light A w K v) (f x)) e u D T s P ?_)
      (by linarith only [z])
    intro S y
    obtain ⟨j,l,rfl⟩ := mem_image.mp y
    have n := (mem_filter.mp l).2
    refine ⟨?_,heavy h a (zero_lt_one.trans_le T) (u j n)⟩
    rw [view e (u j n)]
    exact panel_strict _ (m j n)
  exact Law.avg_mono _ fun _ => Law.avg_mono _ fun _ => (cap b _ _).trans (by linarith only [k,z])

omit [DecidableEq Ω] [Fintype I] in
theorem kept_fixed (P : Law Ω) (f : Ω → Finset I) (y : Fin m → Bool) :
    (iid m P).avg (fun x => ((kept f x y).card:ℝ)) ≤
      ((chosen y).card:ℝ) * P.avg (fun x => ((f x).card:ℝ)) := by
  have e (i : Fin m) :
      (iid m P).avg (fun x => ((f (x i)).card:ℝ)) = P.avg (fun x => ((f x).card:ℝ)) := by
    simpa only [prod_singleton,iid] using
      product_part (fun _ : Fin m => P) {i} (fun _ u => ((f u).card:ℝ))
  have b (x : Word Ω m) : ((kept f x y).card:ℝ) ≤ ∑ i ∈ chosen y, ((f (x i)).card:ℝ) := by
    exact_mod_cast (card_biUnion_le (s:=chosen y) (t:=f ∘ x))
  apply (Law.avg_le _ b).trans
  rw [Law.avg_sum (iid m P) (chosen y) (fun i x => ((f (x i)).card:ℝ))]
  simp [e]

omit [DecidableEq Ω] [Fintype V] in
theorem kept_expected {P : Law Ω} {f : Ω → Finset I} (h : MatchingLaw A w t P f)
    (a : 0 < t) (q : 0 ≤ p ∧ p ≤ 1) (m : ℕ) :
    (iid m P).avg (fun x => (draws _ q).avg (fun y => ((kept f x y).card:ℝ))) ≤
      m*p/t*(∑ i,w i) := by
  rw [Law.avg_swap _ _ (fun x y => ((kept f x y).card:ℝ))]
  apply (Law.avg_le _ (kept_fixed P f)).trans
  rw [Law.avg_right,picks,Fintype.card_fin,← h.paid]
  exact le_of_eq (by field_simp)

end
end EpsNets3D.Transversals.Shared

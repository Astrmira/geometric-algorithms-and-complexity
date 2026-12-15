module

public import EpsNetsAnalysis.Transversals.Proof17.District

@[expose] public section
namespace EpsNets3D.Transversals.Records.Atlas
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {i j k : A}

/-- 北极选在三角支撑面的法向，故既非唯一极大点也非恰好两个点并列极大。 -/
theorem choose_pole (g : General v univ) (e : points v univ = univ) (m : 4 ≤ Fintype.card A) :
    ∃ a : Score, a ≠ 0 ∧ ∀ i j : A, ∃ k, k ≠ i ∧ k ≠ j ∧ a (v i) ≤ a (v k) := by
  have h : ∃ T : Parts A 3, Fan.facet v T.val := by
    by_contra! t
    have b := Fan.faces g m e
    simp [flag,t] at b
    have l : (4:ℝ) ≤ Fintype.card A := by exact_mod_cast m
    linarith
  obtain ⟨T,c⟩ := h
  have b := size_part T
  have y := card_pos.mp (show 0 < T.val.card by omega)
  obtain ⟨a,r,p,q⟩ := Small.under y c
  refine ⟨a,?_,fun i j => ?_⟩
  · obtain ⟨i,l⟩ := y
    obtain ⟨k,_,k0⟩ := exists_mem_notMem_of_card_lt_card
      (show T.val.card < (univ : Finset A).card by rw [card_univ];omega)
    have u := (q k k0).trans_eq (p i l).symm
    intro s
    simp [s] at u
  obtain ⟨k,u,w⟩ := exists_mem_notMem_of_card_lt_card
    (show ({i,j} : Finset A).card < T.val.card by
      by_cases z : i = j <;> simp [z,b])
  simp only [mem_insert,mem_singleton,not_or] at w
  exact ⟨k,w.1,w.2,by rw [p k u];by_cases d : i ∈ T.val;exact (p i d).le;exact (q i d).le⟩

omit [Fintype A] [DecidableEq A] in
theorem clear (w : A → Axes →ₗ[ℝ] ℝ)
    (h : ∀ i j, ∃ k, k ≠ i ∧ k ≠ j ∧ w i north ≤ w k north)
    {x : Axes} (i j : A) (p : ∀ k, k ≠ i → k ≠ j → w k x < w i x) :
    0 < radius x := by
  apply outside
  rintro t a rfl
  obtain ⟨k,y,z,r⟩ := h i j
  have l := p k y z
  rw [map_smul,map_smul,smul_eq_mul,smul_eq_mul] at l
  exact l.not_ge (mul_le_mul_of_nonneg_left r a)

omit [DecidableEq A] in
theorem color (pl : Plane4) (w : A → Axes →ₗ[ℝ] ℝ)
    (h : ∀ i j, ∃ k, k ≠ i ∧ k ≠ j ∧ w i north ≤ w k north)
    (e : ∀ i, (region w i).Nonempty) :
    ∃ c : A → Fin 4, ∀ i j, i ≠ j → ∀ x : Axes, w i x = w j x →
      (∀ k, k ≠ i → k ≠ j → w k x < w i x) → c i ≠ c j := by
  have t (i) (y) (b : y ∈ region w i) := clear w h i i (x:=y) (fun k u _ => b k u)
  have n (i) : (district w i).Nonempty := (image w i (t i)) ▸ (e i).image proj
  have a (i) : IsPreconnected (district w i) := by
    rw [← image w i (t i)]
    exact (convex_region w i).isPreconnected.image _ (fun y u =>
      (proj_cont (t i y u)).continuousWithinAt)
  obtain ⟨c,l⟩ := pl _ n (fun i => (open_region w i).preimage lift_cont) a (apart w)
  refine ⟨c,fun i j d x u p => l i j d ?_⟩
  have r := clear w h i j p
  have f (k) : w k x ≤ w i x := by
    by_cases b : k = i
    · exact b ▸ le_rfl
    by_cases s : k = j
    · exact s ▸ u.ge
    exact (p k b s).le
  refine ⟨proj x,(boundary w i (t i) (e i) r).mpr f,
    (boundary w j (t j) (e j) r).mpr (fun k => (f k).trans_eq u),?_⟩
  intro k y
  by_contra! z
  exact (p k z.1 z.2).not_ge ((boundary w k (t k) (e k) r).mp y i)

end
end EpsNets3D.Transversals.Records.Atlas

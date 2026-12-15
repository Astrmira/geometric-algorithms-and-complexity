module

public import EpsNetsAnalysis.Transversals.Pairs.Five
public import EpsNetsAnalysis.Transversals.Pairs.Helly

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A T : Finset E}

def complete (P A : Finset E) := ∀ T ⊆ A, T.card = 3 → Exact P T

theorem small (s : A ⊆ P) (n : A.card = 6) (h : complete P A)
    (r : T ⊆ A) (p : T.Nonempty) (l : T.card ≤ 3) : Exact P T := by
  have g := card_pos.mpr p
  rcases (show T.card=1 ∨ T.card=2 ∨ T.card=3 by omega) with w|w|w
  · obtain ⟨x,e⟩ := card_eq_one.mp w
    refine of_separate (c:=x) (r.trans s) p ?_
    intro a i z _ u
    have eq : a=x := by simpa [e] using i
    subst a
    exact pos_iff.mpr (by rw [dist_self];exact dist_pos.mpr (by simpa [e,eq_comm] using u))
  · obtain ⟨x,y,t,eq⟩ := card_eq_two.mp w
    subst T
    by_contra b
    have a : A \ {x,y} ⊆ Completions P x y := by
      intro z k
      obtain ⟨i,j⟩ := mem_sdiff.mp k
      simp only [mem_insert,mem_singleton,not_or] at j
      refine completion_iff.mpr ⟨outside.mpr ⟨s i,j⟩,h _ ?_ ?_⟩
      · exact insert_subset (r (by simp)) (insert_subset (r (by simp)) (singleton_subset_iff.mpr i))
      exact card_eq_three.mpr ⟨x,y,z,t,Ne.symm j.1,Ne.symm j.2,rfl⟩
    have f := (card_le_card a).trans (capacity t (s (r (by simp))) (s (r (by simp))) b)
    rw [card_sdiff_of_subset r,n,card_pair t] at f
    omega
  exact h _ r w

def parab (x : E) : E × ℝ := (x,‖x‖^2)
def cut (c : E) (z : E × ℝ) := z.2 - 2*inner ℝ c z.1

theorem lin (c : E) : IsLinearMap ℝ (cut c) := by
  constructor
  · intro x y
    simp only [cut,Prod.fst_add,Prod.snd_add,inner_add_right]
    ring
  intro t x
  simp only [cut,Prod.smul_fst,Prod.smul_snd,inner_smul_right,smul_eq_mul]
  ring

theorem exact_cut {x c : E} {r : ℝ} (p : 0 < r) :
    dist c x < r ↔ cut c (parab x) < r^2-‖c‖^2 := by
  have z : ‖c‖^2 + cut c (parab x) = dist c x ^2 := by
    rw [dist_eq_norm,norm_sub_sq_real]
    simp only [cut,parab]
    ring
  constructor <;> intro l <;> nlinarith [dist_nonneg (x:=c) (y:=x)]

/-- 六点不可能让每个三元组都成为开球迹，允许任意退化。 -/
theorem no_six (s : A ⊆ P) (n : A.card = 6) (h : complete P A) : False := by
  let f : A → E × ℝ := fun z => parab z.val
  have d : ¬ AffineIndependent ℝ f := by
    intro b
    have e := b.finrank_vectorSpan (n:=5) (by simp [n])
    have r := Submodule.finrank_le (vectorSpan ℝ (Set.range f))
    rw [e,Module.finrank_prod] at r
    simp [E,Nav.Space] at r
  obtain ⟨S,w⟩ := Convex.radon_partition d
  have a : ∃ R : Set A, R.toFinset.card ≤ 3 ∧
      (convexHull ℝ (f '' R) ∩ convexHull ℝ (f '' Rᶜ)).Nonempty := by
    by_cases u : S.toFinset.card ≤ 3
    · exact ⟨S,u,w⟩
    refine ⟨Sᶜ,?_,by rw [compl_compl,Set.inter_comm];exact w⟩
    rw [Set.toFinset_compl,card_compl,Fintype.card_coe,n]
    omega
  obtain ⟨R,q,z,x,y⟩ := a
  let V : Finset E := R.toFinset.image Subtype.val
  have incl : V ⊆ A := by
    intro v k
    obtain ⟨i,_,rfl⟩ := mem_image.mp k
    exact i.property
  have p : V.Nonempty := by
    by_contra b
    have r : R=∅ := Set.eq_empty_of_forall_notMem fun i l =>
      b ⟨i.val,mem_image.mpr ⟨i,Set.mem_toFinset.mpr l,rfl⟩⟩
    simp [r] at x
  obtain ⟨_,c,r,hr,hr'⟩ := small s n h incl p (card_image_le.trans q)
  have u : cut c z < r^2-‖c‖^2 := by
    refine convexHull_min ?_ (convex_halfSpace_lt (lin c) _) x
    rintro _ ⟨i,t,rfl⟩
    exact (exact_cut hr).mp ((hr' _ (s i.property)).mpr
      (mem_image.mpr ⟨i,Set.mem_toFinset.mpr t,rfl⟩))
  have v : r^2-‖c‖^2 ≤ cut c z := by
    refine convexHull_min ?_ (convex_halfSpace_ge (lin c) _) y
    rintro _ ⟨i,t,rfl⟩
    apply le_of_not_gt
    intro b
    have l := (hr' _ (s i.property)).mp ((exact_cut hr).mpr b)
    obtain ⟨j,k,m⟩ := mem_image.mp l
    exact t ((Subtype.ext m : j=i) ▸ Set.mem_toFinset.mp k)
  exact u.not_ge v

end
end EpsNets3D.Transversals.Pairs
